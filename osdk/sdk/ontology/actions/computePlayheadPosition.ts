import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computePlayheadPosition {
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
    frameNumber: {
      displayName: 'FrameNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    musicTick: {
      displayName: 'MusicTick';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    secondsOffset: {
      displayName: 'SecondsOffset';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    smpteTimecode: {
      displayName: 'SmpteTimecode';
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
   * Calls media/playhead to derive frame, SMPTE, seconds, and music tick at a given position.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frameNumber: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly musicTick?: ActionParam.PrimitiveType<'integer'> | null;

    readonly secondsOffset: ActionParam.PrimitiveType<'double'>;

    readonly smpteTimecode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Calls media/playhead to derive frame, SMPTE, seconds, and music tick at a given position.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computePlayheadPosition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computePlayheadPosition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Calls media/playhead to derive frame, SMPTE, seconds, and music tick at a given position.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} frameNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [musicTick]
 * @param {ActionParam.PrimitiveType<"double">} secondsOffset
 * @param {ActionParam.PrimitiveType<"string">} smpteTimecode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computePlayheadPosition extends ActionDefinition<computePlayheadPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computePlayheadPosition';
    description: 'Calls media/playhead to derive frame, SMPTE, seconds, and music tick at a given position.';
    displayName: 'Compute Playhead Position';
    modifiedEntities: {
      PlayheadPosition: {
        created: true;
        modified: false;
      };
    };
    parameters: computePlayheadPosition.ParamsDefinition;
    rid: 'ri.action.compute-playhead-position';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-playhead-position';

    signatures: computePlayheadPosition.Signatures;
  };
  apiName: 'computePlayheadPosition';
  type: 'action';
  unsanitizedApiName: 'compute-playhead-position';
  osdkMetadata: typeof $osdkMetadata;
}

export const computePlayheadPosition: computePlayheadPosition = {
  apiName: 'computePlayheadPosition',
  type: 'action',
  unsanitizedApiName: 'compute-playhead-position',
  osdkMetadata: $osdkMetadata,
};
