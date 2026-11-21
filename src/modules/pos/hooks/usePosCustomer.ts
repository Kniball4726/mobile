import { useCallback, useEffect, useState } from 'react';
import { CrmApi } from '../../../services/api.service';
import { OfflineSyncService } from '../../../services/offline/offline-sync.service';
import { CustomerItem, UserProfile } from '../../../types/domain.types';

interface UsePosCustomerParams {
  token: string;
  user: UserProfile;
  preselectedCustomer: CustomerItem | null;
  consumidorFinalMode: boolean;
  onCrmDiscountActive?: (percentage: number) => void;
}

export function usePosCustomer({
  token,
  user,
  preselectedCustomer,
  consumidorFinalMode,
  onCrmDiscountActive,
}: UsePosCustomerParams) {
  const defaultCustomerLabel = `${user.fullName || 'Operador'} (Consumidor Final)`;

  const [selectedCustomer, setSelectedCustomer] = useState<CustomerItem | null>(
    preselectedCustomer,
  );
  const [customerSearch, setCustomerSearch] = useState(
    preselectedCustomer ? preselectedCustomer.fullName : defaultCustomerLabel,
  );
  const [customerResults, setCustomerResults] = useState<CustomerItem[]>([]);
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [applyCrmDiscount, setApplyCrmDiscount] = useState(true);

  useEffect(() => {
    if (preselectedCustomer) {
      setSelectedCustomer(preselectedCustomer);
      setCustomerSearch(preselectedCustomer.fullName);
    } else {
      setSelectedCustomer(null);
      setCustomerSearch(defaultCustomerLabel);
    }
  }, [preselectedCustomer, consumidorFinalMode, defaultCustomerLabel]);

  useEffect(() => {
    if (
      selectedCustomer &&
      selectedCustomer.activeDiscount?.isAvailable &&
      selectedCustomer.activeDiscount.percentage > 0 &&
      applyCrmDiscount
    ) {
      onCrmDiscountActive?.(selectedCustomer.activeDiscount.percentage);
    }
  }, [selectedCustomer, applyCrmDiscount, onCrmDiscountActive]);

  useEffect(() => {
    if (
      !showCustomerDropdown ||
      customerSearch.trim().length === 0 ||
      customerSearch === defaultCustomerLabel ||
      customerSearch === 'CONSUMIDOR FINAL' ||
      customerSearch.includes('(Consumidor Final)')
    ) {
      setCustomerResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await CrmApi.searchCustomers(token, customerSearch.trim());
        setCustomerResults(res);
        if (res.length > 0) {
          res.forEach((c) => OfflineSyncService.cacheRecentCustomer(c));
        }
      } catch {
        const offlineMatches = OfflineSyncService.getCachedCustomers(customerSearch);
        setCustomerResults(offlineMatches);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [customerSearch, showCustomerDropdown, token, defaultCustomerLabel]);

  const resetCustomer = useCallback(() => {
    setSelectedCustomer(null);
    setCustomerSearch(defaultCustomerLabel);
  }, [defaultCustomerLabel]);

  return {
    defaultCustomerLabel,
    selectedCustomer,
    setSelectedCustomer,
    customerSearch,
    setCustomerSearch,
    customerResults,
    showCustomerDropdown,
    setShowCustomerDropdown,
    applyCrmDiscount,
    setApplyCrmDiscount,
    resetCustomer,
  };
}
