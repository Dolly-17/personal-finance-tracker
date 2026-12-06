import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { formatCurrency } from '../utils/formatters';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { PieChart as PieIcon, BarChart3 } from 'lucide-react';

// Neon & Indigo tech color palette
const COLORS = [
  '#6366f1', // Indigo
  '#06b6d4', // Cyan
  '#a855f7', // Purple
  '#f43f5e', // Rose
  '#3b82f6', // Blue
  '#fb923c', // Orange
  '#14b8a6', // Teal
  '#71717a', // Zinc
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 p-2.5 rounded-xl shadow-2xl text-xs">
        <p className="font-semibold text-white">{payload[0].name}</p>
        <p className="text-indigo-400 font-medium mt-0.5">
          {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  }
  return null;
};

const FinanceCharts = () => {
  const { transactions } = useContext(TransactionContext);

  const expenseTransactions = transactions.filter((t) => t.type === 'expense');

  const categoryMap = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const categoryData = Object.keys(categoryMap).map((cat) => ({
    name: cat,
    value: categoryMap[cat],
  }));

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const comparisonData = [
    { name: 'Income', amount: totalIncome, fill: '#06b6d4' }, // Cyan
    { name: 'Expense', amount: totalExpense, fill: '#f43f5e' }, // Rose
  ];

  const hasData = transactions.length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 1. Category Breakdown (Pie Chart) */}
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-6 shadow-xl flex flex-col backdrop-blur-xl">
        <div className="flex items-center gap-2 mb-4">
          <PieIcon size={18} className="text-indigo-400" />
          <h3 className="text-base font-semibold text-white">Expenses by Category</h3>
        </div>

        {!hasData || categoryData.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center py-12 text-zinc-500 text-sm">
            No expenses recorded yet.
          </div>
        ) : (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      stroke="#18181b"
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* 2. Income vs Expense Comparison (Bar Chart) */}
      <div className="bg-zinc-900/90 border border-zinc-800/80 rounded-3xl p-6 shadow-xl flex flex-col backdrop-blur-xl">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 size={18} className="text-indigo-400" />
          <h3 className="text-base font-semibold text-white">Cash Flow Comparison</h3>
        </div>

        {!hasData ? (
          <div className="flex-1 flex flex-col items-center justify-center py-12 text-zinc-500 text-sm">
            Add transactions to compare your cash flow.
          </div>
        ) : (
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#27272a' }}
                />
                <YAxis
                  stroke="#71717a"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#27272a' }}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {comparisonData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default FinanceCharts;