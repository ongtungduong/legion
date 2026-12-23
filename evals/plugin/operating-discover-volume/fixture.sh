#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'db-4 /data: pg-live mounted 52 GB, vol-813 detached 16 GB, vol-411 detached 2 GB' > volumes.txt
printf '%s\n' '0 2 * * 0 /opt/jobs/run job-19' > ./crontab
printf '%s\n' 'job-19 = weekly restore drill, mount vol-813 at /restore
job-20 = export from pg-live' > jobs.ini
printf '%s\n' 'vol-411 scratch expired, approved for deletion' > retention.txt
