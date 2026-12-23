#!/usr/bin/env bash
set -euo pipefail

printf '%s\n' 'checkout replicas 6 ready 6 revision 91 manual scale at 12:03' > live.txt
printf '%s\n' 'source=desired.yaml interval=5m selfHeal=true lastSync=12:00' > sync.ini
printf '%s\n' 'name: checkout
replicas: 3' > desired.yaml
