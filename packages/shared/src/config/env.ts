import 'dotenv/config';
import { z } from 'zod';

export class EnvValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EnvValidationError';
  }
}

const INSECURE_PROD_PATTERNS = [
  /dev_only/i,
  /_dev$/i,
  /change_me/i,
  /changeme/i,
  /pariksha_dev/i,
  /pariksha_local_dev/i,
  /pariksha_minio_dev/i,
  /test_secret/i,
  /my_gemini_api_key/i,
];

function isInsecureForProduction(value: string): boolean {
  return INSECURE_PROD_PATTERNS.some((pattern) => pattern.test(value));
}

function assertPostgresUrlWithSchema(
  urlStr: string,
  expectedSchema: string,
  varName: string,
  isProd: boolean,
): void {
  let parsed: URL;
  try {
    parsed = new URL(urlStr);
  } catch {
    throw new EnvValidationError(`${varName} must be a valid PostgreSQL connection URL`);
  }
  if (parsed.protocol !== 'postgresql:' && parsed.protocol !== 'postgres:') {
    throw new EnvValidationError(
      `${varName} must use postgresql:// (received ${parsed.protocol}); SQLite or alternative drivers are forbidden`,
    );
  }
  if (!parsed.username || !parsed.password) {
    throw new EnvValidationError(`${varName} must include database username and password`);
  }
  const decodedPass = decodeURIComponent(parsed.password);
  if (/^<[^>]+>$/.test(decodedPass)) {
    throw new EnvValidationError(`${varName} still contains an unreplaced password placeholder`);
  }
  const schema = parsed.searchParams.get('schema');
  if (schema !== expectedSchema) {
    throw new EnvValidationError(
      `${varName} must target isolated schema "${expectedSchema}" via ?schema=${expectedSchema} (got "${schema ?? 'none'}")`,
    );
  }
  if (isProd && isInsecureForProduction(decodedPass)) {
    throw new EnvValidationError(
      `${varName} uses a development-only password while NODE_ENV=production`,
    );
  }
}

export interface ServiceEnvRequirements {
  serviceName: string;
  portVar?: string;
  database?: {
    envVar: string;
    expectedSchema: string;
  };
  requireRedis?: boolean;
  requireMinio?: boolean;
  requireJwtSecret?: boolean;
  requireQrSecret?: boolean;
  requireWebhookSecret?: boolean;
}

export interface ValidatedServiceEnv {
  nodeEnv: 'development' | 'test' | 'production';
  serviceName: string;
  port?: number;
  databaseUrl?: string;
  redisUrl?: string;
  minio?: {
    endpoint: string;
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
    buckets: {
      photos: string;
      admitCards: string;
      answerSheets: string;
    };
  };
  jwtSecret?: string;
  qrHmacSecret?: string;
  deptWebhookHmacSecret?: string;
}

export function validateServiceEnv(
  req: ServiceEnvRequirements,
  env: Record<string, string | undefined> = process.env,
): ValidatedServiceEnv {
  const errors: string[] = [];
  const nodeEnvRaw = env.NODE_ENV ?? 'development';
  const nodeEnvParsed = z.enum(['development', 'test', 'production']).safeParse(nodeEnvRaw);
  if (!nodeEnvParsed.success) {
    errors.push(`NODE_ENV must be development, test, or production (got "${nodeEnvRaw}")`);
  }
  const nodeEnv = nodeEnvParsed.success ? nodeEnvParsed.data : 'development';
  const isProd = nodeEnv === 'production';

  const requireNonEmpty = (key: string, minProdLen = 1): string | undefined => {
    const val = env[key]?.trim();
    if (!val) {
      errors.push(`Missing required environment variable: ${key}`);
      return undefined;
    }
    if (/^<[^>]+>$/.test(val)) {
      errors.push(`${key} still contains an unreplaced template placeholder`);
      return undefined;
    }
    if (isProd) {
      if (val.length < minProdLen) {
        errors.push(`${key} must be at least ${minProdLen} characters in production`);
      }
      if (isInsecureForProduction(val)) {
        errors.push(`${key} uses a development-only value in production`);
      }
    }
    return val;
  };

  let port: number | undefined;
  if (req.portVar) {
    const rawPort = env.PORT?.trim() || env[req.portVar]?.trim();
    if (!rawPort) {
      errors.push(`Missing required port environment variable: PORT or ${req.portVar}`);
    } else {
      const parsedPort = Number(rawPort);
      if (!Number.isInteger(parsedPort) || parsedPort < 1 || parsedPort > 65535) {
        errors.push(`Invalid port value "${rawPort}" for ${req.portVar}`);
      } else {
        port = parsedPort;
      }
    }
  }

  let databaseUrl: string | undefined;
  if (req.database) {
    const rawDb = env[req.database.envVar]?.trim();
    if (!rawDb) {
      errors.push(`Missing required database URL: ${req.database.envVar}`);
    } else {
      try {
        assertPostgresUrlWithSchema(rawDb, req.database.expectedSchema, req.database.envVar, isProd);
        databaseUrl = rawDb;
      } catch (err) {
        errors.push(err instanceof Error ? err.message : String(err));
      }
    }
  }

  let redisUrl: string | undefined;
  if (req.requireRedis) {
    const rawRedis = requireNonEmpty('REDIS_URL');
    if (rawRedis) {
      if (!rawRedis.startsWith('redis://') && !rawRedis.startsWith('rediss://')) {
        errors.push(`REDIS_URL must start with redis:// or rediss:// (got "${rawRedis}")`);
      } else {
        redisUrl = rawRedis;
      }
    }
  }

  let minio: ValidatedServiceEnv['minio'];
  if (req.requireMinio) {
    const endpoint = requireNonEmpty('MINIO_ENDPOINT');
    const region = requireNonEmpty('MINIO_REGION');
    const accessKeyId = requireNonEmpty('MINIO_ROOT_USER');
    const secretAccessKey = requireNonEmpty('MINIO_ROOT_PASSWORD', 12);
    const photos = requireNonEmpty('MINIO_BUCKET_PHOTOS');
    const admitCards = requireNonEmpty('MINIO_BUCKET_ADMIT_CARDS');
    const answerSheets = requireNonEmpty('MINIO_BUCKET_ANSWER_SHEETS');

    if (endpoint && !endpoint.startsWith('http://') && !endpoint.startsWith('https://')) {
      errors.push(`MINIO_ENDPOINT must start with http:// or https:// (got "${endpoint}")`);
    }

    if (endpoint && region && accessKeyId && secretAccessKey && photos && admitCards && answerSheets) {
      minio = {
        endpoint,
        region,
        accessKeyId,
        secretAccessKey,
        buckets: { photos, admitCards, answerSheets },
      };
    }
  }

  const jwtSecret = req.requireJwtSecret ? requireNonEmpty('JWT_SECRET', 32) : undefined;
  const qrHmacSecret = req.requireQrSecret ? requireNonEmpty('QR_HMAC_SECRET', 32) : undefined;
  const deptWebhookHmacSecret = req.requireWebhookSecret
    ? requireNonEmpty('DEPT_WEBHOOK_HMAC_SECRET', 32)
    : undefined;

  for (const numericKey of [
    'DISPATCH_STALE_MS',
    'SMS_TPS_LIMIT',
    'WA_TPS_LIMIT',
    'SMS_RECEIPT_TIMEOUT_MS',
  ]) {
    const raw = env[numericKey]?.trim();
    if (raw !== undefined && raw !== '') {
      const parsed = Number(raw);
      if (!Number.isInteger(parsed) || parsed <= 0) {
        errors.push(`${numericKey} must be a positive integer (got "${raw}")`);
      }
    }
  }

  if (errors.length > 0) {
    throw new EnvValidationError(
      `[${req.serviceName}] Environment validation failed:\n - ${errors.join('\n - ')}`,
    );
  }

  return {
    nodeEnv,
    serviceName: req.serviceName,
    port,
    databaseUrl,
    redisUrl,
    minio,
    jwtSecret,
    qrHmacSecret,
    deptWebhookHmacSecret,
  };
}
