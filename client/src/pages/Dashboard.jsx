import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import StatsCards from '../components/StatsCards';
import FinanceCharts from '../components/FinanceCharts';
import AddTransactionForm from '../components/AddTransactionForm';
import TransactionList from '../components/TransactionList';
import { LogOut, Activity } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Bar */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/90 border border-zinc-800/80 p-5 rounded-3xl shadow-xl backdrop-blur-xl">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 bg-indigo-500/10 border border-indigo-500/30 rounded-2xl flex items-center justify-center text-indigo-400 shadow-md shadow-indigo-500/10">
              <Activity size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold tracking-wider text-indigo-400 uppercase">FinFlow</span>
                <span className="text-zinc-600 text-xs">•</span>
                <h1 className="text-sm font-semibold text-white">
                  Welcome, {user?.name} 👋
                </h1>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">Financial Overview & Portfolio Activity</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-zinc-800 hover:bg-rose-500/10 text-zinc-300 hover:text-rose-400 border border-zinc-700/80 hover:border-rose-500/30 px-4 py-2 rounded-xl transition-all font-medium text-xs sm:text-sm self-end sm:self-auto"
          >
            <LogOut size={15} /> Logout
          </button>
        </header>

        {/* 1. Summary Stats Cards */}
        <StatsCards />

        {/* 2. Visual Charts */}
        <FinanceCharts />

        {/* 3. Add Transaction Form & Transaction History */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5">
            <AddTransactionForm />
          </div>
          <div className="lg:col-span-7">
            <TransactionList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;