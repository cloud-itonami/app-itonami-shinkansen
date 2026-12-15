export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shinkansen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shinkansen-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shinkansenrollingstockops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShinkansen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shinkansen Rolling Stock Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Shinkansen high-speed rail rolling stock, track segments, and operational scheduling within the Itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shinkansen-rolling-stock-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RollingStock": "entityId",
  "TrackSegment": "entityId",
  "ServiceSchedule": "entityId",
  "MaintenanceRecord": "entityId",
  "StationFacility": "entityId",
  "OperatorAssignment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-rolling-stock": {
    "objectType": "RollingStock",
    "primaryKey": "entityId"
  },
  "update-service-status": {
    "objectType": "ServiceSchedule",
    "primaryKey": "entityId"
  },
  "log-maintenance-event": {
    "objectType": "MaintenanceRecord",
    "primaryKey": "entityId"
  },
  "assign-crew-member": {
    "objectType": "OperatorAssignment",
    "primaryKey": "entityId"
  },
  "deactivate-track-segment": {
    "objectType": "TrackSegment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
