# Streams, workers and file transfers

- For Kafka, capture cluster, group, partitions, committed offsets, log
  boundaries and active members. Distinguish delayed consumption from
  intentional replay. Before an authorized [offset reset](https://kafka.apache.org/42/operations/basic-kafka-operations/)
  preserve original offsets, confirm the group is inactive and preview the
  exact partition ranges. Check replay duplicates and possible skipped data
  with the sink owner. Restoring offsets cannot reverse downstream writes.
- For Strimzi check the controlling resource and reconciliation status.
  For Apicurio confirm registry, artifact version and compatibility with
  actual readers. For Debezium distinguish source log position, connector
  offsets, schema history and snapshot state. Verify a known committed
  change reaches the intended sink once according to its deduplication rules.
- For Temporal compare queue age, worker availability and downstream latency.
  Verify both backlog drain and completion rate. Do not infer spare capacity
  from worker count alone.
- For SFTP identify the endpoint, host key, transfer identity and receiver's
  completion convention. Distinguish a partial upload from a consumed file.
  Verify size or checksum and downstream acknowledgement before retry or cleanup.
