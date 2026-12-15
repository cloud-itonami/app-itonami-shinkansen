import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateTrackSegment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationStation: {
      displayName: 'DestinationStation';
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
    lengthKm: {
      displayName: 'LengthKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    maxSpeedKmh: {
      displayName: 'MaxSpeedKmh';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    originStation: {
      displayName: 'OriginStation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    segmentCode: {
      displayName: 'SegmentCode';
      multiplicity: false;
      nullable: false;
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
   * Mark a track segment as unavailable for service due to construction or incident.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationStation: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lengthKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly maxSpeedKmh?: ActionParam.PrimitiveType<'integer'> | null;

    readonly originStation: ActionParam.PrimitiveType<'string'>;

    readonly segmentCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a track segment as unavailable for service due to construction or incident.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateTrackSegment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateTrackSegment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a track segment as unavailable for service due to construction or incident.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationStation
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [lengthKm]
 * @param {ActionParam.PrimitiveType<"integer">} [maxSpeedKmh]
 * @param {ActionParam.PrimitiveType<"string">} originStation
 * @param {ActionParam.PrimitiveType<"string">} segmentCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateTrackSegment extends ActionDefinition<deactivateTrackSegment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateTrackSegment';
    description: 'Mark a track segment as unavailable for service due to construction or incident.';
    displayName: 'Deactivate Track Segment';
    modifiedEntities: {
      TrackSegment: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateTrackSegment.ParamsDefinition;
    rid: 'ri.action.deactivate-track-segment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-track-segment';

    signatures: deactivateTrackSegment.Signatures;
  };
  apiName: 'deactivateTrackSegment';
  type: 'action';
  unsanitizedApiName: 'deactivate-track-segment';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateTrackSegment: deactivateTrackSegment = {
  apiName: 'deactivateTrackSegment',
  type: 'action',
  unsanitizedApiName: 'deactivate-track-segment',
  osdkMetadata: $osdkMetadata,
};
