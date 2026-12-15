import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logStockCount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    averageWeightGrams: {
      displayName: 'AverageWeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    count: {
      displayName: 'Count';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    mortalityRate: {
      displayName: 'MortalityRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    penId: {
      displayName: 'PenId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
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
   * Create or update a stock record with current fish count, weight, and mortality data for a pen.
   */
  export interface Params {
    readonly averageWeightGrams?: ActionParam.PrimitiveType<'double'> | null;

    readonly count: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly mortalityRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly penId: ActionParam.PrimitiveType<'string'>;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a stock record with current fish count, weight, and mortality data for a pen.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logStockCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logStockCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a stock record with current fish count, weight, and mortality data for a pen.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [averageWeightGrams]
 * @param {ActionParam.PrimitiveType<"integer">} count
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"double">} [mortalityRate]
 * @param {ActionParam.PrimitiveType<"string">} penId
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logStockCount extends ActionDefinition<logStockCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logStockCount';
    description: 'Create or update a stock record with current fish count, weight, and mortality data for a pen.';
    displayName: 'Log Stock Count';
    modifiedEntities: {
      StockRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logStockCount.ParamsDefinition;
    rid: 'ri.action.log-stock-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-stock-count';

    signatures: logStockCount.Signatures;
  };
  apiName: 'logStockCount';
  type: 'action';
  unsanitizedApiName: 'log-stock-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const logStockCount: logStockCount = {
  apiName: 'logStockCount',
  type: 'action',
  unsanitizedApiName: 'log-stock-count',
  osdkMetadata: $osdkMetadata,
};
