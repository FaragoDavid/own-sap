import { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';

import Estimator from './components/estimator';
import FabMenu from './components/fab-menu';
import HeaderStatsNarrow from './components/header-stats-narrow';
import HeaderStatsWide from './components/header-stats-wide';
import Login from './components/login';
import PurchaseDialog from './components/purchase-dialog';
import SaleDialog from './components/sale-dialog';
import TransactionTable from './components/transaction-table';
import { useAddPurchase } from './hooks/use-add-purchase';
import { useAddSale } from './hooks/use-add-sale';
import { useNarrow } from './hooks/use-narrow';
import { useTransactionData } from './hooks/use-transaction-data';
import { i18n } from './i18n/hu';
import { useAuth } from './services/auth';
import { computeTransactionStats } from './utils/stats';

function App() {
  const user = useAuth();
  const isNarrow = useNarrow();
  const { purchases, sales, loading, refreshing, handleRefresh, handleRefreshCurrent } = useTransactionData();
  const { addingPurchase, setAddingPurchase, handleAddPurchase } = useAddPurchase(handleRefreshCurrent);
  const { addingSale, setAddingSale, handleAddSale } = useAddSale(handleRefreshCurrent);
  const { sharesHeld, totalInvested, realisedGain } = computeTransactionStats(purchases, sales);
  const [statsOpen, setStatsOpen] = useState(false);

  if (user === null) return <Login />;

  return (
    <div className="page">
      <div className="page-inner">
        <div className="page-header">
          <div className="flex items-center gap-3">
            <h1 className="page-title text-lg sm:text-2xl">{i18n.appTitle}</h1>
            {!loading && (
              <>
                <span className="header-divider" />
                <HeaderStatsWide sharesHeld={sharesHeld} totalInvested={totalInvested} realisedGain={realisedGain} />
                <HeaderStatsNarrow
                  sharesHeld={sharesHeld}
                  totalInvested={totalInvested}
                  realisedGain={realisedGain}
                  open={statsOpen}
                  onToggle={() => setStatsOpen((v) => !v)}
                />
              </>
            )}
          </div>
          <div className="header-actions">
            <button onClick={handleRefresh} disabled={refreshing} className="btn-refresh" data-tooltip={i18n.actions.refresh}>
              <RefreshCw size={16} />
            </button>
            {!isNarrow && (
              <>
                <button onClick={() => setAddingPurchase(true)} className="btn-primary" disabled={refreshing}>
                  <Plus size={16} />
                  {i18n.actions.newPurchase}
                </button>
                <button onClick={() => setAddingSale(true)} className="btn-primary" disabled={refreshing}>
                  <Plus size={16} />
                  {i18n.actions.newSale}
                </button>
              </>
            )}
          </div>
        </div>

        {isNarrow && <FabMenu disabled={refreshing} onNewPurchase={() => setAddingPurchase(true)} onNewSale={() => setAddingSale(true)} />}

        {loading ? (
          <div className="text-center py-12">{i18n.loading}</div>
        ) : (
          <>
            <Estimator purchases={purchases} sales={sales} />
            <TransactionTable purchases={purchases} sales={sales} onRefresh={handleRefreshCurrent} />
          </>
        )}
      </div>

      {addingPurchase && <PurchaseDialog onSave={handleAddPurchase} onCancel={() => setAddingPurchase(false)} />}
      {addingSale && <SaleDialog onSave={handleAddSale} onCancel={() => setAddingSale(false)} />}
    </div>
  );
}

export default App;
