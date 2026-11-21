import React, { useCallback, useState } from 'react';
import { CameraBarcodeModal } from '../../components/CameraBarcodeModal';
import { useBarcodeScanner } from '../../hooks/useBarcodeScanner';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { CategoryItem, CustomerItem, ProductItem, UserProfile } from '../../types/domain.types';
import { formatDateAR } from '../../utils/formatters';
import { MercadoPagoQrModal } from './components/MercadoPagoQrModal';
import { PosCartTable } from './components/PosCartTable';
import { PosCustomerHeader } from './components/PosCustomerHeader';
import { PosOfflineBanner } from './components/PosOfflineBanner';
import { PosPaymentSection } from './components/PosPaymentSection';
import { PosReceiptAlert } from './components/PosReceiptAlert';
import { JUSTI_CARD_PLANS, JUSTI_PAYMENT_METHODS } from './constants/pos.constants';
import { usePosCart } from './hooks/usePosCart';
import { usePosCheckout } from './hooks/usePosCheckout';
import { usePosCustomer } from './hooks/usePosCustomer';
import { isCardPaymentMethod } from './utils/pos-calculations';

export { JUSTI_PAYMENT_METHODS, JUSTI_CARD_PLANS };

interface NuevaVentaViewProps {
  token: string;
  user: UserProfile;
  products: ProductItem[];
  categories: CategoryItem[];
  preselectedCustomer: CustomerItem | null;
  consumidorFinalMode: boolean;
  isCajaOpen: boolean;
  onOpenCajaQuick: () => void;
  onGoToClientes: () => void;
  onSaleCompleted: (amountPesos: number) => void;
  onCancel?: () => void;
}

export const NuevaVentaView: React.FC<NuevaVentaViewProps> = ({
  token,
  user,
  products,
  categories,
  preselectedCustomer,
  consumidorFinalMode,
  isCajaOpen,
  onOpenCajaQuick,
  onGoToClientes,
  onSaleCompleted,
  onCancel,
}) => {
  const network = useNetworkStatus();
  const assignedBranch = user.branch || 'LOCALES';
  const isBranchLocked = user.role !== 'ADMIN' && user.role !== 'MASTER';

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [comprobante, setComprobante] = useState('Nota de Venta');
  const [sucursal, setSucursal] = useState<'LOCALES' | 'CARRERAS'>(assignedBranch);
  const [remitoNumber, setRemitoNumber] = useState('');
  const [paymentLabel, setPaymentLabel] = useState('Efectivo');
  const [selectedCardPlan, setSelectedCardPlan] = useState<string>(JUSTI_CARD_PLANS[0]);
  const [generalObservations, setGeneralObservations] = useState('');
  const [error, setError] = useState<string | null>(null);

  const posCart = usePosCart({ token, products, categories, onError: setError });
  const posCustomer = usePosCustomer({
    token,
    user,
    preselectedCustomer,
    consumidorFinalMode,
    onCrmDiscountActive: posCart.applyCrmDiscountToCart,
  });

  useBarcodeScanner({ onScan: posCart.handleBarcodeOrSkuLookup, enabled: !isCameraOpen });

  const selectedPayOption =
    JUSTI_PAYMENT_METHODS.find((m) => m.label === paymentLabel) || JUSTI_PAYMENT_METHODS[0];
  const isCardPayment = isCardPaymentMethod(paymentLabel, selectedPayOption.backendMethod);

  const resetAfterSale = useCallback(() => {
    posCart.clearCart();
    setGeneralObservations('');
    posCustomer.resetCustomer();
  }, [posCart.clearCart, posCustomer.resetCustomer]);

  const checkout = usePosCheckout({
    token,
    isOnline: network.isOnline,
    isCajaOpen,
    cartState: posCart,
    customerState: posCustomer,
    sucursal,
    comprobante,
    remitoNumber,
    paymentLabel,
    selectedCardPlan,
    isCardPayment,
    selectedPayOption,
    onError: setError,
    onResetAfterSale: resetAfterSale,
    onSaleCompleted,
  });

  const handleCancelSale = () => {
    posCart.clearCart();
    setError(null);
    posCustomer.resetCustomer();
    onCancel?.();
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)] bg-[#F7FBFF] pb-16 sm:pb-4">
      <div className="justi-title-strip flex items-center justify-between px-3 sm:px-4">
        <span>Nueva Venta</span>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-bold text-[#1B5E91] dark:text-sky-300 hover:underline flex items-center gap-1"
          >
            ← Cancelar y Volver
          </button>
        )}
      </div>

      <div className="p-2 sm:p-4 space-y-3 flex-1 max-w-[1440px] w-full mx-auto">
        {!isCajaOpen && (
          <div className="justi-alert-error flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <span className="font-semibold">
              Debe tener una caja de tipo &quot;Ventas Sucursal&quot; abierta antes de realizar una venta
            </span>
            <button
              type="button"
              onClick={onOpenCajaQuick}
              className="justi-btn-primary w-full sm:w-auto font-bold"
            >
              Abrir Caja Ahora
            </button>
          </div>
        )}

        {error && <div className="justi-alert-error">{error}</div>}

        <PosOfflineBanner
          isOnline={network.isOnline}
          pendingCount={network.pendingCount}
          isSyncing={network.isSyncing}
          syncStatusMessage={network.syncStatusMessage}
          onSyncNow={() => network.syncNow(token)}
        />

        <PosReceiptAlert
          lastReceipt={checkout.lastReceipt}
          retryingAfip={checkout.retryingAfip}
          onRetryAfip={checkout.handleRetryAfip}
        />

        <PosCustomerHeader
          user={user}
          todayFormatted={formatDateAR(new Date())}
          comprobante={comprobante}
          setComprobante={setComprobante}
          sucursal={sucursal}
          setSucursal={setSucursal}
          assignedBranch={assignedBranch}
          isBranchLocked={isBranchLocked}
          remitoNumber={remitoNumber}
          setRemitoNumber={setRemitoNumber}
          onGoToClientes={onGoToClientes}
          {...posCustomer}
        />

        <PosCartTable
          cart={posCart.cart}
          codeSearch={posCart.codeSearch}
          setCodeSearch={posCart.setCodeSearch}
          productSuggestions={posCart.productSuggestions}
          categoryNameMap={posCart.categoryNameMap}
          generalDiscountPercent={posCart.generalDiscountPercent}
          generalDiscountInput={posCart.generalDiscountInput}
          totals={posCart.totals}
          onOpenScanner={() => setIsCameraOpen(true)}
          onAddProduct={posCart.addProductToCart}
          onBarcodeOrSkuLookup={posCart.handleBarcodeOrSkuLookup}
          onUpdateQuantity={posCart.updateQuantity}
          onUpdatePrice={posCart.updatePrice}
          onUpdateItemDiscountRaw={posCart.updateItemDiscountRaw}
          onUpdateItemDiscount={posCart.updateItemDiscount}
          onFinalizeItemDiscount={posCart.finalizeItemDiscount}
          onApplyGeneralDiscount={posCart.applyGeneralDiscount}
          onGeneralDiscountInputChange={posCart.handleGeneralDiscountInputChange}
        />

        <PosPaymentSection
          paymentLabel={paymentLabel}
          setPaymentLabel={setPaymentLabel}
          selectedCardPlan={selectedCardPlan}
          setSelectedCardPlan={setSelectedCardPlan}
          isCardPayment={isCardPayment}
          paymentMethods={JUSTI_PAYMENT_METHODS}
          cardPlans={JUSTI_CARD_PLANS}
          totals={posCart.totals}
          activeDiscountPercent={posCart.generalDiscountPercent}
          selectedCustomer={posCustomer.selectedCustomer}
          customerSearch={posCustomer.customerSearch}
          defaultCustomerLabel={posCustomer.defaultCustomerLabel}
          generalObservations={generalObservations}
          setGeneralObservations={setGeneralObservations}
          submitting={checkout.submitting}
          onCheckout={() => void checkout.handleCheckout()}
          onCancel={handleCancelSale}
        />
      </div>

      <CameraBarcodeModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onDetected={posCart.handleBarcodeOrSkuLookup}
      />

      <MercadoPagoQrModal
        isOpen={checkout.isMpModalOpen}
        onClose={() => checkout.setIsMpModalOpen(false)}
        token={token}
        totalPesos={posCart.totals.finalTotalPesos}
        onPaymentApproved={(details) => {
          checkout.setIsMpModalOpen(false);
          void checkout.handleCheckout(details.reference);
        }}
      />
    </div>
  );
};
