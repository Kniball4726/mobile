import { useCallback, useEffect, useMemo, useState } from 'react';
import { TreasuryApi } from '../services/api.service';
import {
  BranchType,
  CashOperationRecord,
  CashRegisterRecord,
  LoginResponse,
} from '../types/domain.types';
import { getErrorMessage } from '../utils/error-handler';

const REGISTERS_STORAGE_KEY = 'justi_pos_registers_v1';

function readCachedRegisters(): CashRegisterRecord[] {
  try {
    const saved = localStorage.getItem(REGISTERS_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore
  }
  return [];
}

export function useTreasuryState(
  session: LoginResponse | null,
  userBranch: BranchType,
) {
  const [registers, setRegisters] = useState<CashRegisterRecord[]>(() =>
    readCachedRegisters(),
  );
  const [operations, setOperations] = useState<CashOperationRecord[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(REGISTERS_STORAGE_KEY, JSON.stringify(registers));
    } catch {
      // ignore
    }
  }, [registers]);

  const syncTreasury = useCallback(
    async (token: string) => {
      try {
        const [remoteRegisters, remoteOps] = await Promise.all([
          TreasuryApi.listRegisters(token, userBranch),
          TreasuryApi.listOperations(token, userBranch),
        ]);
        setRegisters(remoteRegisters.length > 0 ? remoteRegisters : []);
        setOperations(remoteOps);
      } catch {
        // Si está offline, conserva el estado de caja cacheado en localStorage
      }
    },
    [userBranch],
  );

  const activeCashierRegister = useMemo(() => {
    return (
      registers.find((r) => {
        if (r.status !== 'ABIERTA' || r.boxType !== 'Ventas Sucursal') {
          return false;
        }
        if (session?.user.role === 'CASHIER') {
          const matchesId = Boolean(
            r.userId &&
              session.user.id &&
              String(r.userId) === String(session.user.id),
          );
          const matchesName = Boolean(
            r.userFullName &&
              session.user.fullName &&
              r.userFullName.trim().toLowerCase() ===
                session.user.fullName.trim().toLowerCase(),
          );
          return matchesId || matchesName;
        }
        return true;
      }) || null
    );
  }, [registers, session]);

  const isVentasSucursalOpen = Boolean(activeCashierRegister);

  const handleOpenRegister = useCallback(
    async (
      boxType: 'Ventas Sucursal' | 'Caja Consolidada',
      observations: string,
    ) => {
      if (session?.accessToken) {
        try {
          const created = await TreasuryApi.openRegister(session.accessToken, {
            boxType,
            branch: userBranch,
            observations,
          });
          setRegisters((prev) => [created, ...prev]);
          await syncTreasury(session.accessToken);
          return;
        } catch (err: unknown) {
          console.error('Error al abrir caja en backend:', err);
          alert(
            `Error al abrir caja: ${getErrorMessage(err, 'No se pudo abrir la caja en el servidor.')}`,
          );
          return;
        }
      }

      const newReg: CashRegisterRecord = {
        id: `caja-${Date.now()}`,
        userId: session?.user.id,
        userFullName: session?.user.fullName || 'Operador',
        branch: userBranch,
        boxType,
        openedAt: new Date().toLocaleString('es-AR'),
        closedAt: null,
        status: 'ABIERTA',
        initialBalance: 0,
        currentBalance: 0,
        observations,
      };
      setRegisters((prev) => [newReg, ...prev]);
    },
    [session, userBranch, syncTreasury],
  );

  const handleCloseRegister = useCallback(
    async (
      id: string,
      payload?: { declaredCash?: number; observations?: string },
    ) => {
      if (session?.accessToken) {
        try {
          const closed = await TreasuryApi.closeRegister(
            session.accessToken,
            id,
            payload,
          );
          setRegisters((prev) => prev.map((r) => (r.id === id ? closed : r)));
          await syncTreasury(session.accessToken);
          return;
        } catch (err: unknown) {
          console.error('Error al cerrar caja en backend:', err);
          alert(
            `Error al cerrar caja: ${getErrorMessage(err, 'No se pudo realizar el cierre de caja en el servidor.')}`,
          );
          return;
        }
      }

      setRegisters((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                status: 'CERRADA',
                closedAt: new Date().toLocaleString('es-AR'),
              }
            : r,
        ),
      );
    },
    [session, syncTreasury],
  );

  const handleRegisterOperation = useCallback(
    async (op: Omit<CashOperationRecord, 'id' | 'createdAt'>) => {
      if (session?.accessToken) {
        try {
          const createdOp = await TreasuryApi.createOperation(
            session.accessToken,
            op,
          );
          setOperations((prev) => [createdOp, ...prev]);
          await syncTreasury(session.accessToken);
          return;
        } catch {
          // Fallback local si el backend está offline
        }
      }

      const record: CashOperationRecord = {
        ...op,
        id: `op-${Date.now()}`,
        createdAt: new Date().toLocaleString('es-AR'),
      };
      setOperations((prev) => [record, ...prev]);

      setRegisters((prev) =>
        prev.map((r) => {
          if (r.status !== 'ABIERTA') return r;
          const delta =
            op.type === 'INGRESO_EXTRAORDINARIO' ? op.amount : -op.amount;
          return {
            ...r,
            currentBalance: Number((r.currentBalance + delta).toFixed(2)),
          };
        }),
      );
    },
    [session, syncTreasury],
  );

  const handleSaleCompleted = useCallback(
    (amountPesos: number) => {
      setRegisters((prev) =>
        prev.map((r) => {
          if (r.status !== 'ABIERTA' || r.boxType !== 'Ventas Sucursal') {
            return r;
          }
          if (activeCashierRegister && r.id !== activeCashierRegister.id) {
            return r;
          }
          return {
            ...r,
            currentBalance: Number((r.currentBalance + amountPesos).toFixed(2)),
          };
        }),
      );
    },
    [activeCashierRegister],
  );

  return {
    registers,
    operations,
    activeCashierRegister,
    isVentasSucursalOpen,
    syncTreasury,
    handleOpenRegister,
    handleCloseRegister,
    handleRegisterOperation,
    handleSaleCompleted,
  };
}
