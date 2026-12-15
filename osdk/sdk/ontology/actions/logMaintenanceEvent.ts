import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logMaintenanceEvent {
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
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    maintenanceType: {
      displayName: 'MaintenanceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postMaintenancePressure: {
      displayName: 'PostMaintenancePressure';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    technicianId: {
      displayName: 'TechnicianId';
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
   * Records a maintenance action and resets the operating-hours-since-maintenance counter on the plant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maintenanceType: ActionParam.PrimitiveType<'string'>;

    readonly postMaintenancePressure?: ActionParam.PrimitiveType<'double'> | null;

    readonly technicianId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a maintenance action and resets the operating-hours-since-maintenance counter on the plant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logMaintenanceEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logMaintenanceEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a maintenance action and resets the operating-hours-since-maintenance counter on the plant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} maintenanceType
 * @param {ActionParam.PrimitiveType<"double">} [postMaintenancePressure]
 * @param {ActionParam.PrimitiveType<"string">} technicianId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logMaintenanceEvent extends ActionDefinition<logMaintenanceEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logMaintenanceEvent';
    description: 'Records a maintenance action and resets the operating-hours-since-maintenance counter on the plant.';
    displayName: 'Log Maintenance Event';
    modifiedEntities: {
      MaintenanceEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: logMaintenanceEvent.ParamsDefinition;
    rid: 'ri.action.log-maintenance-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-maintenance-event';

    signatures: logMaintenanceEvent.Signatures;
  };
  apiName: 'logMaintenanceEvent';
  type: 'action';
  unsanitizedApiName: 'log-maintenance-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logMaintenanceEvent: logMaintenanceEvent = {
  apiName: 'logMaintenanceEvent',
  type: 'action',
  unsanitizedApiName: 'log-maintenance-event',
  osdkMetadata: $osdkMetadata,
};
