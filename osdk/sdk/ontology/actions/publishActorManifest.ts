import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishActorManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorVersion: {
      displayName: 'ActorVersion';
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
    manifestHash: {
      displayName: 'ManifestHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiredCapabilities: {
      displayName: 'RequiredCapabilities';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    triggerTopic: {
      displayName: 'TriggerTopic';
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
   * Compile and publish an actor manifest to the KOTOBA mesh control datoms via CID.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiredCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly triggerTopic: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compile and publish an actor manifest to the KOTOBA mesh control datoms via CID.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishActorManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishActorManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compile and publish an actor manifest to the KOTOBA mesh control datoms via CID.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} actorVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [manifestHash]
 * @param {ActionParam.PrimitiveType<"string">} [requiredCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} triggerTopic
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishActorManifest extends ActionDefinition<publishActorManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishActorManifest';
    description: 'Compile and publish an actor manifest to the KOTOBA mesh control datoms via CID.';
    displayName: 'Publish Actor Manifest';
    modifiedEntities: {
      ActorManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: publishActorManifest.ParamsDefinition;
    rid: 'ri.action.publish-actor-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-actor-manifest';

    signatures: publishActorManifest.Signatures;
  };
  apiName: 'publishActorManifest';
  type: 'action';
  unsanitizedApiName: 'publish-actor-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishActorManifest: publishActorManifest = {
  apiName: 'publishActorManifest',
  type: 'action',
  unsanitizedApiName: 'publish-actor-manifest',
  osdkMetadata: $osdkMetadata,
};
