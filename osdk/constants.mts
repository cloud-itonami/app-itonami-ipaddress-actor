export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ipaddress-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ipaddress-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ipaddressactormesh" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIpaddressActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "IPAddress Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for IP address network intelligence actors that ingest, analyze, and publish IP network data through the KOTOBA mesh observatory." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ipaddress-actor-mesh-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IpNetworkBlock": "entityId",
  "IpAllocationRecord": "entityId",
  "MeshObservatoryNode": "entityId",
  "ActorManifest": "entityId",
  "IpAnalysisResult": "entityId",
  "KotobaEdnArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-ip-network-block": {
    "objectType": "IpNetworkBlock",
    "primaryKey": "entityId"
  },
  "analyze-ip-block-coverage": {
    "objectType": "IpAnalysisResult",
    "primaryKey": "entityId"
  },
  "deploy-mesh-observatory": {
    "objectType": "MeshObservatoryNode",
    "primaryKey": "entityId"
  },
  "publish-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "seed-kotoba-edn-artifact": {
    "objectType": "KotobaEdnArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
