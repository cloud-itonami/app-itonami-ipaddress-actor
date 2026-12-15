import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ipaddress-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIpNetworkBlock = defineObject({
  apiName: "IpNetworkBlock",
  displayName: "IP Network Block",
  pluralDisplayName: "IP Network Blocks",
  description: "A CIDR-notation IP network block ingested from RIR or APNIC sources and stored in the KOTOBA mesh.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cidrNotation: str(),
    prefixLength: int(),
    rirSource: str(),
    ingestedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpAllocationRecord = defineObject({
  apiName: "IpAllocationRecord",
  displayName: "IP Allocation Record",
  pluralDisplayName: "IP Allocation Records",
  description: "An individual IP address allocation event tracked within a network block, sourced from APNIC or RIR data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocatedIp: str(),
    allocationDate: ts(),
    allocationStatus: str(),
    parentBlockId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshObservatoryNode = defineObject({
  apiName: "MeshObservatoryNode",
  displayName: "Mesh Observatory Node",
  pluralDisplayName: "Mesh Observatory Nodes",
  description: "A KOTOBA mesh observatory node running on KSE that processes IP address actor triggers and publishes control datoms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    placementTier: str(),
    spreadZone: str(),
    lastHeartbeat: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "A KOTOBA actor manifest artifact that defines the actor's components, triggers, and capabilities for the ipaddress domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorVersion: str(),
    triggerTopic: str(),
    requiredCapabilities: str(),
    manifestHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpAnalysisResult = defineObject({
  apiName: "IpAnalysisResult",
  displayName: "IP Analysis Result",
  pluralDisplayName: "IP Analysis Results",
  description: "The output of an IP address analysis run, containing computed metrics and classifications for a network block.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    analyzedBlockCidr: str(),
    totalAddresses: int(),
    allocatedCount: int(),
    utilizationRatio: dbl(),
    analysisTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaEdnArtifact = defineObject({
  apiName: "KotobaEdnArtifact",
  displayName: "Kotoba EDN Artifact",
  pluralDisplayName: "Kotoba EDN Artifacts",
  description: "A KOTOBA EDN data artifact used for IP network data ingestion, seeding, and mesh control datoms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactType: str(),
    recordCount: int(),
    lastModified: ts(),
    isCompiled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsNetworkBlock = defineLink({
  apiName: "containsNetworkBlock",
  one: {
    object: objIpNetworkBlock,
    metadata: {
      apiName: "allocationRecords",
      displayName: "allocationRecords",
      pluralDisplayName: "allocationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAllocationRecord,
    metadata: {
      apiName: "parentNetworkBlock",
      displayName: "parentNetworkBlock",
      pluralDisplayName: "parentNetworkBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitorsObservatoryNode = defineLink({
  apiName: "monitorsObservatoryNode",
  one: {
    object: objMeshObservatoryNode,
    metadata: {
      apiName: "managedManifests",
      displayName: "managedManifests",
      pluralDisplayName: "managedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "monitoringNode",
      displayName: "monitoringNode",
      pluralDisplayName: "monitoringNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesAnalysisResult = defineLink({
  apiName: "producesAnalysisResult",
  one: {
    object: objIpNetworkBlock,
    metadata: {
      apiName: "analysisResults",
      displayName: "analysisResults",
      pluralDisplayName: "analysisResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAnalysisResult,
    metadata: {
      apiName: "analyzedNetworkBlock",
      displayName: "analyzedNetworkBlock",
      pluralDisplayName: "analyzedNetworkBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoresEdnArtifact = defineLink({
  apiName: "storesEdnArtifact",
  one: {
    object: objMeshObservatoryNode,
    metadata: {
      apiName: "storedArtifacts",
      displayName: "storedArtifacts",
      pluralDisplayName: "storedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaEdnArtifact,
    metadata: {
      apiName: "storageNode",
      displayName: "storageNode",
      pluralDisplayName: "storageNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesActorManifest = defineLink({
  apiName: "referencesActorManifest",
  one: {
    object: objIpAnalysisResult,
    metadata: {
      apiName: "referencedManifests",
      displayName: "referencedManifests",
      pluralDisplayName: "referencedManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "referencingResult",
      displayName: "referencingResult",
      pluralDisplayName: "referencingResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestIpNetworkBlock = defineCreateObjectAction({
  objectType: objIpNetworkBlock,
  apiName: "ingest-ip-network-block",
  displayName: "Ingest IP Network Block",
  description: "Ingest a new IP network block from APNIC or RIR source data into the KOTOBA mesh.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cidrNotation: reqStr(),
    prefixLength: reqInt(),
    rirSource: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAnalyzeIpBlockCoverage = defineCreateObjectAction({
  objectType: objIpAnalysisResult,
  apiName: "analyze-ip-block-coverage",
  displayName: "Analyze IP Block Coverage",
  description: "Run analysis on an IP network block to compute utilization metrics and allocation statistics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    analyzedBlockCidr: reqStr(),
    totalAddresses: reqInt(),
    allocatedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployMeshObservatory = defineCreateObjectAction({
  objectType: objMeshObservatoryNode,
  apiName: "deploy-mesh-observatory",
  displayName: "Deploy Mesh Observatory",
  description: "Deploy a new KOTOBA mesh observatory node with specified placement tier and zone spread.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    placementTier: reqStr(),
    spreadZone: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "publish-actor-manifest",
  displayName: "Publish Actor Manifest",
  description: "Compile and publish an actor manifest to the KOTOBA mesh control datoms via CID.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorVersion: reqStr(),
    triggerTopic: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSeedKotobaEdnArtifact = defineCreateObjectAction({
  objectType: objKotobaEdnArtifact,
  apiName: "seed-kotoba-edn-artifact",
  displayName: "Seed Kotoba EDN Artifact",
  description: "Initialize or seed a KOTOBA EDN artifact for IP network data ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    artifactType: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
