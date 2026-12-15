import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EizoTimeline } from './EizoTimeline.js';
import type { OngakuProject } from './OngakuProject.js';
import type { AssetRegistryEntry } from './AssetRegistryEntry.js';
import type { RenderPlan } from './RenderPlan.js';
import type { PlayheadPosition } from './PlayheadPosition.js';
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

export namespace MediaProject {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'outputFps'
    | 'outputHeight'
    | 'outputWidth'
    | 'projectName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly boundSessions: OngakuProject.ObjectSet;
    readonly boundTimelines: EizoTimeline.ObjectSet;
    readonly playheadPositions: PlayheadPosition.ObjectSet;
    readonly referencedAssets: AssetRegistryEntry.ObjectSet;
    readonly renderPlans: RenderPlan.ObjectSet;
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
     *   display name: 'OutputFps'
     */
    readonly outputFps: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputHeight'
     */
    readonly outputHeight: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputWidth'
     */
    readonly outputWidth: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectName'
     */
    readonly projectName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MediaProject, MediaProject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MediaProject.Props = keyof MediaProject.Props,
  > = $Osdk.Instance<MediaProject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MediaProject.Props = keyof MediaProject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MediaProject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MediaProject';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MediaProject.ObjectSet;
    props: MediaProject.Props;
    linksType: MediaProject.Links;
    strictProps: MediaProject.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MediaProject';
    description: 'A kami.media-project/v1 document that binds a canonical kami-eizo-timeline video EDL to a kami-ongaku-project DAW session without copying either model.';
    displayName: 'Media Project';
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
      boundSessions: $ObjectMetadata.Link<OngakuProject, true>;
      boundTimelines: $ObjectMetadata.Link<EizoTimeline, true>;
      playheadPositions: $ObjectMetadata.Link<PlayheadPosition, true>;
      referencedAssets: $ObjectMetadata.Link<AssetRegistryEntry, true>;
      renderPlans: $ObjectMetadata.Link<RenderPlan, true>;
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
       *   display name: 'OutputFps'
       */
      outputFps: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputHeight'
       */
      outputHeight: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputWidth'
       */
      outputWidth: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectName'
       */
      projectName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.MediaProject';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MediaProject = {
  type: 'object',
  apiName: 'MediaProject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MediaProject',
  },
} satisfies MediaProject & { internalDoNotUseMetadata: { rid: string } } as MediaProject;
