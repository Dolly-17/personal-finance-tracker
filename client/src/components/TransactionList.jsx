import { useState, useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { formatCurrency, formatDate } from '../utils/formatters';
import { exportToCSV } from '../utils/exportCsv';
import ConfirmModal from './ConfirmModal';
import {
  Trash2,
  Search,
  ArrowDownRight,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import toast from 'react-hot-toast';

const TransactionList = () => {
  const { transactions, loading, deleteTransaction } = useContext(TransactionContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleExport = () => {
    if (filteredTransactions.length === 0) {
      toast.error('No transactions available to export');
      return;
    }
    exportToCSV(filteredTransactions);
    toast.success('Transactions exported as CSV!');
  };

  return (
    <>
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-6 shadow-xl flex flex-col h-full backdrop-blur-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-semibold text-white">Activity Log</h3>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2.5 py-0.5 rounded-full font-medium border border-zinc-700/50">
              {filteredTransactions.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-3 text-zinc-500" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-xl pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors w-32 sm:w-40"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl p-0.5">
              <button
                onClick={() => setFilterType('all')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  filterType === 'all' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterType('income')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  filterType === 'income' ? 'bg-cyan-500/20 text-cyan-400' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Income
              </button>
              <button
                onClick={() => setFilterType('expense')}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                  filterType === 'expense' ? 'bg-rose-500/20 text-rose-400' : 'text-zinc-400 hover:text-white'
                }`}
              >
                Expense
              </button>
            </div>

            {/* CSV Export */}
            <button
              onClick={handleExport}
              title="Export as CSV"
              className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/60 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Export</span>
            </button>
          </div>
        </div>

        {/* Transaction Items */}
        {loading ? (
          <p className="text-center text-zinc-500 py-12 text-sm">Loading activity...</p>
        ) : filteredTransactions.length === 0 ? (
          <div className="text-center py-12 flex-1 flex flex-col items-center justify-center">
            <p className="text-zinc-400 text-sm font-medium">No activity found</p>
            <p className="text-zinc-600 text-xs mt-1">Try adjusting your filters or record a new transaction.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {filteredTransactions.map((item) => {
              const isIncome = item.type === 'income';

              return (
                <div
                  key={item._id}
                  className="flex items-center justify-between p-3.5 bg-zinc-950/70 border border-zinc-800/80 rounded-2xl hover:border-zinc-700 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        isIncome
                          ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {isIncome ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                    </div>

                    <div>
                      <h4 className="text-white text-sm font-medium">{item.title}</h4>
                      <p className="text-zinc-500 text-xs flex items-center gap-2 mt-0.5">
                        <span className="bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-md text-[10px] text-zinc-400 font-medium">
                          {item.category}
                        </span>
                        <span>•</span>
                        <span>{formatDate(item.date)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`font-semibold text-sm ${
                        isIncome ? 'text-cyan-400' : 'text-rose-400'
                      }`}
                    >
                      {isIncome ? '+' : '-'} {formatCurrency(item.amount)}
                    </span>

                    <button
                      onClick={() => setDeleteTargetId(item._id)}
                      className="text-zinc-600 hover:text-rose-400 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-all p-1.5 hover:bg-rose-500/10 rounded-lg"
                      title="Delete transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        onClose={() => setDeleteTargetId(null)}
        onConfirm={() => deleteTransaction(deleteTargetId)}
        title="Delete Transaction"
        message="Are you sure you want to delete this record? This action cannot be undone."
      />
    </>
  );
};

export default TransactionList;