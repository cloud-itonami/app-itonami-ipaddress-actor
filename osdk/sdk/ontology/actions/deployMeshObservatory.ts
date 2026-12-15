import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployMeshObservatory {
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
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeName: {
      displayName: 'NodeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    placementTier: {
      displayName: 'PlacementTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    spreadZone: {
      displayName: 'SpreadZone';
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
   * Deploy a new KOTOBA mesh observatory node with specified placement tier and zone spread.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeName: ActionParam.PrimitiveType<'string'>;

    readonly placementTier: ActionParam.PrimitiveType<'string'>;

    readonly spreadZone: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploy a new KOTOBA mesh observatory node with specified placement tier and zone spread.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployMeshObservatory.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployMeshObservatory.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploy a new KOTOBA mesh observatory node with specified placement tier and zone spread.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeName
 * @param {ActionParam.PrimitiveType<"string">} placementTier
 * @param {ActionParam.PrimitiveType<"string">} spreadZone
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployMeshObservatory extends ActionDefinition<deployMeshObservatory.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployMeshObservatory';
    description: 'Deploy a new KOTOBA mesh observatory node with specified placement tier and zone spread.';
    displayName: 'Deploy Mesh Observatory';
    modifiedEntities: {
      MeshObservatoryNode: {
        created: true;
        modified: false;
      };
    };
    parameters: deployMeshObservatory.ParamsDefinition;
    rid: 'ri.action.deploy-mesh-observatory';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-mesh-observatory';

    signatures: deployMeshObservatory.Signatures;
  };
  apiName: 'deployMeshObservatory';
  type: 'action';
  unsanitizedApiName: 'deploy-mesh-observatory';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployMeshObservatory: deployMeshObservatory = {
  apiName: 'deployMeshObservatory',
  type: 'action',
  unsanitizedApiName: 'deploy-mesh-observatory',
  osdkMetadata: $osdkMetadata,
};
