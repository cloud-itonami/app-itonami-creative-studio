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

export const objMediaProject = defineObject({
  apiName: "MediaProject",
  displayName: "Media Project",
  pluralDisplayName: "Media Projects",
  description: "A kami.media-project/v1 EDN document that binds the canonical kami-eizo-timeline video EDL to the kami-ongaku-project DAW session without copying either model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    outputWidth: int(),
    outputHeight: int(),
    outputFps: int(),
    lastModifiedAt: ts(),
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

export const objEizoTimeline = defineObject({
  apiName: "EizoTimeline",
  displayName: "Eizo Timeline",
  pluralDisplayName: "Eizo Timelines",
  description: "The canonical kami-eizo-timeline video EDL preserving integer frames on the video side.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    timelineName: str(),
    totalFrames: int(),
    frameRate: int(),
    trackCount: int(),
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

export const objOngakuProject = defineObject({
  apiName: "OngakuProject",
  displayName: "Ongaku Project",
  pluralDisplayName: "Ongaku Projects",
  description: "The canonical kami-ongaku-project DAW session preserving integer ticks on the music side.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    totalTicks: int(),
    tempoMapVersion: int(),
    trackCount: int(),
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

export const objAssetRegistryEntry = defineObject({
  apiName: "AssetRegistryEntry",
  displayName: "Asset Registry Entry",
  pluralDisplayName: "Asset Registry Entrys",
  description: "A single media asset resolved through :media/assets, referenced by the media project and timeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetType: str(),
    fileSizeBytes: int(),
    registeredAt: ts(),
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

export const objRenderPlan = defineObject({
  apiName: "RenderPlan",
  displayName: "Render Plan",
  pluralDisplayName: "Render Plans",
  description: "A pure ffmpeg command vector produced by generateRenderPlan, remaining deterministic and side-effect-free.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputPath: str(),
    commandVector: str(),
    estimatedDurationSeconds: dbl(),
    isApproved: bool(),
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

export const objPlayheadPosition = defineObject({
  apiName: "PlayheadPosition",
  displayName: "Playhead Position",
  pluralDisplayName: "Playhead Positions",
  description: "A derived transport position computed by computePlayheadPosition, providing frame, SMPTE, seconds, and music tick alignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frame: int(),
    smpteTimecode: str(),
    seconds: dbl(),
    musicTick: int(),
    computedAt: ts(),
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

export const linkMediaProjectHasTimeline = defineLink({
  apiName: "mediaProjectHasTimeline",
  one: {
    object: objMediaProject,
    metadata: {
      apiName: "timelines",
      displayName: "timelines",
      pluralDisplayName: "timelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEizoTimeline,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMediaProjectHasMusicSession = defineLink({
  apiName: "mediaProjectHasMusicSession",
  one: {
    object: objMediaProject,
    metadata: {
      apiName: "musicSessions",
      displayName: "musicSessions",
      pluralDisplayName: "musicSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakuProject,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMediaProjectReferencesAsset = defineLink({
  apiName: "mediaProjectReferencesAsset",
  one: {
    object: objMediaProject,
    metadata: {
      apiName: "referencedAssets",
      displayName: "referencedAssets",
      pluralDisplayName: "referencedAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssetRegistryEntry,
    metadata: {
      apiName: "referencingProject",
      displayName: "referencingProject",
      pluralDisplayName: "referencingProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMediaProjectProducesRenderPlan = defineLink({
  apiName: "mediaProjectProducesRenderPlan",
  one: {
    object: objMediaProject,
    metadata: {
      apiName: "renderPlans",
      displayName: "renderPlans",
      pluralDisplayName: "renderPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPlan,
    metadata: {
      apiName: "sourceProject",
      displayName: "sourceProject",
      pluralDisplayName: "sourceProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEizoTimelineHasPlayheadPosition = defineLink({
  apiName: "eizoTimelineHasPlayheadPosition",
  one: {
    object: objEizoTimeline,
    metadata: {
      apiName: "playheadPositions",
      displayName: "playheadPositions",
      pluralDisplayName: "playheadPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlayheadPosition,
    metadata: {
      apiName: "sourceTimeline",
      displayName: "sourceTimeline",
      pluralDisplayName: "sourceTimeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kamiCreativeStudioToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kamiCreativeStudioGovernedRecords",
      displayName: "kamiCreativeStudioGovernedRecords",
      pluralDisplayName: "kamiCreativeStudioGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaProject,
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
  apiName: "kamiCreativeStudioToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kamiCreativeStudioDomainItems",
      displayName: "kamiCreativeStudioDomainItems",
      pluralDisplayName: "kamiCreativeStudioDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMediaProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAsset = defineCreateObjectAction({
  objectType: objAssetRegistryEntry,
  apiName: "register-asset",
  displayName: "Register Asset",
  description: "Registers a new media asset into the :media/assets registry for resolution by media projects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    assetType: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateMediaProject = defineCreateObjectAction({
  objectType: objMediaProject,
  apiName: "validate-media-project",
  displayName: "Validate Media Project",
  description: "Runs kami.media-project validation on the project, computing the validationDigest and checking timeline/music sync integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    outputWidth: reqInt(),
    outputHeight: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRenderPlan = defineCreateObjectAction({
  objectType: objRenderPlan,
  apiName: "generate-render-plan",
  displayName: "Generate Render Plan",
  description: "Produces a pure ffmpeg command vector from the media project, timeline, and music session without side effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    commandVector: reqStr(),
    estimatedDurationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRenderPlan = defineCreateObjectAction({
  objectType: objRenderPlan,
  apiName: "approve-render-plan",
  displayName: "Approve Render Plan",
  description: "Marks a render plan as approved, transitioning it from VALIDATE_ONLY to VALIDATE_AND_EXECUTE posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    commandVector: reqStr(),
    estimatedDurationSeconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputePlayheadPosition = defineCreateObjectAction({
  objectType: objPlayheadPosition,
  apiName: "compute-playhead-position",
  displayName: "Compute Playhead Position",
  description: "Computes the derived transport position (frame, SMPTE, seconds, music tick) for a given timeline position.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frame: reqInt(),
    smpteTimecode: reqStr(),
    seconds: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
