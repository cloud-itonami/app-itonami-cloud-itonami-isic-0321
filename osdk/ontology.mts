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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0321 under ADR-2608130100 and ADR-0093.",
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

export const objStockRecord = defineObject({
  apiName: "StockRecord",
  displayName: "Stock Record",
  pluralDisplayName: "Stock Records",
  description: "A logged stock entry for a marine pen or tank, tracking fish count, growth metrics, and mortality events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    penId: str(),
    speciesCode: str(),
    count: int(),
    averageWeightGrams: dbl(),
    mortalityRate: dbl(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFacilityPen = defineObject({
  apiName: "FacilityPen",
  displayName: "Facility Pen",
  pluralDisplayName: "Facility Pens",
  description: "A physical pen or tank within the marine aquaculture facility used for holding fish stock.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    penLabel: str(),
    capacity: int(),
    waterVolumeCubicMeters: dbl(),
    isActive: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceProposal = defineObject({
  apiName: "MaintenanceProposal",
  displayName: "Maintenance Proposal",
  pluralDisplayName: "Maintenance Proposals",
  description: "A proposed equipment or pen maintenance task requiring human review and approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetPenId: str(),
    maintenanceType: str(),
    urgency: str(),
    estimatedCostYen: int(),
    proposedDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHealthConcern = defineObject({
  apiName: "HealthConcern",
  displayName: "Health Concern",
  pluralDisplayName: "Health Concerns",
  description: "A flagged health or water-quality issue that always escalates to a human operator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    penId: str(),
    concernType: str(),
    severity: str(),
    affectedCount: int(),
    reportedAt: ts(),
    escalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrderProposal = defineObject({
  apiName: "SupplyOrderProposal",
  displayName: "Supply Order Proposal",
  pluralDisplayName: "Supply Order Proposals",
  description: "A proposed procurement order for feed or veterinary supplies requiring human approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCategory: str(),
    itemDescription: str(),
    quantity: int(),
    unitCostYen: int(),
    requestedBy: str(),
    proposedDate: ts(),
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
  description: "An immutable audit record capturing every governance-checked operation in the system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationId: str(),
    actorId: str(),
    effect: str(),
    governorResult: str(),
    blockReason: str(),
    timestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStockRecordInPen = defineLink({
  apiName: "stockRecordInPen",
  one: {
    object: objStockRecord,
    metadata: {
      apiName: "pen",
      displayName: "pen",
      pluralDisplayName: "pen",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityPen,
    metadata: {
      apiName: "stockRecords",
      displayName: "stockRecords",
      pluralDisplayName: "stockRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceProposalForPen = defineLink({
  apiName: "maintenanceProposalForPen",
  one: {
    object: objMaintenanceProposal,
    metadata: {
      apiName: "targetPen",
      displayName: "targetPen",
      pluralDisplayName: "targetPen",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityPen,
    metadata: {
      apiName: "maintenanceProposals",
      displayName: "maintenanceProposals",
      pluralDisplayName: "maintenanceProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHealthConcernInPen = defineLink({
  apiName: "healthConcernInPen",
  one: {
    object: objHealthConcern,
    metadata: {
      apiName: "pen",
      displayName: "pen",
      pluralDisplayName: "pen",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityPen,
    metadata: {
      apiName: "healthConcerns",
      displayName: "healthConcerns",
      pluralDisplayName: "healthConcerns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderForPen = defineLink({
  apiName: "supplyOrderForPen",
  one: {
    object: objSupplyOrderProposal,
    metadata: {
      apiName: "targetPen",
      displayName: "targetPen",
      pluralDisplayName: "targetPen",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFacilityPen,
    metadata: {
      apiName: "supplyOrderProposals",
      displayName: "supplyOrderProposals",
      pluralDisplayName: "supplyOrderProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerForProposal = defineLink({
  apiName: "auditLedgerForProposal",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "proposal",
      displayName: "proposal",
      pluralDisplayName: "proposal",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceProposal,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogStockCount = defineCreateObjectAction({
  objectType: objStockRecord,
  apiName: "log-stock-count",
  displayName: "Log Stock Count",
  description: "Create or update a stock record with current fish count, weight, and mortality data for a pen.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    penId: reqStr(),
    speciesCode: reqStr(),
    count: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceProposal,
  apiName: "propose-maintenance",
  displayName: "Propose Maintenance",
  description: "Submit a new maintenance proposal for a facility pen or equipment with urgency and cost estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetPenId: reqStr(),
    maintenanceType: reqStr(),
    urgency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagHealthConcern = defineCreateObjectAction({
  objectType: objHealthConcern,
  apiName: "flag-health-concern",
  displayName: "Flag Health Concern",
  description: "Report a disease, water-quality, or abnormal-behavior concern that automatically escalates to a human operator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    penId: reqStr(),
    concernType: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrderProposal,
  apiName: "propose-supply-order",
  displayName: "Propose Supply Order",
  description: "Submit a procurement proposal for feed or veterinary supplies with quantity and cost details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCategory: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable audit ledger entry capturing the governor decision and effect for any operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationId: reqStr(),
    actorId: reqStr(),
    effect: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
