import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runPlantAdvisorEvaluation {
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
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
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
    recommendation: {
      displayName: 'Recommendation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    telemetrySource: {
      displayName: 'TelemetrySource';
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
   * Executes the langgraph advise node to evaluate telemetry and produce a risk-scored recommendation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recommendation: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly telemetrySource?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the langgraph advise node to evaluate telemetry and produce a risk-scored recommendation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runPlantAdvisorEvaluation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runPlantAdvisorEvaluation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes the langgraph advise node to evaluate telemetry and produce a risk-scored recommendation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recommendation
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"string">} [telemetrySource]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runPlantAdvisorEvaluation extends ActionDefinition<runPlantAdvisorEvaluation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runPlantAdvisorEvaluation';
    description: 'Executes the langgraph advise node to evaluate telemetry and produce a risk-scored recommendation.';
    displayName: 'Run Plant Advisor Evaluation';
    modifiedEntities: {
      PlantAdvisor: {
        created: true;
        modified: false;
      };
    };
    parameters: runPlantAdvisorEvaluation.ParamsDefinition;
    rid: 'ri.action.run-plant-advisor-evaluation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-plant-advisor-evaluation';

    signatures: runPlantAdvisorEvaluation.Signatures;
  };
  apiName: 'runPlantAdvisorEvaluation';
  type: 'action';
  unsanitizedApiName: 'run-plant-advisor-evaluation';
  osdkMetadata: typeof $osdkMetadata;
}

export const runPlantAdvisorEvaluation: runPlantAdvisorEvaluation = {
  apiName: 'runPlantAdvisorEvaluation',
  type: 'action',
  unsanitizedApiName: 'run-plant-advisor-evaluation',
  osdkMetadata: $osdkMetadata,
};
