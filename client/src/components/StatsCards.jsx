import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { formatCurrency } from '../utils/formatters';
import { ShieldCheck, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatsCards = () => {
  const { transactions } = useContext(TransactionContext);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Net Balance */}
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-5 shadow-xl relative overflow-hidden backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Net Balance</span>
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <ShieldCheck size={18} />
          </div>
        </div>
        <div className="mt-3">
          <h2
            className={`text-2xl font-bold tracking-tight ${
              netBalance >= 0 ? 'text-white' : 'text-rose-400'
            }`}
          >
            {formatCurrency(netBalance)}
          </h2>
          <p className="text-zinc-500 text-xs mt-1">
            {netBalance >= 0 ? 'Available liquidity' : 'Deficit / In debt'}
          </p>
        </div>
      </div>

      {/* Total Income */}
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-5 shadow-xl relative overflow-hidden backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Total Income</span>
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <ArrowUpRight size={18} />
          </div>
        </div>
        <div className="mt-3">
          <h2 className="text-2xl font-bold tracking-tight text-cyan-400">
            +{formatCurrency(totalIncome)}
          </h2>
          <p className="text-zinc-500 text-xs mt-1">Inflow & deposits</p>
        </div>
      </div>

      {/* Total Expenses */}
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-5 shadow-xl relative overflow-hidden backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Total Expenses</span>
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <ArrowDownRight size={18} />
          </div>
        </div>
        <div className="mt-3">
          <h2 className="text-2xl font-bold tracking-tight text-rose-400">
            -{formatCurrency(totalExpense)}
          </h2>
          <p className="text-zinc-500 text-xs mt-1">Outflow & debits</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;