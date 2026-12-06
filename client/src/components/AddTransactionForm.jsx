import { useState, useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { PlusCircle, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

const CATEGORIES = {
  expense: [
    'Food & Dining',
    'Rent & Housing',
    'Transportation',
    'Utilities & Bills',
    'Entertainment',
    'Shopping',
    'Health & Medical',
    'Other Expense',
  ],
  income: [
    'Salary',
    'Freelance / Side Gig',
    'Investments',
    'Gifts & Grants',
    'Other Income',
  ],
};

const AddTransactionForm = () => {
  const { addTransaction } = useContext(TransactionContext);

  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES.expense[0]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory(CATEGORIES[newType][0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    setIsSubmitting(true);
    try {
      await addTransaction({
        title,
        amount: parseFloat(amount),
        type,
        category,
        date,
      });

      setTitle('');
      setAmount('');
    } catch (error) {
      // Handled
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-6 shadow-xl backdrop-blur-xl">
      <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
        <PlusCircle size={18} className="text-indigo-400" />
        Record Transaction
      </h3>

      {/* Income / Expense Toggle */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-950 rounded-2xl mb-4 border border-zinc-800">
        <button
          type="button"
          onClick={() => handleTypeChange('expense')}
          className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all ${
            type === 'expense'
              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <ArrowDownCircle size={15} /> Expense
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('income')}
          className={`flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-all ${
            type === 'income'
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <ArrowUpCircle size={15} /> Income
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1">
            Description
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Amazon, Client Payment"
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">
              Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              required
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm placeholder-zinc-600 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            >
              {CATEGORIES[type].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-zinc-400 mb-1">
            Date
          </label>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3.5 py-2 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold py-2.5 rounded-xl transition-all text-sm mt-2 shadow-lg shadow-indigo-600/20"
        >
          {isSubmitting ? 'Saving...' : `Add ${type === 'expense' ? 'Expense' : 'Income'}`}
        </button>
      </form>
    </div>
  );
};

export default AddTransactionForm;