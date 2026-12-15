import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeSupplyOrder {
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
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedDate: {
      displayName: 'ProposedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestedBy: {
      displayName: 'RequestedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplyCategory: {
      displayName: 'SupplyCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCostYen: {
      displayName: 'UnitCostYen';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Submit a procurement proposal for feed or veterinary supplies with quantity and cost details.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly proposedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly requestedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplyCategory: ActionParam.PrimitiveType<'string'>;

    readonly unitCostYen?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a procurement proposal for feed or veterinary supplies with quantity and cost details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a procurement proposal for feed or veterinary supplies with quantity and cost details.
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
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [proposedDate]
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [requestedBy]
 * @param {ActionParam.PrimitiveType<"string">} supplyCategory
 * @param {ActionParam.PrimitiveType<"integer">} [unitCostYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeSupplyOrder extends ActionDefinition<proposeSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeSupplyOrder';
    description: 'Submit a procurement proposal for feed or veterinary supplies with quantity and cost details.';
    displayName: 'Propose Supply Order';
    modifiedEntities: {
      SupplyOrderProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeSupplyOrder.ParamsDefinition;
    rid: 'ri.action.propose-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-supply-order';

    signatures: proposeSupplyOrder.Signatures;
  };
  apiName: 'proposeSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'propose-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeSupplyOrder: proposeSupplyOrder = {
  apiName: 'proposeSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'propose-supply-order',
  osdkMetadata: $osdkMetadata,
};
