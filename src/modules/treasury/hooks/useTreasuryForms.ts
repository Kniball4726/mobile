import React, { useState } from 'react';
import {
  BranchType,
  CashOperationRecord,
  TesoreriaTab,
} from '../../../types/domain.types';

interface UseTreasuryFormsOptions {
  effectiveBranch: BranchType;
  onOpenRegister: (
    boxType: 'Ventas Sucursal' | 'Caja Consolidada',
    observations: string,
  ) => void;
  onRegisterOperation: (
    op: Omit<CashOperationRecord, 'id' | 'createdAt'>,
  ) => void;
  onChangeTab: (tab: TesoreriaTab) => void;
  onFeedback: (msg: string | null) => void;
}

export function useTreasuryForms({
  effectiveBranch,
  onOpenRegister,
  onRegisterOperation,
  onChangeTab,
  onFeedback,
}: UseTreasuryFormsOptions) {
  const [boxType, setBoxType] = useState<'Ventas Sucursal' | 'Caja Consolidada'>(
    'Ventas Sucursal',
  );
  const [openObservations, setOpenObservations] = useState('');

  const [opType, setOpType] = useState<
    | 'INGRESO_EXTRAORDINARIO'
    | 'EGRESO_EXTRAORDINARIO'
    | 'TRANSFERENCIA_CAJAS'
  >('INGRESO_EXTRAORDINARIO');
  const [opAmount, setOpAmount] = useState('');
  const [opDetail, setOpDetail] = useState('');

  const [expenseAmount, setExpenseAmount] = useState('0.00');
  const [expenseCategory, setExpenseCategory] = useState(
    'Gastos Varios Sucursal',
  );
  const [expenseDetail, setExpenseDetail] = useState('');

  const handleSaveOpenCaja = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenRegister(boxType, openObservations);
    setOpenObservations('');
    onFeedback(
      `Caja "${boxType}" abierta correctamente para la sucursal ${effectiveBranch}.`,
    );
    onChangeTab('CAJAS');
  };

  const handleSaveOperation = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(opAmount) || 0;
    if (amountNum <= 0) return;
    onRegisterOperation({
      type: opType,
      amount: amountNum,
      detail: opDetail || 'Operación de Tesorería',
      branch: effectiveBranch,
    });
    setOpAmount('');
    setOpDetail('');
    onFeedback('Operación de caja registrada exitosamente.');
  };

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(expenseAmount) || 0;
    if (amountNum <= 0 || !expenseDetail.trim()) return;
    onRegisterOperation({
      type: 'GASTO',
      amount: amountNum,
      category: expenseCategory,
      detail: expenseDetail.trim(),
      branch: effectiveBranch,
    });
    setExpenseAmount('0.00');
    setExpenseDetail('');
    onFeedback(
      `Gasto registrado y descontado del saldo de Caja ${effectiveBranch}.`,
    );
  };

  return {
    openCajaProps: {
      boxType,
      setBoxType,
      openObservations,
      setOpenObservations,
      onSubmit: handleSaveOpenCaja,
    },
    operationProps: {
      opType,
      setOpType,
      opAmount,
      setOpAmount,
      opDetail,
      setOpDetail,
      onSubmit: handleSaveOperation,
    },
    expenseProps: {
      expenseAmount,
      setExpenseAmount,
      expenseCategory,
      setExpenseCategory,
      expenseDetail,
      setExpenseDetail,
      onSubmit: handleSaveExpense,
    },
  };
}
