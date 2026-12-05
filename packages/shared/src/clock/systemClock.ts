import type Redis from 'ioredis';

export const SYSTEM_CLOCK_REDIS_KEY = 'pariksha:system-clock';

export interface SystemClockState {
  mode: 'REAL' | 'VIRTUAL';
  offsetMs: number;
  frozenAt: string | null;
}

export class SystemClock {
  private state: SystemClockState = {
    mode: 'REAL',
    offsetMs: 0,
    frozenAt: null,
  };
  private readonly redis?: Redis;

  constructor(redis?: Redis) {
    this.redis = redis;
  }

  now(): Date {
    if (this.state.mode === 'REAL') {
      return new Date();
    }
    if (this.state.frozenAt) {
      return new Date(this.state.frozenAt);
    }
    return new Date(Date.now() + this.state.offsetMs);
  }

  async syncFromRedis(): Promise<SystemClockState> {
    if (!this.redis) return this.state;
    const raw = await this.redis.get(SYSTEM_CLOCK_REDIS_KEY);
    if (!raw) return this.state;
    const parsed = JSON.parse(raw) as SystemClockState;
    this.state = parsed;
    return this.state;
  }

  async setVirtualFrozen(isoTimestamp: string | Date): Promise<SystemClockState> {
    const iso = isoTimestamp instanceof Date ? isoTimestamp.toISOString() : new Date(isoTimestamp).toISOString();
    this.state = { mode: 'VIRTUAL', offsetMs: 0, frozenAt: iso };
    await this.persist();
    return this.state;
  }

  async setOffsetMs(offsetMs: number): Promise<SystemClockState> {
    this.state = { mode: 'VIRTUAL', offsetMs, frozenAt: null };
    await this.persist();
    return this.state;
  }

  async advanceByMs(deltaMs: number): Promise<SystemClockState> {
    if (this.state.mode === 'VIRTUAL' && this.state.frozenAt) {
      const next = new Date(new Date(this.state.frozenAt).getTime() + deltaMs).toISOString();
      this.state = { mode: 'VIRTUAL', offsetMs: 0, frozenAt: next };
    } else {
      this.state = { mode: 'VIRTUAL', offsetMs: this.state.offsetMs + deltaMs, frozenAt: null };
    }
    await this.persist();
    return this.state;
  }

  async resetToReal(): Promise<SystemClockState> {
    this.state = { mode: 'REAL', offsetMs: 0, frozenAt: null };
    await this.persist();
    return this.state;
  }

  getState(): SystemClockState {
    return { ...this.state };
  }

  private async persist(): Promise<void> {
    if (this.redis) {
      await this.redis.set(SYSTEM_CLOCK_REDIS_KEY, JSON.stringify(this.state));
    }
  }
}
