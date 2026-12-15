import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MonitoringCycle } from './MonitoringCycle.js';
import type { MaintenanceEvent } from './MaintenanceEvent.js';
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

export namespace StationaryPlant {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'iscoCode'
    | 'maintenanceCeilingHours'
    | 'operatingHoursSinceMaintenance'
    | 'plantName'
    | 'pressureEnvelopeMax'
    | 'pressureEnvelopeMin'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly maintenanceEvents: MaintenanceEvent.ObjectSet;
    readonly monitoringCycles: MonitoringCycle.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceCeilingHours'
     */
    readonly maintenanceCeilingHours: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatingHoursSinceMaintenance'
     */
    readonly operatingHoursSinceMaintenance: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantName'
     */
    readonly plantName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureEnvelopeMax'
     */
    readonly pressureEnvelopeMax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressureEnvelopeMin'
     */
    readonly pressureEnvelopeMin: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StationaryPlant, StationaryPlant.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StationaryPlant.Props = keyof StationaryPlant.Props,
  > = $Osdk.Instance<StationaryPlant, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StationaryPlant.Props = keyof StationaryPlant.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StationaryPlant extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StationaryPlant';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StationaryPlant.ObjectSet;
    props: StationaryPlant.Props;
    linksType: StationaryPlant.Links;
    strictProps: StationaryPlant.StrictProps;
    requiredProps: 'entityId';
    apiName: 'StationaryPlant';
    description: 'A registered stationary plant or machine installation under ISCO-08 8189 governance, tracked by the plant-monitoring robot.';
    displayName: 'Stationary Plant';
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
      maintenanceEvents: $ObjectMetadata.Link<MaintenanceEvent, true>;
      monitoringCycles: $ObjectMetadata.Link<MonitoringCycle, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceCeilingHours'
       */
      maintenanceCeilingHours: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatingHoursSinceMaintenance'
       */
      operatingHoursSinceMaintenance: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantName'
       */
      plantName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureEnvelopeMax'
       */
      pressureEnvelopeMax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressureEnvelopeMin'
       */
      pressureEnvelopeMin: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.StationaryPlant';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const StationaryPlant = {
  type: 'object',
  apiName: 'StationaryPlant',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StationaryPlant',
  },
} satisfies StationaryPlant & { internalDoNotUseMetadata: { rid: string } } as StationaryPlant;
