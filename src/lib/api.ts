export type UserRole =
  | 'CANDIDATE'
  | 'ADMIN'
  | 'SCANNER_OP'
  | 'EXPERT'
  | 'FINANCE'
  | 'DEPARTMENT'
  | 'HELPDESK';

export interface AuthUser {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  dob: string;
  role: UserRole;
  departmentId: string | null;
}

let gatewayBaseUrl = 'http://localhost:8080';
let inMemoryToken: string | null = null;

export function setGatewayBaseUrl(url: string): void {
  gatewayBaseUrl = url.replace(/\/+$/, '');
}

export function getGatewayBaseUrl(): string {
  return gatewayBaseUrl;
}

export function setAuthToken(token: string | null): void {
  inMemoryToken = token;
}

export function getAuthToken(): string | null {
  return inMemoryToken;
}

export class ApiError extends Error {
  status: number;
  data: unknown;
  correlationId: string | null;

  constructor(message: string, status: number, data: unknown, correlationId: string | null = null) {
    super(message);
    this.status = status;
    this.data = data;
    this.correlationId = correlationId;
  }
}

export async function apiFetch<T>(
  path: string,
  options: {
    method?: string;
    body?: unknown;
    correlationId?: string;
    headers?: Record<string, string>;
  } = {},
): Promise<{ data: T; correlationId: string | null }> {
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...(options.headers ?? {}),
  };
  if (inMemoryToken) {
    headers.authorization = `Bearer ${inMemoryToken}`;
  }
  if (options.correlationId) {
    headers['x-correlation-id'] = options.correlationId;
  }

  const resp = await fetch(`${gatewayBaseUrl}${path}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  const corr = resp.headers.get('x-correlation-id');
  const text = await resp.text();
  let parsed: unknown = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = text;
  }

  if (!resp.ok) {
    const errObj = parsed as { error?: unknown } | null;
    const msg =
      typeof errObj?.error === 'string'
        ? errObj.error
        : `Request failed with HTTP ${resp.status}`;
    throw new ApiError(msg, resp.status, parsed, corr);
  }

  return { data: parsed as T, correlationId: corr };
}

export async function apiFetchBlob(path: string): Promise<{ blob: Blob; contentType: string }> {
  const headers: Record<string, string> = {};
  if (inMemoryToken) {
    headers.authorization = `Bearer ${inMemoryToken}`;
  }
  const resp = await fetch(`${gatewayBaseUrl}${path}`, { headers });
  if (!resp.ok) {
    const text = await resp.text();
    let msg = `HTTP ${resp.status}`;
    try {
      const json = JSON.parse(text) as { error?: string };
      if (json.error) msg = json.error;
    } catch {
      // keep raw message
    }
    throw new ApiError(msg, resp.status, text);
  }
  const blob = await resp.blob();
  return { blob, contentType: resp.headers.get('content-type') || 'application/octet-stream' };
}

export function formatPaise(paise: number | string | null | undefined): string {
  const n = Number(paise ?? 0);
  return `₹${(n / 100).toFixed(2)}`;
}
