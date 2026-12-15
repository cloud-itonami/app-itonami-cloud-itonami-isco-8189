import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approvePressurizedSystemProximity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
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
    governorStage: {
      displayName: 'GovernorStage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanApprovalRequired: {
      displayName: 'HumanApprovalRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    humanApproverId: {
      displayName: 'HumanApproverId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pressureEnvelopeBreach: {
      displayName: 'PressureEnvelopeBreach';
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
   * Human-approval interrupt that gates robot execution when a pressurized system proximity condition is detected.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorStage: ActionParam.PrimitiveType<'string'>;

    readonly humanApprovalRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly humanApproverId?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressureEnvelopeBreach?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human-approval interrupt that gates robot execution when a pressurized system proximity condition is detected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approvePressurizedSystemProximity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approvePressurizedSystemProximity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human-approval interrupt that gates robot execution when a pressurized system proximity condition is detected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorStage
 * @param {ActionParam.PrimitiveType<"boolean">} humanApprovalRequired
 * @param {ActionParam.PrimitiveType<"string">} [humanApproverId]
 * @param {ActionParam.PrimitiveType<"boolean">} [pressureEnvelopeBreach]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approvePressurizedSystemProximity extends ActionDefinition<approvePressurizedSystemProximity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approvePressurizedSystemProximity';
    description: 'Human-approval interrupt that gates robot execution when a pressurized system proximity condition is detected.';
    displayName: 'Approve Pressurized System Proximity';
    modifiedEntities: {
      GovernanceDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: approvePressurizedSystemProximity.ParamsDefinition;
    rid: 'ri.action.approve-pressurized-system-proximity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-pressurized-system-proximity';

    signatures: approvePressurizedSystemProximity.Signatures;
  };
  apiName: 'approvePressurizedSystemProximity';
  type: 'action';
  unsanitizedApiName: 'approve-pressurized-system-proximity';
  osdkMetadata: typeof $osdkMetadata;
}

export const approvePressurizedSystemProximity: approvePressurizedSystemProximity = {
  apiName: 'approvePressurizedSystemProximity',
  type: 'action',
  unsanitizedApiName: 'approve-pressurized-system-proximity',
  osdkMetadata: $osdkMetadata,
};
