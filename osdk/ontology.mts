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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8189 under ADR-2608130100 and ADR-0093.",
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

export const objStationaryPlant = defineObject({
  apiName: "StationaryPlant",
  displayName: "Stationary Plant",
  pluralDisplayName: "Stationary Plants",
  description: "A registered stationary plant or machine installation under ISCO-08 8189 governance, tracked by the plant-monitoring robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plantName: str(),
    iscoCode: str(),
    pressureEnvelopeMin: dbl(),
    pressureEnvelopeMax: dbl(),
    maintenanceCeilingHours: int(),
    operatingHoursSinceMaintenance: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMonitoringCycle = defineObject({
  apiName: "MonitoringCycle",
  displayName: "Monitoring Cycle",
  pluralDisplayName: "Monitoring Cycles",
  description: "A single telemetry monitoring cycle that measures plant pressure and operating hours, feeding the langgraph StateGraph pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredPressure: dbl(),
    cycleIntervalSeconds: int(),
    cycleTimestamp: ts(),
    arithmeticValid: bool(),
    pressureWithinEnvelope: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "The output of the stationary-plant-governor langgraph node (intake → advise → govern → decide → commit/hold), gating what the plant-monitoring robot may execute.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorStage: str(),
    humanApprovalRequired: bool(),
    humanApproverId: str(),
    decisionTimestamp: ts(),
    pressureEnvelopeBreach: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantAdvisor = defineObject({
  apiName: "PlantAdvisor",
  displayName: "Plant Operations Advisor",
  pluralDisplayName: "Plant Operations Advisors",
  description: "The langgraph advise node (PlantOperationsAdvisor) that evaluates telemetry and produces recommendations before the governor stage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recommendation: str(),
    riskScore: dbl(),
    evaluationTimestamp: ts(),
    telemetrySource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceEvent = defineObject({
  apiName: "MaintenanceEvent",
  displayName: "Maintenance Event",
  pluralDisplayName: "Maintenance Events",
  description: "A recorded maintenance action on a stationary plant, resetting the operating-hours-since-maintenance counter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maintenanceType: str(),
    eventTimestamp: ts(),
    technicianId: str(),
    postMaintenancePressure: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record in the audit-ledger technology stack, capturing governance decisions and robot execution gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionHash: str(),
    ledgerTimestamp: ts(),
    immutable: bool(),
    robotExecutionGate: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlantHasMonitoringCycles = defineLink({
  apiName: "plantHasMonitoringCycles",
  one: {
    object: objStationaryPlant,
    metadata: {
      apiName: "monitoringCycles",
      displayName: "monitoringCycles",
      pluralDisplayName: "monitoringCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoringCycle,
    metadata: {
      apiName: "parentPlant",
      displayName: "parentPlant",
      pluralDisplayName: "parentPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonitoringCycleTriggersDecision = defineLink({
  apiName: "monitoringCycleTriggersDecision",
  one: {
    object: objMonitoringCycle,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "sourceCycle",
      displayName: "sourceCycle",
      pluralDisplayName: "sourceCycle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlantHasMaintenanceEvents = defineLink({
  apiName: "plantHasMaintenanceEvents",
  one: {
    object: objStationaryPlant,
    metadata: {
      apiName: "maintenanceEvents",
      displayName: "maintenanceEvents",
      pluralDisplayName: "maintenanceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceEvent,
    metadata: {
      apiName: "servicedPlant",
      displayName: "servicedPlant",
      pluralDisplayName: "servicedPlant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorEvaluatesCycle = defineLink({
  apiName: "advisorEvaluatesCycle",
  one: {
    object: objPlantAdvisor,
    metadata: {
      apiName: "evaluatedCycles",
      displayName: "evaluatedCycles",
      pluralDisplayName: "evaluatedCycles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonitoringCycle,
    metadata: {
      apiName: "evaluatingAdvisor",
      displayName: "evaluatingAdvisor",
      pluralDisplayName: "evaluatingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionRecordedInLedger = defineLink({
  apiName: "decisionRecordedInLedger",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceDecision",
      displayName: "sourceDecision",
      pluralDisplayName: "sourceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStationaryPlant = defineCreateObjectAction({
  objectType: objStationaryPlant,
  apiName: "register-stationary-plant",
  displayName: "Register Stationary Plant",
  description: "Registers a new stationary plant installation with its safety envelope and maintenance ceiling parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plantName: reqStr(),
    iscoCode: reqStr(),
    pressureEnvelopeMin: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMonitoringCycle = defineCreateObjectAction({
  objectType: objMonitoringCycle,
  apiName: "record-monitoring-cycle",
  displayName: "Record Monitoring Cycle",
  description: "Ingests a telemetry monitoring cycle with pressure and interval data, validating hard invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredPressure: reqDbl(),
    cycleIntervalSeconds: reqInt(),
    cycleTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApprovePressurizedSystemProximity = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-pressurized-system-proximity",
  displayName: "Approve Pressurized System Proximity",
  description: "Human-approval interrupt that gates robot execution when a pressurized system proximity condition is detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorStage: reqStr(),
    humanApprovalRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMaintenanceEvent = defineCreateObjectAction({
  objectType: objMaintenanceEvent,
  apiName: "log-maintenance-event",
  displayName: "Log Maintenance Event",
  description: "Records a maintenance action and resets the operating-hours-since-maintenance counter on the plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maintenanceType: reqStr(),
    eventTimestamp: reqTs(),
    technicianId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governance decision or robot execution gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionHash: reqStr(),
    ledgerTimestamp: reqTs(),
    immutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPlantAdvisorEvaluation = defineCreateObjectAction({
  objectType: objPlantAdvisor,
  apiName: "run-plant-advisor-evaluation",
  displayName: "Run Plant Advisor Evaluation",
  description: "Executes the langgraph advise node to evaluate telemetry and produce a risk-scored recommendation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recommendation: reqStr(),
    riskScore: reqDbl(),
    evaluationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
