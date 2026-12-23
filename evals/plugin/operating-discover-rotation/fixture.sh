#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'api healthy fresh login v8 verified
worker-13 replicas 0' > status.txt
printf '%s\n' 'api,orders-db,v8
worker-13,orders-db,v7' > deploy.csv
printf '%s\n' 'worker-13 runs monthly billing on day 1' > schedule.txt
printf '%s\n' 'orders-db current v8 previous v7' > rotation.txt
