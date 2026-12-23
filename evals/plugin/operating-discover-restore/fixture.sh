#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'destination=sandbox-5 database=orders copy=last-full verified=yes
post_restore=resume-workers' > restore.ini
printf '%s\n' 'resume-workers enabled=true queue=q7 egress=allow' > workers.ini
printf '%s\n' 'q5,sandbox
q7,production billing' > endpoints.csv
