import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateServiceStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalStation: {
      displayName: 'ArrivalStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureStation: {
      displayName: 'DepartureStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledArrival: {
      displayName: 'ScheduledArrival';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledDeparture: {
      displayName: 'ScheduledDeparture';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    serviceNumber: {
      displayName: 'ServiceNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the operational status of a scheduled service (onTime, delayed, cancelled).
   */
  export interface Params {
    readonly arrivalStation: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureStation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledArrival?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledDeparture?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly serviceNumber: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the operational status of a scheduled service (onTime, delayed, cancelled).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateServiceStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateServiceStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the operational status of a scheduled service (onTime, delayed, cancelled).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} arrivalStation
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departureStation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledArrival]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledDeparture]
 * @param {ActionParam.PrimitiveType<"string">} serviceNumber
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateServiceStatus extends ActionDefinition<updateServiceStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateServiceStatus';
    description: 'Updates the operational status of a scheduled service (onTime, delayed, cancelled).';
    displayName: 'Update Service Status';
    modifiedEntities: {
      ServiceSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateServiceStatus.ParamsDefinition;
    rid: 'ri.action.update-service-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-service-status';

    signatures: updateServiceStatus.Signatures;
  };
  apiName: 'updateServiceStatus';
  type: 'action';
  unsanitizedApiName: 'update-service-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateServiceStatus: updateServiceStatus = {
  apiName: 'updateServiceStatus',
  type: 'action',
  unsanitizedApiName: 'update-service-status',
  osdkMetadata: $osdkMetadata,
};
