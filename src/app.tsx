import { useEffect, useState } from 'react';
import { RefreshCw, Plus } from 'lucide-react';
import Login from './components/login';
import TransactionTable from './components/transaction-table';
import Estimator from './components/estimator';
import PurchaseDialog from './components/purchase-dialog';
import SaleDialog from './components/sale-dialog';
import FabMenu from './components/fab-menu';
import HeaderStatsWide from './components/header-stats-wide';
import HeaderStatsNarrow from './components/header-stats-narrow';
import { useStore } from './data/store';
import { useNarrow } from './hooks/use-narrow';
import { useAuth } from './services/auth';
import { i18n } from './i18n/hu';
import type { Purchase, Sale } from './types';

function App() {
  const user = useAuth();
  const store = useStore();
  const isNarrow = useNarrow();

  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [addingPurchase, setAddingPurchase] = useState(false);
  const [addingSale, setAddingSale] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);

  const sharesBought = purchases.reduce((sum, p) => sum + p.shares, 0);
  const sharesSold = sales.reduce((sum, s) => sum + s.shares, 0);
  const sharesHeld = sharesBought - sharesSold;
  const totalInvested = purchases.reduce((sum, p) => sum + p.employeeContribution, 0);
  const totalProceeds = sales.reduce((sum, s) => sum + s.proceeds, 0);
  const realisedGain = totalProceeds - totalInvested;

  async function load() {
    setLoading(true);
    const [purchases, sales] = await Promise.all([store.readPurchases(), store.readSales()]);
    setPurchases(purchases);
    setSales(sales);
    setLoading(false);
  }

  async function handleRefresh() {
    setRefreshing(true);
    const [p, s] = await Promise.all([store.readPurchases(true), store.readSales(true)]);
    setPurchases(p);
    setSales(s);
    setRefreshing(false);
  }

  async function handleRefreshCurrent() {
    const [p, s] = await Promise.all([store.readPurchases(), store.readSales()]);
    setPurchases(p);
    setSales(s);
  }

  async function handleAddPurchase(data: Omit<Purchase, 'id'>) {
    await store.addPurchase(data);
    setAddingPurchase(false);
    await handleRefreshCurrent();
  }

  async function handleAddSale(data: Omit<Sale, 'id'>) {
    await store.addSale(data);
    setAddingSale(false);
    await handleRefreshCurrent();
  }

  useEffect(() => {
    load();
  }, [store]);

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
