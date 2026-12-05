import type { DomainEventEnvelope } from './envelope.js';

export type UpcastTransform = (
  payload: Record<string, unknown>,
  envelope: DomainEventEnvelope,
) => Record<string, unknown>;

interface UpcastRule {
  fromVersion: number;
  toVersion: number;
  transform: UpcastTransform;
}

/**
 * Supports running v1 and v2 producers/consumers side by side by deterministically
 * upcasting older event payloads to the target version expected by a consumer.
 */
export class SchemaUpcasterRegistry {
  private readonly rules = new Map<string, UpcastRule[]>();

  register(
    eventType: string,
    fromVersion: number,
    toVersion: number,
    transform: UpcastTransform,
  ): this {
    if (toVersion <= fromVersion) {
      throw new Error(`Upcaster toVersion (${toVersion}) must exceed fromVersion (${fromVersion})`);
    }
    const existing = this.rules.get(eventType) ?? [];
    existing.push({ fromVersion, toVersion, transform });
    existing.sort((a, b) => a.fromVersion - b.fromVersion);
    this.rules.set(eventType, existing);
    return this;
  }

  upcast(envelope: DomainEventEnvelope, targetVersion: number): DomainEventEnvelope {
    if (envelope.schemaVersion >= targetVersion) {
      return envelope;
    }

    const typeRules = this.rules.get(envelope.eventType) ?? [];
    let currentVersion = envelope.schemaVersion;
    let currentPayload = { ...envelope.payload };

    while (currentVersion < targetVersion) {
      const rule = typeRules.find((r) => r.fromVersion === currentVersion);
      if (!rule) {
        throw new Error(
          `Missing upcaster for ${envelope.eventType} from v${currentVersion} toward v${targetVersion}`,
        );
      }
      currentPayload = rule.transform(currentPayload, {
        ...envelope,
        schemaVersion: currentVersion,
        payload: currentPayload,
      });
      currentVersion = rule.toVersion;
    }

    return {
      ...envelope,
      schemaVersion: currentVersion,
      payload: currentPayload,
    };
  }
}
