import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace analyzeIpBlockCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedCount: {
      displayName: 'AllocatedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    analysisTimestamp: {
      displayName: 'AnalysisTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    analyzedBlockCidr: {
      displayName: 'AnalyzedBlockCidr';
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
    totalAddresses: {
      displayName: 'TotalAddresses';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    utilizationRatio: {
      displayName: 'UtilizationRatio';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run analysis on an IP network block to compute utilization metrics and allocation statistics.
   */
  export interface Params {
    readonly allocatedCount: ActionParam.PrimitiveType<'integer'>;

    readonly analysisTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly analyzedBlockCidr: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly totalAddresses: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utilizationRatio?: ActionParam.PrimitiveType<'double'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run analysis on an IP network block to compute utilization metrics and allocation statistics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: analyzeIpBlockCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<analyzeIpBlockCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run analysis on an IP network block to compute utilization metrics and allocation statistics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} allocatedCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [analysisTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} analyzedBlockCidr
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} totalAddresses
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} [utilizationRatio]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface analyzeIpBlockCoverage extends ActionDefinition<analyzeIpBlockCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'analyzeIpBlockCoverage';
    description: 'Run analysis on an IP network block to compute utilization metrics and allocation statistics.';
    displayName: 'Analyze IP Block Coverage';
    modifiedEntities: {
      IpAnalysisResult: {
        created: true;
        modified: false;
      };
    };
    parameters: analyzeIpBlockCoverage.ParamsDefinition;
    rid: 'ri.action.analyze-ip-block-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'analyze-ip-block-coverage';

    signatures: analyzeIpBlockCoverage.Signatures;
  };
  apiName: 'analyzeIpBlockCoverage';
  type: 'action';
  unsanitizedApiName: 'analyze-ip-block-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const analyzeIpBlockCoverage: analyzeIpBlockCoverage = {
  apiName: 'analyzeIpBlockCoverage',
  type: 'action',
  unsanitizedApiName: 'analyze-ip-block-coverage',
  osdkMetadata: $osdkMetadata,
};
