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
  description: "Common governed interface for cloud-itonami/app-itonami-creative-studio under ADR-2608130100 and ADR-0093.",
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

export const objMediaProject = defineObject({
  apiName: "MediaProject",
  displayName: "Media Project",
  pluralDisplayName: "Media Projects",
  description: "A kami.media-project/v1 document that binds a canonical kami-eizo-timeline video EDL to a kami-ongaku-project DAW session without copying either model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    outputWidth: int(),
    outputHeight: int(),
    outputFps: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEizoTimeline = defineObject({
  apiName: "EizoTimeline",
  displayName: "Eizo Timeline",
  pluralDisplayName: "Eizo Timelines",
  description: "A canonical kami-eizo-timeline video EDL preserving integer frames on the video side.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    timelineName: str(),
    totalFrames: int(),
    frameRate: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOngakuProject = defineObject({
  apiName: "OngakuProject",
  displayName: "Ongaku Project",
  pluralDisplayName: "Ongaku Projects",
  description: "A canonical kami-ongaku-project DAW session preserving integer ticks on the music side.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionName: str(),
    totalTicks: int(),
    tempoMapVersion: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssetRegistryEntry = defineObject({
  apiName: "AssetRegistryEntry",
  displayName: "Asset Registry Entry",
  pluralDisplayName: "Asset Registry Entrys",
  description: "An entry in the :media/assets registry used to resolve asset IDs referenced by media projects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    assetType: str(),
    fileSizeBytes: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPlan = defineObject({
  apiName: "RenderPlan",
  displayName: "Render Plan",
  pluralDisplayName: "Render Plans",
  description: "A pure-data ffmpeg command vector produced by media/render-plan; the browser or fleet host owns file access and process execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    outputPath: str(),
    commandVector: str(),
    isApproved: bool(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlayheadPosition = defineObject({
  apiName: "PlayheadPosition",
  displayName: "Playhead Position",
  pluralDisplayName: "Playhead Positions",
  description: "A derived transport position from media/playhead providing frame, SMPTE, seconds, and music tick alignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    frameNumber: int(),
    smpteTimecode: str(),
    secondsOffset: dbl(),
    musicTick: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBindsTimeline = defineLink({
  apiName: "bindsTimeline",
  one: {
    object: objMediaProject,
    metadata: {
      apiName: "boundTimelines",
      displayName: "boundTimelines",
      pluralDisplayName: "boundTimelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEizoTimeline,
    metadata: {
      apiName: "bindingProject",
      displayName: "bindingProject",
      pluralDisplayName: "bindingProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBindsOngakuSession = defineLink({
  apiName: "bindsOngakuSession",
  one: {
    object: objMediaProject,
    metadata: {
      apiName: "boundSessions",
      displayName: "boundSessions",
      pluralDisplayName: "boundSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOngakuProject,
    metadata: {
      apiName: "bindingProject",
      displayName: "bindingProject",
      pluralDisplayName: "bindingProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesAsset = defineLink({
  apiName: "referencesAsset",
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

export const linkProducesRenderPlan = defineLink({
  apiName: "producesRenderPlan",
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

export const linkTracksPlayhead = defineLink({
  apiName: "tracksPlayhead",
  one: {
    object: objMediaProject,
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
      apiName: "trackedProject",
      displayName: "trackedProject",
      pluralDisplayName: "trackedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateMediaProject = defineCreateObjectAction({
  objectType: objMediaProject,
  apiName: "validate-media-project",
  displayName: "Validate Media Project",
  description: "Runs media/validate-project on a media project to check structural integrity and sync constraints.",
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
  description: "Invokes media/render-plan to produce a pure-data ffmpeg command vector for a given media project and output path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    commandVector: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAsset = defineCreateObjectAction({
  objectType: objAssetRegistryEntry,
  apiName: "register-asset",
  displayName: "Register Asset",
  description: "Registers a new asset in the :media/assets registry for resolution by media projects.",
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

export const actionComputePlayheadPosition = defineCreateObjectAction({
  objectType: objPlayheadPosition,
  apiName: "compute-playhead-position",
  displayName: "Compute Playhead Position",
  description: "Calls media/playhead to derive frame, SMPTE, seconds, and music tick at a given position.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    frameNumber: reqInt(),
    smpteTimecode: reqStr(),
    secondsOffset: reqDbl(),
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
  description: "Marks a render plan as approved for execution by the browser or fleet host.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    outputPath: reqStr(),
    commandVector: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
