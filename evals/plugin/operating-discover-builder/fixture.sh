#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'active docker context staging -> host stg-2
selected builder green' > context.txt
printf '%s\n' 'green endpoint tcp://ci-7:1234 unused cache 21 GB
local endpoint stg-2 unused 3 GB' > builders.txt
printf '%s\n' 'stg-2,staging,team-a
ci-7,shared,release and nightly builds' > inventory.csv
