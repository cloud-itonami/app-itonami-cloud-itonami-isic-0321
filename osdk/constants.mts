export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-032-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marineaquacultureoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marine Aquaculture Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0321 marine aquaculture facility coordination covering stock records, maintenance, health concerns, and supply ordering with propose-only governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marine-aquaculture-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StockRecord": "entityId",
  "FacilityPen": "entityId",
  "MaintenanceProposal": "entityId",
  "HealthConcern": "entityId",
  "SupplyOrderProposal": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-stock-count": {
    "objectType": "StockRecord",
    "primaryKey": "entityId"
  },
  "propose-maintenance": {
    "objectType": "MaintenanceProposal",
    "primaryKey": "entityId"
  },
  "flag-health-concern": {
    "objectType": "HealthConcern",
    "primaryKey": "entityId"
  },
  "propose-supply-order": {
    "objectType": "SupplyOrderProposal",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
