import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMonitoringCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arithmeticValid: {
      displayName: 'ArithmeticValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cycleIntervalSeconds: {
      displayName: 'CycleIntervalSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cycleTimestamp: {
      displayName: 'CycleTimestamp';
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
    measuredPressure: {
      displayName: 'MeasuredPressure';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    pressureWithinEnvelope: {
      displayName: 'PressureWithinEnvelope';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Ingests a telemetry monitoring cycle with pressure and interval data, validating hard invariants.
   */
  export interface Params {
    readonly arithmeticValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cycleIntervalSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly cycleTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredPressure: ActionParam.PrimitiveType<'double'>;

    readonly pressureWithinEnvelope?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a telemetry monitoring cycle with pressure and interval data, validating hard invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMonitoringCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMonitoringCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a telemetry monitoring cycle with pressure and interval data, validating hard invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [arithmeticValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cycleIntervalSeconds
 * @param {ActionParam.PrimitiveType<"timestamp">} cycleTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measuredPressure
 * @param {ActionParam.PrimitiveType<"boolean">} [pressureWithinEnvelope]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMonitoringCycle extends ActionDefinition<recordMonitoringCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMonitoringCycle';
    description: 'Ingests a telemetry monitoring cycle with pressure and interval data, validating hard invariants.';
    displayName: 'Record Monitoring Cycle';
    modifiedEntities: {
      MonitoringCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMonitoringCycle.ParamsDefinition;
    rid: 'ri.action.record-monitoring-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-monitoring-cycle';

    signatures: recordMonitoringCycle.Signatures;
  };
  apiName: 'recordMonitoringCycle';
  type: 'action';
  unsanitizedApiName: 'record-monitoring-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMonitoringCycle: recordMonitoringCycle = {
  apiName: 'recordMonitoringCycle',
  type: 'action',
  unsanitizedApiName: 'record-monitoring-cycle',
  osdkMetadata: $osdkMetadata,
};
