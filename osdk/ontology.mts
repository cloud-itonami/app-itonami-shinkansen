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

export const objRollingStock = defineObject({
  apiName: "RollingStock",
  displayName: "Rolling Stock",
  pluralDisplayName: "Rolling Stocks",
  description: "A Shinkansen trainset (e.g., N700S series) registered in the national fleet registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trainsetNumber: str(),
    seriesCode: str(),
    manufactureDate: ts(),
    totalMileageKm: dbl(),
    operationalStatus: str(),
    lastInspectionDate: ts(),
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

export const objTrackSegment = defineObject({
  apiName: "TrackSegment",
  displayName: "Track Segment",
  pluralDisplayName: "Track Segments",
  description: "A named segment of Shinkansen track between two stations or junctions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentCode: str(),
    originStation: str(),
    destinationStation: str(),
    lengthKm: dbl(),
    maxSpeedKmh: int(),
    isElectrified: bool(),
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

export const objMaintenanceRecord = defineObject({
  apiName: "MaintenanceRecord",
  displayName: "Maintenance Record",
  pluralDisplayName: "Maintenance Records",
  description: "A logged maintenance event performed on a rolling stock unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    description: str(),
    performedAt: ts(),
    durationMinutes: int(),
    isCritical: bool(),
    costYen: dbl(),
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

export const objOperatorAssignment = defineObject({
  apiName: "OperatorAssignment",
  displayName: "Operator Assignment",
  pluralDisplayName: "Operator Assignments",
  description: "An assignment linking a crew member to a specific rolling stock or service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewMemberId: str(),
    roleCode: str(),
    assignedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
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

export const objServiceSchedule = defineObject({
  apiName: "ServiceSchedule",
  displayName: "Service Schedule",
  pluralDisplayName: "Service Schedules",
  description: "A scheduled Shinkansen service run on a given date and route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serviceNumber: str(),
    departureStation: str(),
    arrivalStation: str(),
    scheduledDeparture: ts(),
    scheduledArrival: ts(),
    status: str(),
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

export const objStationFacility = defineObject({
  apiName: "StationFacility",
  displayName: "Station Facility",
  pluralDisplayName: "Station Facilitys",
  description: "A physical station or facility along the Shinkansen network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationName: str(),
    stationCode: str(),
    platformCount: int(),
    isTerminus: bool(),
    elevationMeters: dbl(),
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

export const linkHasMaintenanceRecord = defineLink({
  apiName: "hasMaintenanceRecord",
  one: {
    object: objRollingStock,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "rollingStock",
      displayName: "rollingStock",
      pluralDisplayName: "rollingStock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHasOperatorAssignment = defineLink({
  apiName: "hasOperatorAssignment",
  one: {
    object: objRollingStock,
    metadata: {
      apiName: "operatorAssignments",
      displayName: "operatorAssignments",
      pluralDisplayName: "operatorAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorAssignment,
    metadata: {
      apiName: "rollingStock",
      displayName: "rollingStock",
      pluralDisplayName: "rollingStock",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTraversesTrackSegment = defineLink({
  apiName: "traversesTrackSegment",
  one: {
    object: objServiceSchedule,
    metadata: {
      apiName: "trackSegments",
      displayName: "trackSegments",
      pluralDisplayName: "trackSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrackSegment,
    metadata: {
      apiName: "serviceSchedules",
      displayName: "serviceSchedules",
      pluralDisplayName: "serviceSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDepartsFromStation = defineLink({
  apiName: "departsFromStation",
  one: {
    object: objServiceSchedule,
    metadata: {
      apiName: "stationFacilities",
      displayName: "stationFacilities",
      pluralDisplayName: "stationFacilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStationFacility,
    metadata: {
      apiName: "serviceSchedules",
      displayName: "serviceSchedules",
      pluralDisplayName: "serviceSchedules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignedToService = defineLink({
  apiName: "assignedToService",
  one: {
    object: objOperatorAssignment,
    metadata: {
      apiName: "serviceSchedules",
      displayName: "serviceSchedules",
      pluralDisplayName: "serviceSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSchedule,
    metadata: {
      apiName: "operatorAssignments",
      displayName: "operatorAssignments",
      pluralDisplayName: "operatorAssignments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shinkansenRollingStockOpsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shinkansenRollingStockOpsGovernedRecords",
      displayName: "shinkansenRollingStockOpsGovernedRecords",
      pluralDisplayName: "shinkansenRollingStockOpsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRollingStock,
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
  apiName: "shinkansenRollingStockOpsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shinkansenRollingStockOpsDomainItems",
      displayName: "shinkansenRollingStockOpsDomainItems",
      pluralDisplayName: "shinkansenRollingStockOpsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRollingStock,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterRollingStock = defineCreateObjectAction({
  objectType: objRollingStock,
  apiName: "register-rolling-stock",
  displayName: "Register Rolling Stock",
  description: "Registers a new Shinkansen trainset in the fleet registry with initial operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trainsetNumber: reqStr(),
    seriesCode: reqStr(),
    manufactureDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMaintenanceEvent = defineCreateObjectAction({
  objectType: objMaintenanceRecord,
  apiName: "log-maintenance-event",
  displayName: "Log Maintenance Event",
  description: "Records a maintenance event against a rolling stock unit, capturing duration, cost, and criticality.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    description: reqStr(),
    performedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewMember = defineCreateObjectAction({
  objectType: objOperatorAssignment,
  apiName: "assign-crew-member",
  displayName: "Assign Crew Member",
  description: "Assigns a crew member to a rolling stock unit or service with a defined role and expiration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewMemberId: reqStr(),
    roleCode: reqStr(),
    assignedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateServiceStatus = defineCreateObjectAction({
  objectType: objServiceSchedule,
  apiName: "update-service-status",
  displayName: "Update Service Status",
  description: "Updates the operational status of a scheduled service (onTime, delayed, cancelled).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serviceNumber: reqStr(),
    departureStation: reqStr(),
    arrivalStation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateTrackSegment = defineCreateObjectAction({
  objectType: objTrackSegment,
  apiName: "deactivate-track-segment",
  displayName: "Deactivate Track Segment",
  description: "Sets a track segment to inactive status, typically for planned maintenance or emergency closure.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    segmentCode: reqStr(),
    originStation: reqStr(),
    destinationStation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
