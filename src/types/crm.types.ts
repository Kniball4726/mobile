import { BranchType } from './auth.types';

export interface CustomerItem {
  _id: string;
  fullName: string;
  email: string;
  branch?: BranchType;
  dni?: string;
  taxId?: string;
  ivaCondition?: string;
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
