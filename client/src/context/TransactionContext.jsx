import { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from './AuthContext';
import toast from 'react-hot-toast';

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);

  // Fetch all transactions when the user logs in
  const fetchTransactions = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data } = await API.get('/transactions');
      setTransactions(data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [user]);

  // Add a new transaction
  const addTransaction = async (transactionData) => {
    try {
      const { data } = await API.post('/transactions', transactionData);
      // Add the new transaction at the beginning of the list
      setTransactions((prev) => [data, ...prev]);
      toast.success('Transaction added successfully!');
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add transaction');
      throw error;
    }
  };

  // Delete a transaction
  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      // Filter out the deleted transaction immediately from state
      setTransactions((prev) => prev.filter((item) => item._id !== id));
      toast.success('Transaction deleted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete transaction');
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        loading,
        fetchTransactions,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};