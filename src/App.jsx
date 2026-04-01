import { useState } from 'react';
import './App.css';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { ToastContainer } from './components/ui/ToastContainer';
import { Dashboard } from './components/pages/Dashboard';
import { Transactions } from './components/pages/Transactions';
import { Insights } from './components/pages/Insights';
import { TransactionFormModal } from './components/ui/TransactionFormModal';
import { useAppStore } from './store';

function App() {
  const activePage = useAppStore((s) => s.activePage);
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState('add');
  const [editTarget, setEditTarget] = useState(null);

  const openAdd = () => {
    setFormMode('add');
    setEditTarget(null);
    setFormOpen(true);
  };

  const openEdit = (tx) => {
    setFormMode('edit');
    setEditTarget(tx);
    setFormOpen(true);
  };

  return (
    <>
      <Sidebar />
      <div className="main">
        <TopBar onOpenAddTransaction={openAdd} />
        
        {activePage === 'dashboard' && <Dashboard />}
        {activePage === 'transactions' && <Transactions onEdit={openEdit} />}
        {activePage === 'insights' && <Insights />}
      </div>
      
      <TransactionFormModal
        isOpen={formOpen}
        mode={formMode}
        initialData={editTarget}
        onClose={() => setFormOpen(false)}
      />
      <ToastContainer />
    </>
  );
}

export default App;
