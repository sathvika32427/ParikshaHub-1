import {
  CreateBucketCommand,
  GetObjectCommand,
  HeadBucketCommand,
  HeadObjectCommand,
  ListBucketsCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { createHash } from 'node:crypto';
import type { Readable } from 'node:stream';

export interface MinioConfig {
  endpoint?: string;
  region?: string;
  accessKeyId?: string;
  secretAccessKey?: string;
}

export const objectKeys = {
  candidatePhoto: (applicantId: string, sha256Prefix: string, ext = 'jpg') =>
    `photos/${applicantId}/${sha256Prefix.slice(0, 12)}.${ext}`,
  admitCard: (examCycle: string, applicantId: string, versionNo: number, compositeHash8: string) =>
    `${examCycle}/${applicantId}/v${versionNo}-${compositeHash8.slice(0, 8)}.pdf`,
  answerSheet: (hubId: string, shiftId: number, sheetBarcode: string) =>
    `shift-${shiftId}/${hubId}/${sheetBarcode}.png`,
};

export class MinioStorageClient {
  public readonly s3: S3Client;

  constructor(config?: MinioConfig) {
    const endpoint = config?.endpoint ?? process.env.MINIO_ENDPOINT;
    const region = config?.region ?? process.env.MINIO_REGION;
    const accessKeyId = config?.accessKeyId ?? process.env.MINIO_ROOT_USER;
    const secretAccessKey = config?.secretAccessKey ?? process.env.MINIO_ROOT_PASSWORD;

    if (!endpoint || !region || !accessKeyId || !secretAccessKey) {
      throw new Error(
        'Missing MinIO configuration: MINIO_ENDPOINT, MINIO_REGION, MINIO_ROOT_USER, and MINIO_ROOT_PASSWORD are required',
      );
    }

    this.s3 = new S3Client({
      endpoint,
      region,
      forcePathStyle: true,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  async ensureBucket(bucket: string): Promise<void> {
    try {
      await this.s3.send(new HeadBucketCommand({ Bucket: bucket }));
    } catch {
      await this.s3.send(new CreateBucketCommand({ Bucket: bucket }));
    }
  }

  async putObject(
    bucket: string,
    key: string,
    body: Buffer | Uint8Array | string,
    contentType = 'application/octet-stream',
  ): Promise<{ key: string; sha256: string }> {
    const buffer = typeof body === 'string' ? Buffer.from(body) : Buffer.from(body);
    const sha256 = createHash('sha256').update(buffer).digest('hex');

    await this.s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: buffer,
        ContentType: contentType,
        Metadata: { sha256 },
      }),
    );

    return { key, sha256 };
  }

  async getObjectBuffer(bucket: string, key: string): Promise<Buffer> {
    const res = await this.s3.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
    const stream = res.Body as Readable;
    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    return Buffer.concat(chunks);
  }

  async objectExists(bucket: string, key: string): Promise<boolean> {
    try {
      await this.s3.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
      return true;
    } catch {
      return false;
    }
  }

  async checkHealth(): Promise<string[]> {
    const res = await this.s3.send(new ListBucketsCommand({}));
    return (res.Buckets ?? []).map((b) => b.Name ?? '').filter(Boolean);
  }
}
