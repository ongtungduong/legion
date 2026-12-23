# Data recovery

- Identify the recovery point and tolerated loss. Check the actual backup
  chain, log continuity, encryption key access and engine compatibility.
  Replicas can faithfully propagate accidental deletion.
- For a rehearsal, isolate the destination from replication, outbound jobs
  and production clients. Keep the original intact. Check space for restored
  data, replay and index rebuilds. Stop if the destination identity is uncertain.
- Verify a known record on each side of the cutoff, consistency across
  related tables or partitions and a representative application read.
  Include replay, reconnect and validation in the measured recovery time.
  Report any untested portion of the recovery objective.
- Treat cutover as a separate decision. Identify the single writer, handle
  writes since the restore point and state when reverting traffic would lose
  newer writes. A successful rehearsal grants no authority to switch traffic.

## Scope of recovery

- For object storage match endpoint, bucket, version, retention and
  encryption dependencies. Check a known object by reading it through the
  recovery path. Confirm each implementation's supported S3 features.
- For [Velero](https://velero.io/docs/v1.19/file-system-backup/) verify which
  volumes were included, by what mechanism, and whether snapshot data is
  accessible from the recovery environment. Cluster objects, persistent
  volumes and transaction-consistent database backups need separate evidence.
- For PostgreSQL identify the actual failover authority, such as CloudNativePG
  or Patroni. Verify the writer endpoint and replica lag before switching.
  Check fresh connections via PgBouncer or PgDog, including shard selection.
  For pgBackRest match stanza, backup, timeline and WAL coverage to the target.
  Do not promote an isolated recovery into a live cluster during a rehearsal.
- For MariaDB Galera verify primary component membership and synchronized
  nodes. Check MaxScale routing separately from node status, then verify a
  fresh application connection reaches the intended writer.
