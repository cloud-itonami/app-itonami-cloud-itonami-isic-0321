import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagHealthConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedCount: {
      displayName: 'AffectedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    concernType: {
      displayName: 'ConcernType';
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
    escalated: {
      displayName: 'Escalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    penId: {
      displayName: 'PenId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportedAt: {
      displayName: 'ReportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severity: {
      displayName: 'Severity';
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
   * Report a disease, water-quality, or abnormal-behavior concern that automatically escalates to a human operator.
   */
  export interface Params {
    readonly affectedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly penId: ActionParam.PrimitiveType<'string'>;

    readonly reportedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Report a disease, water-quality, or abnormal-behavior concern that automatically escalates to a human operator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagHealthConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagHealthConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Report a disease, water-quality, or abnormal-behavior concern that automatically escalates to a human operator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [affectedCount]
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [escalated]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} penId
 * @param {ActionParam.PrimitiveType<"timestamp">} [reportedAt]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagHealthConcern extends ActionDefinition<flagHealthConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagHealthConcern';
    description: 'Report a disease, water-quality, or abnormal-behavior concern that automatically escalates to a human operator.';
    displayName: 'Flag Health Concern';
    modifiedEntities: {
      HealthConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagHealthConcern.ParamsDefinition;
    rid: 'ri.action.flag-health-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-health-concern';

    signatures: flagHealthConcern.Signatures;
  };
  apiName: 'flagHealthConcern';
  type: 'action';
  unsanitizedApiName: 'flag-health-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagHealthConcern: flagHealthConcern = {
  apiName: 'flagHealthConcern',
  type: 'action',
  unsanitizedApiName: 'flag-health-concern',
  osdkMetadata: $osdkMetadata,
};
