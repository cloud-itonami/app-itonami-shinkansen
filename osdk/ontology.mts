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
  description: "Common governed interface for cloud-itonami/app-itonami-shinkansen under ADR-2608130100 and ADR-0093.",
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

export const objRollingStock = defineObject({
  apiName: "RollingStock",
  displayName: "Rolling Stock Vehicle",
  pluralDisplayName: "Rolling Stock Vehicles",
  description: "A Shinkansen train set or individual car assigned to the fleet.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleNumber: str(),
    seriesCode: str(),
    manufactureDate: ts(),
    totalMileageKm: dbl(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrackSegment = defineObject({
  apiName: "TrackSegment",
  displayName: "Track Segment",
  pluralDisplayName: "Track Segments",
  description: "A named segment of the Shinkansen rail network between two stations.",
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
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceSchedule = defineObject({
  apiName: "ServiceSchedule",
  displayName: "Service Schedule",
  pluralDisplayName: "Service Schedules",
  description: "A scheduled train service run connecting track segments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trainNumber: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceRecord = defineObject({
  apiName: "MaintenanceRecord",
  displayName: "Maintenance Record",
  pluralDisplayName: "Maintenance Records",
  description: "A logged maintenance event performed on a rolling stock vehicle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workOrderId: str(),
    maintenanceType: str(),
    performedAt: ts(),
    costYen: dbl(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStationFacility = defineObject({
  apiName: "StationFacility",
  displayName: "Station Facility",
  pluralDisplayName: "Station Facilitys",
  description: "A physical station on the Shinkansen network with operational attributes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationNameRomaji: str(),
    platformCount: int(),
    isTerminus: bool(),
    openedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorAssignment = defineObject({
  apiName: "OperatorAssignment",
  displayName: "Operator Assignment",
  pluralDisplayName: "Operator Assignments",
  description: "An assignment linking a driver or crew member to a specific service schedule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewId: str(),
    crewRole: str(),
    assignedAt: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedRollingStock = defineLink({
  apiName: "assignedRollingStock",
  one: {
    object: objServiceSchedule,
    metadata: {
      apiName: "assignedSchedules",
      displayName: "assignedSchedules",
      pluralDisplayName: "assignedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRollingStock,
    metadata: {
      apiName: "assignedRollingStocks",
      displayName: "assignedRollingStocks",
      pluralDisplayName: "assignedRollingStocks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTraversesSegment = defineLink({
  apiName: "traversesSegment",
  one: {
    object: objServiceSchedule,
    metadata: {
      apiName: "traversingSchedules",
      displayName: "traversingSchedules",
      pluralDisplayName: "traversingSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrackSegment,
    metadata: {
      apiName: "traversedSegments",
      displayName: "traversedSegments",
      pluralDisplayName: "traversedSegments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServicedByStation = defineLink({
  apiName: "servicedByStation",
  one: {
    object: objTrackSegment,
    metadata: {
      apiName: "servedSegments",
      displayName: "servedSegments",
      pluralDisplayName: "servedSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStationFacility,
    metadata: {
      apiName: "servicingStations",
      displayName: "servicingStations",
      pluralDisplayName: "servicingStations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceForVehicle = defineLink({
  apiName: "maintenanceForVehicle",
  one: {
    object: objMaintenanceRecord,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRollingStock,
    metadata: {
      apiName: "maintainedVehicle",
      displayName: "maintainedVehicle",
      pluralDisplayName: "maintainedVehicle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewAssignedTo = defineLink({
  apiName: "crewAssignedTo",
  one: {
    object: objOperatorAssignment,
    metadata: {
      apiName: "crewAssignments",
      displayName: "crewAssignments",
      pluralDisplayName: "crewAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSchedule,
    metadata: {
      apiName: "assignedSchedule",
      displayName: "assignedSchedule",
      pluralDisplayName: "assignedSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRollingStock = defineCreateObjectAction({
  objectType: objRollingStock,
  apiName: "register-rolling-stock",
  displayName: "Register Rolling Stock",
  description: "Register a new Shinkansen vehicle into the fleet management system.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleNumber: reqStr(),
    seriesCode: reqStr(),
    manufactureDate: reqTs(),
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
  description: "Change the operational status of a scheduled train service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trainNumber: reqStr(),
    departureTime: reqTs(),
    arrivalTime: reqTs(),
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
  description: "Record a maintenance activity performed on a rolling stock vehicle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderId: reqStr(),
    maintenanceType: reqStr(),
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
  description: "Assign a crew member to a specific service schedule.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewId: reqStr(),
    crewRole: reqStr(),
    assignedAt: reqTs(),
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
  description: "Mark a track segment as unavailable for service due to construction or incident.",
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
