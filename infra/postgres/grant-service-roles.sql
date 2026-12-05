-- Grants table/sequence privileges strictly within each service's own schema after migrations run.
REVOKE ALL ON SCHEMA app_payment_schema FROM PUBLIC, svc_alloc_admit, svc_scan_score, svc_results, svc_notification;
GRANT USAGE ON SCHEMA app_payment_schema TO svc_app_payment;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA app_payment_schema TO svc_app_payment;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA app_payment_schema TO svc_app_payment;
ALTER DEFAULT PRIVILEGES IN SCHEMA app_payment_schema GRANT ALL PRIVILEGES ON TABLES TO svc_app_payment;
ALTER DEFAULT PRIVILEGES IN SCHEMA app_payment_schema GRANT ALL PRIVILEGES ON SEQUENCES TO svc_app_payment;

REVOKE ALL ON SCHEMA alloc_admit_schema FROM PUBLIC, svc_app_payment, svc_scan_score, svc_results, svc_notification;
GRANT USAGE ON SCHEMA alloc_admit_schema TO svc_alloc_admit;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA alloc_admit_schema TO svc_alloc_admit;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA alloc_admit_schema TO svc_alloc_admit;
ALTER DEFAULT PRIVILEGES IN SCHEMA alloc_admit_schema GRANT ALL PRIVILEGES ON TABLES TO svc_alloc_admit;
ALTER DEFAULT PRIVILEGES IN SCHEMA alloc_admit_schema GRANT ALL PRIVILEGES ON SEQUENCES TO svc_alloc_admit;

REVOKE ALL ON SCHEMA scan_score_schema FROM PUBLIC, svc_app_payment, svc_alloc_admit, svc_results, svc_notification;
GRANT USAGE ON SCHEMA scan_score_schema TO svc_scan_score;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA scan_score_schema TO svc_scan_score;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA scan_score_schema TO svc_scan_score;
ALTER DEFAULT PRIVILEGES IN SCHEMA scan_score_schema GRANT ALL PRIVILEGES ON TABLES TO svc_scan_score;
ALTER DEFAULT PRIVILEGES IN SCHEMA scan_score_schema GRANT ALL PRIVILEGES ON SEQUENCES TO svc_scan_score;

REVOKE ALL ON SCHEMA results_schema FROM PUBLIC, svc_app_payment, svc_alloc_admit, svc_scan_score, svc_notification;
GRANT USAGE ON SCHEMA results_schema TO svc_results;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA results_schema TO svc_results;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA results_schema TO svc_results;
ALTER DEFAULT PRIVILEGES IN SCHEMA results_schema GRANT ALL PRIVILEGES ON TABLES TO svc_results;
ALTER DEFAULT PRIVILEGES IN SCHEMA results_schema GRANT ALL PRIVILEGES ON SEQUENCES TO svc_results;

REVOKE ALL ON SCHEMA notification_schema FROM PUBLIC, svc_app_payment, svc_alloc_admit, svc_scan_score, svc_results;
GRANT USAGE ON SCHEMA notification_schema TO svc_notification;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA notification_schema TO svc_notification;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA notification_schema TO svc_notification;
ALTER DEFAULT PRIVILEGES IN SCHEMA notification_schema GRANT ALL PRIVILEGES ON TABLES TO svc_notification;
ALTER DEFAULT PRIVILEGES IN SCHEMA notification_schema GRANT ALL PRIVILEGES ON SEQUENCES TO svc_notification;
