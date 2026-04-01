import { useState, useEffect, useCallback } from 'react';

const CATEGORIES = [
  'Enterprise Revenue', 'SMB Revenue', 'Consulting', 'Marketplace', 'Interest',
  'Payroll', 'Cloud Infrastructure', 'SaaS Tools', 'Marketing',
  'Contractor', 'Legal & Compliance', 'Office & Admin',
];

const makeEmptyForm = () => ({
  name: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  category: 'SaaS Tools',
  type: 'expense',
  note: '',
});

function Field({ label, children, required }) {
  return (
    <div>
      <label className="block text-[11px] font-medium uppercase tracking-[0.07em] text-[oklch(45%_0.013_240)] mb-1.5">
        {label}{required && <span className="text-[oklch(62%_0.20_25)] ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputCls = `
  w-full px-3 py-2 rounded-md text-sm
  bg-[oklch(13%_0.009_240)] border border-[oklch(22%_0.012_240)]
  text-[oklch(90%_0.006_240)] placeholder:text-[oklch(38%_0.010_240)]
  focus:outline-none focus:border-[oklch(55%_0.22_265/0.8)] focus:ring-1 focus:ring-[oklch(55%_0.22_265/0.3)]
  transition-colors
`.trim();

export function TransactionFormModal({ isOpen, mode, initialData, onSave, onClose }) {
  const [form, setForm] = useState(makeEmptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    if (mode === 'edit' && initialData) {
      setForm({
        name:     initialData.name     ?? '',
        amount:   String(Math.abs(initialData.amount ?? 0)),
        date:     initialData.date?.split('T')[0] ?? new Date().toISOString().split('T')[0],
        category: initialData.category ?? 'SaaS Tools',
        type:     initialData.type     ?? 'expense',
        note:     initialData.note     ?? '',
      });
    } else {
      setForm(makeEmptyForm());
    }
    setErrors({});
  }, [isOpen, mode, initialData]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  const set = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      errs.amount = 'Enter a positive amount';
    if (!form.date) errs.date = 'Date is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const rawAmount = parseFloat(form.amount);
    onSave({
      ...(mode === 'edit' && initialData ? { id: initialData.id } : {}),
      name:     form.name.trim(),
      amount:   form.type === 'expense' ? -rawAmount : rawAmount,
      date:     new Date(form.date).toISOString(),
      category: form.category,
      type:     form.type,
      note:     form.note.trim(),
    });
    onClose();
  };

  const title = mode === 'edit' ? 'Edit Transaction' : 'New Transaction';

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`
          fixed top-0 right-0 z-50 h-full w-full max-w-md
          bg-[oklch(14%_0.009_240)] border-l border-[oklch(22%_0.012_240)]
          flex flex-col shadow-2xl
          transition-transform duration-300 ease-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[oklch(22%_0.012_240)]">
          <div>
            <h2 className="text-sm font-semibold text-[oklch(95%_0.004_240)]">{title}</h2>
            <p className="text-[11px] text-[oklch(45%_0.013_240)] mt-0.5">
              {mode === 'edit' ? 'Modify the transaction details below.' : 'Fill in the details to add a new transaction.'}
            </p>
          </div>
          <button
            onClick={onClose}
            id="close-form-panel"
            className="w-8 h-8 rounded-md flex items-center justify-center text-[oklch(45%_0.013_240)] hover:text-[oklch(80%_0.008_240)] hover:bg-[oklch(22%_0.012_240)] transition-colors cursor-pointer"
            aria-label="Close panel"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-y-auto">
          <div className="flex-1 px-6 py-5 space-y-5">

            <Field label="Type" required>
              <div className="flex rounded-md overflow-hidden border border-[oklch(22%_0.012_240)]">
                {['income', 'expense'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set('type', t)}
                    className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer ${
                      form.type === t
                        ? t === 'income'
                          ? 'bg-[oklch(65%_0.18_145/0.2)] text-[oklch(65%_0.18_145)] border-b-2 border-[oklch(65%_0.18_145)]'
                          : 'bg-[oklch(62%_0.20_25/0.2)] text-[oklch(62%_0.20_25)] border-b-2 border-[oklch(62%_0.20_25)]'
                        : 'text-[oklch(45%_0.013_240)] hover:text-[oklch(70%_0.010_240)] bg-transparent'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Transaction Name" required>
              <input
                id="form-name"
                type="text"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder="e.g. AWS EC2 Invoice"
                className={inputCls}
              />
              {errors.name && <p className="mt-1 text-[11px] text-[oklch(62%_0.20_25)]">{errors.name}</p>}
            </Field>

            <Field label="Amount (USD)" required>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[oklch(45%_0.013_240)]">$</span>
                <input
                  id="form-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.amount}
                  onChange={(e) => set('amount', e.target.value)}
                  placeholder="0.00"
                  className={`${inputCls} pl-7`}
                />
              </div>
              {errors.amount && <p className="mt-1 text-[11px] text-[oklch(62%_0.20_25)]">{errors.amount}</p>}
            </Field>

            <Field label="Date" required>
              <input
                id="form-date"
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className={`${inputCls} [color-scheme:dark]`}
              />
              {errors.date && <p className="mt-1 text-[11px] text-[oklch(62%_0.20_25)]">{errors.date}</p>}
            </Field>

            <Field label="Category" required>
              <select
                id="form-category"
                value={form.category}
                onChange={(e) => set('category', e.target.value)}
                className={inputCls}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>

            <Field label="Note (optional)">
              <textarea
                id="form-note"
                rows={3}
                value={form.note}
                onChange={(e) => set('note', e.target.value)}
                placeholder="Any additional context…"
                className={`${inputCls} resize-none`}
              />
            </Field>
          </div>

          <div className="px-6 py-4 border-t border-[oklch(22%_0.012_240)] flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-md text-sm font-medium border border-[oklch(22%_0.012_240)] text-[oklch(58%_0.012_240)] hover:text-[oklch(80%_0.008_240)] hover:border-[oklch(32%_0.013_240)] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              id="form-submit"
              type="submit"
              className="flex-1 py-2.5 rounded-md text-sm font-semibold bg-[oklch(55%_0.22_265)] hover:bg-[oklch(62%_0.22_265)] text-white transition-colors cursor-pointer"
            >
              {mode === 'edit' ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </aside>
    </>
  );
}
