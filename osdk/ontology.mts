import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIpAllocationRecord = defineObject({
  apiName: "IpAllocationRecord",
  displayName: "IP Allocation Record",
  pluralDisplayName: "IP Allocation Records",
  description: "A single IP network block allocation tracked by a regional internet registry (APNIC, ARIN, RIPE, LACNIC, AFRINIC).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cidrBlock: str(),
    registryName: str(),
    allocationDate: ts(),
    status: str(),
    addressCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpNetworkBlock = defineObject({
  apiName: "IpNetworkBlock",
  displayName: "IP Network Block",
  pluralDisplayName: "IP Network Blocks",
  description: "A merged or aggregated view of multiple IP allocation records forming a contiguous network block for analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    aggregateCidr: str(),
    coverageRatio: dbl(),
    lastMergedAt: ts(),
    isContiguous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIpAnalysisResult = defineObject({
  apiName: "IpAnalysisResult",
  displayName: "IP Analysis Result",
  pluralDisplayName: "IP Analysis Results",
  description: "Output of the analyzeIpBlockCoverage action — coverage metrics, fragmentation score, and anomaly flags for a network block.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fragmentationScore: dbl(),
    anomalyCount: int(),
    analysisTimestamp: ts(),
    hasAnomalies: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshObservatoryNode = defineObject({
  apiName: "MeshObservatoryNode",
  displayName: "Mesh Observatory Node",
  pluralDisplayName: "Mesh Observatory Nodes",
  description: "A node in the KOToba mesh observatory that monitors actor health, KSE topics, and edge-tier placement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    placementTier: str(),
    isHealthy: bool(),
    lastHeartbeat: ts(),
    kseTopic: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaEdnArtifact = defineObject({
  apiName: "KotobaEdnArtifact",
  displayName: "Kotoba EDN Artifact",
  pluralDisplayName: "Kotoba EDN Artifacts",
  description: "An EDN-format artifact produced by the actor pipeline — seed data, merged network data, or published manifests.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    contentDigest: str(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The actor-manifest.jsonld artifact describing actor identity, capabilities, and DID binding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    manifestVersion: str(),
    capabilities: str(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsAllocation = defineLink({
  apiName: "containsAllocation",
  one: {
    object: objIpNetworkBlock,
    metadata: {
      apiName: "childRecords",
      displayName: "childRecords",
      pluralDisplayName: "childRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAllocationRecord,
    metadata: {
      apiName: "parentBlock",
      displayName: "parentBlock",
      pluralDisplayName: "parentBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesAnalysis = defineLink({
  apiName: "producesAnalysis",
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
      apiName: "analyzedBlock",
      displayName: "analyzedBlock",
      pluralDisplayName: "analyzedBlock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitorsNode = defineLink({
  apiName: "monitorsNode",
  one: {
    object: objMeshObservatoryNode,
    metadata: {
      apiName: "monitoredManifests",
      displayName: "monitoredManifests",
      pluralDisplayName: "monitoredManifests",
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

export const linkEmitsArtifact = defineLink({
  apiName: "emitsArtifact",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "emittedArtifacts",
      displayName: "emittedArtifacts",
      pluralDisplayName: "emittedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaEdnArtifact,
    metadata: {
      apiName: "emittingManifest",
      displayName: "emittingManifest",
      pluralDisplayName: "emittingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedsBlock = defineLink({
  apiName: "seedsBlock",
  one: {
    object: objKotobaEdnArtifact,
    metadata: {
      apiName: "seededBlocks",
      displayName: "seededBlocks",
      pluralDisplayName: "seededBlocks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpNetworkBlock,
    metadata: {
      apiName: "seedSource",
      displayName: "seedSource",
      pluralDisplayName: "seedSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ipaddressActorOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ipaddressActorOntologyGovernedRecords",
      displayName: "ipaddressActorOntologyGovernedRecords",
      pluralDisplayName: "ipaddressActorOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAllocationRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ipaddressActorOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ipaddressActorOntologyDomainItems",
      displayName: "ipaddressActorOntologyDomainItems",
      pluralDisplayName: "ipaddressActorOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIpAllocationRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestIpNetworkBlock = defineCreateObjectAction({
  objectType: objIpAllocationRecord,
  apiName: "ingest-ip-network-block",
  displayName: "Ingest IP Network Block",
  description: "Ingest a new IP allocation record from APNIC or other registry data into the ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cidrBlock: reqStr(),
    registryName: reqStr(),
    allocationDate: reqTs(),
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
  description: "Run coverage analysis on an IP network block, producing fragmentation and anomaly metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fragmentationScore: reqDbl(),
    anomalyCount: reqInt(),
    analysisTimestamp: reqTs(),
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
  description: "Deploy a new KOToba mesh observatory node to the edge tier with KSE topic subscription.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    placementTier: reqStr(),
    isHealthy: reqBool(),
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
  description: "Publish or update the actor-manifest.jsonld with current capabilities and DID binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    manifestVersion: reqStr(),
    capabilities: reqStr(),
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
  description: "Create a new Kotoba EDN artifact from seed or merged network data for mesh distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    contentDigest: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
