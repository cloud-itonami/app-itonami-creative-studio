export const REPO_FULL_NAME = "cloud-itonami/app-itonami-creative-studio" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-creative-studio-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kamicreativestudio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCreativeStudio" as const;
export const ONTOLOGY_DISPLAY_NAME = "KAMI Creative Studio Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the KAMI Creative Studio integrated video-and-music composer, binding kami-eizo-timeline video EDLs to kami-ongaku-project DAW sessions through canonical media-project documents." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kami-creative-studio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MediaProject": "entityId",
  "EizoTimeline": "entityId",
  "OngakuProject": "entityId",
  "AssetRegistryEntry": "entityId",
  "RenderPlan": "entityId",
  "PlayheadPosition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-media-project": {
    "objectType": "MediaProject",
    "primaryKey": "entityId"
  },
  "generate-render-plan": {
    "objectType": "RenderPlan",
    "primaryKey": "entityId"
  },
  "register-asset": {
    "objectType": "AssetRegistryEntry",
    "primaryKey": "entityId"
  },
  "compute-playhead-position": {
    "objectType": "PlayheadPosition",
    "primaryKey": "entityId"
  },
  "approve-render-plan": {
    "objectType": "RenderPlan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
