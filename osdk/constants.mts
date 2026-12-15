export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8189" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-818-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.stationaryplantoperationsisco8189" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8189" as const;
export const ONTOLOGY_DISPLAY_NAME = "Stationary Plant Operations Governance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8189 stationary plant and machine operators, modeling the langgraph governance pipeline (intake → advise → govern → decide → commit/hold) with hard safety invariants on pressure e" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/stationary-plant-operations-isco-8189-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StationaryPlant": "entityId",
  "MonitoringCycle": "entityId",
  "GovernanceDecision": "entityId",
  "PlantAdvisor": "entityId",
  "MaintenanceEvent": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-stationary-plant": {
    "objectType": "StationaryPlant",
    "primaryKey": "entityId"
  },
  "record-monitoring-cycle": {
    "objectType": "MonitoringCycle",
    "primaryKey": "entityId"
  },
  "approve-pressurized-system-proximity": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "log-maintenance-event": {
    "objectType": "MaintenanceEvent",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "run-plant-advisor-evaluation": {
    "objectType": "PlantAdvisor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
