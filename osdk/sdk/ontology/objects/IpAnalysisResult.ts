import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IpNetworkBlock } from './IpNetworkBlock.js';
import type { ActorManifest } from './ActorManifest.js';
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

export namespace IpAnalysisResult {
  export type PropertyKeys =
    | 'allocatedCount'
    | 'analysisTimestamp'
    | 'analyzedBlockCidr'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'totalAddresses'
    | 'updatedAt'
    | 'utilizationRatio'
    | 'validationDigest';

  export interface Links {
    readonly analyzedNetworkBlock: $SingleLinkAccessor<IpNetworkBlock>;
    readonly referencedManifests: ActorManifest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocatedCount'
     */
    readonly allocatedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnalysisTimestamp'
     */
    readonly analysisTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AnalyzedBlockCidr'
     */
    readonly analyzedBlockCidr: $PropType['string'] | undefined;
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
     *   display name: 'TotalAddresses'
     */
    readonly totalAddresses: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UtilizationRatio'
     */
    readonly utilizationRatio: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IpAnalysisResult, IpAnalysisResult.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IpAnalysisResult.Props = keyof IpAnalysisResult.Props,
  > = $Osdk.Instance<IpAnalysisResult, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IpAnalysisResult.Props = keyof IpAnalysisResult.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IpAnalysisResult extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IpAnalysisResult';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IpAnalysisResult.ObjectSet;
    props: IpAnalysisResult.Props;
    linksType: IpAnalysisResult.Links;
    strictProps: IpAnalysisResult.StrictProps;
    requiredProps: 'entityId';
    apiName: 'IpAnalysisResult';
    description: 'The output of an IP address analysis run, containing computed metrics and classifications for a network block.';
    displayName: 'IP Analysis Result';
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
      analyzedNetworkBlock: $ObjectMetadata.Link<IpNetworkBlock, false>;
      referencedManifests: $ObjectMetadata.Link<ActorManifest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocatedCount'
       */
      allocatedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnalysisTimestamp'
       */
      analysisTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnalyzedBlockCidr'
       */
      analyzedBlockCidr: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'TotalAddresses'
       */
      totalAddresses: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UtilizationRatio'
       */
      utilizationRatio: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IpAnalysisResult';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IpAnalysisResult = {
  type: 'object',
  apiName: 'IpAnalysisResult',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IpAnalysisResult',
  },
} satisfies IpAnalysisResult & { internalDoNotUseMetadata: { rid: string } } as IpAnalysisResult;
