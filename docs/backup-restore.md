# MongoDB backup and restore procedure

Automated backups are not configured by this repository. The operator remains responsible for secure storage, encryption, access control, retention, and restore drills.

## Backup prerequisites

- Install a trusted MongoDB Database Tools release matching the deployment policy.
- Obtain credentials through a protected secret store or operator environment; never put them in shell history or reports.
- Confirm the target database name and that the destination is outside the live database host.

Example logical backup:

```bash
mongodump --uri="$MONGODB_BACKUP_URI" --archive="./backups/global-ai-travel-companion-YYYYMMDD.archive.gz" --gzip
```

Encrypt the archive before storing it, restrict access to the minimum operators, and keep at least daily backups for 30 days plus a monthly backup for the required retention period. Do not commit archives to this repository.

## Isolated restore test

Restore only to a separate test database or isolated MongoDB instance:

```bash
mongorestore --uri="$MONGODB_RESTORE_TEST_URI" --archive="./backups/global-ai-travel-companion-YYYYMMDD.archive.gz" --gzip --drop
```

Never use `--drop` against a live production URI. After restore, verify collection counts, indexes, `/api/health/ready`, authentication with a test account, ownership isolation, trip/expense retrieval, export redaction, and account deletion in the isolated environment. Delete the isolated restore after verification according to the test-data policy.

## Objectives and limitations

Until scheduled backups and restore drills exist, the practical RPO/RTO are **not guaranteed**. A reasonable initial target is RPO 24 hours and RTO 4 hours, subject to the selected MongoDB operator's actual capabilities. The current project makes no claim that backups are running.
