import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRollingStock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manufactureDate: {
      displayName: 'ManufactureDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    seriesCode: {
      displayName: 'SeriesCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalMileageKm: {
      displayName: 'TotalMileageKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    vehicleNumber: {
      displayName: 'VehicleNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new Shinkansen vehicle into the fleet management system.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manufactureDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly seriesCode: ActionParam.PrimitiveType<'string'>;

    readonly totalMileageKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleNumber: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new Shinkansen vehicle into the fleet management system.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRollingStock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRollingStock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new Shinkansen vehicle into the fleet management system.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} manufactureDate
 * @param {ActionParam.PrimitiveType<"string">} seriesCode
 * @param {ActionParam.PrimitiveType<"double">} [totalMileageKm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleNumber
 */
export interface registerRollingStock extends ActionDefinition<registerRollingStock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRollingStock';
    description: 'Register a new Shinkansen vehicle into the fleet management system.';
    displayName: 'Register Rolling Stock';
    modifiedEntities: {
      RollingStock: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRollingStock.ParamsDefinition;
    rid: 'ri.action.register-rolling-stock';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-rolling-stock';

    signatures: registerRollingStock.Signatures;
  };
  apiName: 'registerRollingStock';
  type: 'action';
  unsanitizedApiName: 'register-rolling-stock';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRollingStock: registerRollingStock = {
  apiName: 'registerRollingStock',
  type: 'action',
  unsanitizedApiName: 'register-rolling-stock',
  osdkMetadata: $osdkMetadata,
};
