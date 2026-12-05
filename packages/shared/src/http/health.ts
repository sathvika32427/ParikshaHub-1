import { Router, type Request, type Response } from 'express';
import type { Pool } from 'pg';
import type Redis from 'ioredis';
import type { MinioStorageClient } from '../storage/minioClient.js';

export interface HealthDependencies {
  serviceName: string;
  pool?: Pool;
  redis?: Redis;
  minio?: MinioStorageClient;
}

export function createHealthRouter(deps: HealthDependencies): Router {
  const router = Router();

  router.get('/health/live', (_req: Request, res: Response) => {
    res.status(200).json({
      status: 'alive',
      service: deps.serviceName,
      ts: new Date().toISOString(),
    });
  });

  router.get('/health/ready', async (_req: Request, res: Response) => {
    const checks: Record<string, { ok: boolean; error?: string }> = {};
    let allHealthy = true;

    if (deps.pool) {
      try {
        await deps.pool.query('SELECT 1');
        checks.postgres = { ok: true };
      } catch (err) {
        allHealthy = false;
        checks.postgres = { ok: false, error: err instanceof Error ? err.message : String(err) };
      }
    }

    if (deps.redis) {
      try {
        const pong = await deps.redis.ping();
        checks.redis = { ok: pong === 'PONG' };
        if (pong !== 'PONG') allHealthy = false;
      } catch (err) {
        allHealthy = false;
        checks.redis = { ok: false, error: err instanceof Error ? err.message : String(err) };
      }
    }

    if (deps.minio) {
      try {
        await deps.minio.checkHealth();
        checks.minio = { ok: true };
      } catch (err) {
        allHealthy = false;
        checks.minio = { ok: false, error: err instanceof Error ? err.message : String(err) };
      }
    }

    res.status(allHealthy ? 200 : 503).json({
      status: allHealthy ? 'ready' : 'degraded',
      service: deps.serviceName,
      checks,
      ts: new Date().toISOString(),
    });
  });

  return router;
}
