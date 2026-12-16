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
    analysisTimestamp: {
      displayName: 'AnalysisTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    anomalyCount: {
      displayName: 'AnomalyCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    fragmentationScore: {
      displayName: 'FragmentationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasAnomalies: {
      displayName: 'HasAnomalies';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Run coverage analysis on an IP network block, producing fragmentation and anomaly metrics.
   */
  export interface Params {
    readonly analysisTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly anomalyCount: ActionParam.PrimitiveType<'integer'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fragmentationScore: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasAnomalies?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run coverage analysis on an IP network block, producing fragmentation and anomaly metrics.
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
 * Run coverage analysis on an IP network block, producing fragmentation and anomaly metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} analysisTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} anomalyCount
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fragmentationScore
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasAnomalies]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface analyzeIpBlockCoverage extends ActionDefinition<analyzeIpBlockCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'analyzeIpBlockCoverage';
    description: 'Run coverage analysis on an IP network block, producing fragmentation and anomaly metrics.';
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
