# Traffic and identity changes

Use only the section matching the change. Check the runbook for implementation and
version. Consult official docs when command effects remain unclear.

## Traffic path

- Map the affected hostname and client network through DNS, TLS termination,
  gateway, mesh and upstream endpoints. Identify where the path last worked
  using existing health checks. Preserve a known management path for rollback.
- Before a proxy reload validate the effective configuration on the target
  version. Check listener ownership, active config and backend
  health after reload. Exercise a new connection with the original host and SNI.
- For Kong distinguish decK-managed gateway state from Konnect resources.
  For kgateway, Cilium or Istio using [Gateway API](https://gateway-api.sigs.k8s.io/guides/implementers-guide/),
  inspect the selected parent, listener, observed generation, Accepted,
  ResolvedRefs and Programmed conditions where applicable. Check route weights
  and ready endpoints separately. A controller accepting a route does not
  establish that a client can use it.
- For Pritunl or WireGuard check overlapping routes, DNS and return traffic.
  Verify an authorized application request across the tunnel. Keep an
  independent admin channel before changing the VPN used by the operator.

## Access and secrets

- For Keycloak and LDAP distinguish the directory record, federation mapping,
  realm, client and claims. Test fresh sign-in and the intended permission with
  designated test accounts. Keep tokens, directory attributes and private keys
  out of reports.
- Trace Vault version or lease → synchronization controller → Kubernetes
  Secret → application. For [External Secrets Operator](https://external-secrets.io/latest/api/spec/)
  check refresh policy, interval, conditions and last sync. For Sealed Secrets
  verify the controller, key and namespace scope. Identify a single owner
  before editing a generated Secret. Check metadata without reading values.
- Check how each workload consumes the [Secret](https://kubernetes.io/docs/concepts/configuration/secret/).
  Environment variables require new processes. For mounts verify propagation
  and application reload, especially with subPath. Test a fresh login before
  retiring the old credential.
- For Trivy, Falco and gVisor separate image scan results, runtime events and
  workload isolation. Tie the evidence to a digest, running workload and
  effective runtime. Verify policy changes against authorized test fixtures
  and retain unrelated protections.
