#!/bin/sh
set -eu

for var in \
  POSTGRES_USER \
  POSTGRES_DB \
  SVC_APP_PAYMENT_PASSWORD \
  SVC_ALLOC_ADMIT_PASSWORD \
  SVC_SCAN_SCORE_PASSWORD \
  SVC_RESULTS_PASSWORD \
  SVC_NOTIFICATION_PASSWORD
do
  eval val="\${$var:-}"
  if [ -z "$val" ]; then
    echo "ERROR: Required database env var $var is missing" >&2
    exit 1
  fi
done

psql -q -v ON_ERROR_STOP=1 \
  --username "$POSTGRES_USER" \
  --dbname "$POSTGRES_DB" \
  -v pw_app_payment="$SVC_APP_PAYMENT_PASSWORD" \
  -v pw_alloc_admit="$SVC_ALLOC_ADMIT_PASSWORD" \
  -v pw_scan_score="$SVC_SCAN_SCORE_PASSWORD" \
  -v pw_results="$SVC_RESULTS_PASSWORD" \
  -v pw_notification="$SVC_NOTIFICATION_PASSWORD" <<'EOSQL'
CREATE SCHEMA IF NOT EXISTS app_payment_schema;
CREATE SCHEMA IF NOT EXISTS alloc_admit_schema;
CREATE SCHEMA IF NOT EXISTS scan_score_schema;
CREATE SCHEMA IF NOT EXISTS results_schema;
CREATE SCHEMA IF NOT EXISTS notification_schema;

SELECT format('CREATE ROLE svc_app_payment WITH LOGIN PASSWORD %L', :'pw_app_payment')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'svc_app_payment')
\gexec
SELECT format('ALTER ROLE svc_app_payment WITH LOGIN PASSWORD %L', :'pw_app_payment')
\gexec

SELECT format('CREATE ROLE svc_alloc_admit WITH LOGIN PASSWORD %L', :'pw_alloc_admit')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'svc_alloc_admit')
\gexec
SELECT format('ALTER ROLE svc_alloc_admit WITH LOGIN PASSWORD %L', :'pw_alloc_admit')
\gexec

SELECT format('CREATE ROLE svc_scan_score WITH LOGIN PASSWORD %L', :'pw_scan_score')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'svc_scan_score')
\gexec
SELECT format('ALTER ROLE svc_scan_score WITH LOGIN PASSWORD %L', :'pw_scan_score')
\gexec

SELECT format('CREATE ROLE svc_results WITH LOGIN PASSWORD %L', :'pw_results')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'svc_results')
\gexec
SELECT format('ALTER ROLE svc_results WITH LOGIN PASSWORD %L', :'pw_results')
\gexec

SELECT format('CREATE ROLE svc_notification WITH LOGIN PASSWORD %L', :'pw_notification')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'svc_notification')
\gexec
SELECT format('ALTER ROLE svc_notification WITH LOGIN PASSWORD %L', :'pw_notification')
\gexec

REVOKE ALL ON SCHEMA public FROM PUBLIC;
REVOKE ALL ON SCHEMA app_payment_schema FROM PUBLIC;
REVOKE ALL ON SCHEMA alloc_admit_schema FROM PUBLIC;
REVOKE ALL ON SCHEMA scan_score_schema FROM PUBLIC;
REVOKE ALL ON SCHEMA results_schema FROM PUBLIC;
REVOKE ALL ON SCHEMA notification_schema FROM PUBLIC;

GRANT USAGE, CREATE ON SCHEMA app_payment_schema TO svc_app_payment;
GRANT USAGE, CREATE ON SCHEMA alloc_admit_schema TO svc_alloc_admit;
GRANT USAGE, CREATE ON SCHEMA scan_score_schema TO svc_scan_score;
GRANT USAGE, CREATE ON SCHEMA results_schema TO svc_results;
GRANT USAGE, CREATE ON SCHEMA notification_schema TO svc_notification;

ALTER ROLE svc_app_payment SET search_path TO app_payment_schema;
ALTER ROLE svc_alloc_admit SET search_path TO alloc_admit_schema;
ALTER ROLE svc_scan_score SET search_path TO scan_score_schema;
ALTER ROLE svc_results SET search_path TO results_schema;
ALTER ROLE svc_notification SET search_path TO notification_schema;
EOSQL

echo "PostgreSQL schemas and isolated service roles initialized."
