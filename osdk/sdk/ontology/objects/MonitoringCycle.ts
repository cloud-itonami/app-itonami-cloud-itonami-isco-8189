import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StationaryPlant } from './StationaryPlant.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { PlantAdvisor } from './PlantAdvisor.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MonitoringCycle {
  export type PropertyKeys =
    | 'arithmeticValid'
    | 'createdAt'
    | 'cycleIntervalSeconds'
    | 'cycleTimestamp'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'measuredPressure'
    | 'pressureWithinEnvelope'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatingAdvisor: $SingleLinkAccessor<PlantAdvisor>;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly parentPlant: $SingleLinkAccessor<StationaryPlant>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArithmeticValid'
     */
    readonly arithmeticValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleIntervalSeconds'
     */
    readonly cycleIntervalSeconds: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CycleTimestamp'
     */
    readonly cycleTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredPressure'
     */
    readonly measuredPressure: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureWithinEnvelope'
     */
    readonly pressureWithinEnvelope: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MonitoringCycle, MonitoringCycle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MonitoringCycle.Props = keyof MonitoringCycle.Props,
  > = $Osdk.Instance<MonitoringCycle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MonitoringCycle.Props = keyof MonitoringCycle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MonitoringCycle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MonitoringCycle';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MonitoringCycle.ObjectSet;
    props: MonitoringCycle.Props;
    linksType: MonitoringCycle.Links;
    strictProps: MonitoringCycle.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MonitoringCycle';
    description: 'A single telemetry monitoring cycle that measures plant pressure and operating hours, feeding the langgraph StateGraph pipeline.';
    displayName: 'Monitoring Cycle';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evaluatingAdvisor: $ObjectMetadata.Link<PlantAdvisor, false>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      parentPlant: $ObjectMetadata.Link<StationaryPlant, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArithmeticValid'
       */
      arithmeticValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleIntervalSeconds'
       */
      cycleIntervalSeconds: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CycleTimestamp'
       */
      cycleTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredPressure'
       */
      measuredPressure: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureWithinEnvelope'
       */
      pressureWithinEnvelope: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MonitoringCycle';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MonitoringCycle = {
  type: 'object',
  apiName: 'MonitoringCycle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MonitoringCycle',
  },
} satisfies MonitoringCycle & { internalDoNotUseMetadata: { rid: string } } as MonitoringCycle;
