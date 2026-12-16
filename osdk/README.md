<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ipaddress-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ipaddress-actor-v1`
- **Display Name**: IPAddress Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ipaddressActorOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ipaddressActorOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IpAllocationRecord` (PK: `entityId`) — A single IP network block allocation tracked by a regional internet registry (APNIC, ARIN, RIPE, LACNIC, AFRINIC).
- `IpNetworkBlock` (PK: `entityId`) — A merged or aggregated view of multiple IP allocation records forming a contiguous network block for analysis.
- `IpAnalysisResult` (PK: `entityId`) — Output of the analyzeIpBlockCoverage action — coverage metrics, fragmentation score, and anomaly flags for a network block.
- `MeshObservatoryNode` (PK: `entityId`) — A node in the KOToba mesh observatory that monitors actor health, KSE topics, and edge-tier placement.
- `KotobaEdnArtifact` (PK: `entityId`) — An EDN-format artifact produced by the actor pipeline — seed data, merged network data, or published manifests.
- `ActorManifest` (PK: `entityId`) — The actor-manifest.jsonld artifact describing actor identity, capabilities, and DID binding.
