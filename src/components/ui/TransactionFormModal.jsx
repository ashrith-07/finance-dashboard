import { useState, useEffect, useCallback } from 'react';
import { useTransactionStore, useAppStore } from '../../store';

const CATEGORIES = [
  'Food', 'Transport', 'Shopping', 'Utilities', 'Health', 
  'Entertainment', 'Rent', 'Salary', 'Freelance', 'Investment'
];

const makeEmptyForm = () => ({
  name: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  category: 'Food',
  type: 'expense',
  note: '',
});

export function TransactionFormModal({ isOpen, mode, initialData, onClose }) {
  const [form, setForm] = useState(makeEmptyForm);
  const addTransaction = useTransactionStore(s => s.addTransaction);
  const updateTransaction = useTransactionStore(s => s.updateTransaction);
  const addToast = useAppStore(s => s.addToast);

  useEffect(() => {
    if (!isOpen) return;
    if (mode === 'edit' && initialData) {
      setForm({
        name:     initialData.name     ?? '',
        amount:   String(Math.abs(initialData.amount ?? 0)),
        date:     initialData.date?.split('T')[0] ?? new Date().toISOString().split('T')[0],
        category: initialData.category ?? 'Food',
        type:     initialData.type     ?? 'expense',
        note:     initialData.note     ?? '',
      });
    } else {
      setForm(makeEmptyForm());
    }
  }, [isOpen, mode, initialData]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const set = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate
    if (!form.name.trim() || !form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0 || !form.date) {
      addToast('Please fill all required fields', 'error');
      return;
    }

    const rawAmount = parseFloat(form.amount);
    const newTx = {
      ...(mode === 'edit' && initialData ? { id: initialData.id } : { id: Date.now() }),
      name:     form.name.trim(),
      amount:   form.type === 'expense' ? -rawAmount : rawAmount,
      date:     new Date(form.date).toISOString(),
      category: form.category,
      type:     form.type,
      note:     form.note.trim(),
    };

    if (mode === 'edit') {
      updateTransaction(initialData.id, newTx);
      addToast('Transaction updated', 'success');
    } else {
      addTransaction(newTx);
      addToast('Transaction added', 'success');
    }
    onClose();
  };

  const title = mode === 'edit' ? 'Edit Transaction' : 'Add Transaction';

  return (
    <div className={`modal-overlay ${isOpen ? 'open' : ''}`} onClick={(e) => { if (e.target.className.includes('modal-overlay')) onClose(); }}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Merchant / Description</label>
              <input 
                className="form-input" 
                type="text" 
                placeholder="e.g. Netflix" 
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input 
                className="form-input" 
                type="number" 
                placeholder="0.00" 
                min="0" 
                step="0.01" 
                value={form.amount}
                onChange={(e) => set('amount', e.target.value)}
              />
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-select" value={form.type} onChange={(e) => set('type', e.target.value)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={(e) => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">Date</label>
            <input 
              className="form-input" 
              type="date" 
              value={form.date}
              onChange={(e) => set('date', e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Note (optional)</label>
            <input 
              className="form-input" 
              type="text" 
              placeholder="Additional details…" 
              value={form.note}
              onChange={(e) => set('note', e.target.value)}
            />
          </div>
          
          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{mode === 'edit' ? 'Save Changes' : 'Save Transaction'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
