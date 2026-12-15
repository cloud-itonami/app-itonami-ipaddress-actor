import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestIpNetworkBlock {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cidrNotation: {
      displayName: 'CidrNotation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    prefixLength: {
      displayName: 'PrefixLength';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    rirSource: {
      displayName: 'RirSource';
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
   * Ingest a new IP network block from APNIC or RIR source data into the KOTOBA mesh.
   */
  export interface Params {
    readonly cidrNotation: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly prefixLength: ActionParam.PrimitiveType<'integer'>;

    readonly rirSource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new IP network block from APNIC or RIR source data into the KOTOBA mesh.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestIpNetworkBlock.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestIpNetworkBlock.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new IP network block from APNIC or RIR source data into the KOTOBA mesh.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cidrNotation
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} prefixLength
 * @param {ActionParam.PrimitiveType<"string">} rirSource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestIpNetworkBlock extends ActionDefinition<ingestIpNetworkBlock.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestIpNetworkBlock';
    description: 'Ingest a new IP network block from APNIC or RIR source data into the KOTOBA mesh.';
    displayName: 'Ingest IP Network Block';
    modifiedEntities: {
      IpNetworkBlock: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestIpNetworkBlock.ParamsDefinition;
    rid: 'ri.action.ingest-ip-network-block';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-ip-network-block';

    signatures: ingestIpNetworkBlock.Signatures;
  };
  apiName: 'ingestIpNetworkBlock';
  type: 'action';
  unsanitizedApiName: 'ingest-ip-network-block';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestIpNetworkBlock: ingestIpNetworkBlock = {
  apiName: 'ingestIpNetworkBlock',
  type: 'action',
  unsanitizedApiName: 'ingest-ip-network-block',
  osdkMetadata: $osdkMetadata,
};
