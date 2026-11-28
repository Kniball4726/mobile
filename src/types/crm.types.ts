import { BranchType } from './auth.types';

export type CustomerIvaCondition =
  | 'CONSUMIDOR_FINAL'
  | 'MONOTRIBUTO'
  | 'RESPONSABLE_INSCRIPTO'
  | 'EXENTO';

export interface CustomerItem {
  _id: string;
  fullName: string;
  email: string;
  branch?: BranchType;
  dni?: string | null;
  taxId?: string | null;
  ivaCondition?: CustomerIvaCondition | string;
  creditAccountBalance?: number;
  creditLimit?: number;
  activeDiscount: {
    isAvailable: boolean;
    percentage: number;
    assignedAt: string;
    consumedAt: string | null;
    consumedInSaleNumber: string | null;
  };
  createdAt: string;
  updatedAt: string;
}
