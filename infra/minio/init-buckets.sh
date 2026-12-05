#!/bin/sh
set -eu

if [ -z "${MINIO_ROOT_USER:-}" ] || [ -z "${MINIO_ROOT_PASSWORD:-}" ]; then
  echo "ERROR: MINIO_ROOT_USER and MINIO_ROOT_PASSWORD must be set" >&2
  exit 1
fi

ENDPOINT="${MINIO_ENDPOINT:-http://minio:9000}"

until mc alias set local "$ENDPOINT" "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD"; do
  echo "Waiting for MinIO at $ENDPOINT..."
  sleep 2
done

for bucket in "${MINIO_BUCKET_PHOTOS:?MINIO_BUCKET_PHOTOS required}" "${MINIO_BUCKET_ADMIT_CARDS:?MINIO_BUCKET_ADMIT_CARDS required}" "${MINIO_BUCKET_ANSWER_SHEETS:?MINIO_BUCKET_ANSWER_SHEETS required}"; do
  mc mb --ignore-existing "local/${bucket}"
  mc anonymous set none "local/${bucket}"
done

echo "MinIO private buckets initialized successfully."
