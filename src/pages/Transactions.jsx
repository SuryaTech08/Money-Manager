import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import TransactionFilters from '../components/transactions/TransactionFilters';
import TransactionModal from '../components/transactions/TransactionModal';
import { Pencil, Trash2, Search, ArrowUpRight, ArrowDownLeft, AlertCircle } from 'lucide-react';
import { isWithinInterval, parseISO, startOfDay, endOfDay } from 'date-fns';

const Transactions = () => {
    const { transactions, categories, deleteTransaction, getTransactionEditable } = useFinance();
    const [editingTx, setEditingTx] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const [filters, setFilters] = useState({
        division: 'All',
        category: 'All',
        startDate: '',
        endDate: ''
    });

    const filteredTransactions = useMemo(() => {
        return transactions.filter(t => {
            // Search
            const matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase());
            if (!matchesSearch) return false;

            // Division
            if (filters.division !== 'All' && t.division !== filters.division) return false;

            // Category
            if (filters.category !== 'All' && t.category !== filters.category) return false;

            // Date Range
            if (filters.startDate || filters.endDate) {
                const txDate = parseISO(t.date);
                const start = filters.startDate ? startOfDay(parseISO(filters.startDate)) : new Date(0);
                const end = filters.endDate ? endOfDay(parseISO(filters.endDate)) : new Date(8640000000000000);

                if (!isWithinInterval(txDate, { start, end })) return false;
            }

            return true;
        });
    }, [transactions, searchTerm, filters]);

    const handleEdit = (tx) => {
        if (getTransactionEditable(tx)) {
            setEditingTx(tx);
            setIsModalOpen(true);
        } // else showing disabled in UI
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            deleteTransaction(id);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold dark:text-white">Transactions</h2>
                    <p className="text-gray-500 dark:text-gray-400">Manage your financial records</p>
                </div>

                {/* Search */}
                <div className="relative w-full md:w-64">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search transactions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </div>

            <TransactionFilters
                filters={filters}
                onChange={setFilters}
                categories={categories}
            />

            {/* List */}
            <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-zinc-900/50 border-b border-gray-100 dark:border-gray-700">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-500 text-sm">Description</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 text-sm">Category</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 text-sm">Date</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 text-sm">Division</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 text-sm text-right">Amount</th>
                                <th className="px-6 py-4 font-semibold text-gray-500 text-sm text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {filteredTransactions.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">No transactions found</td>
                                </tr>
                            ) : (
                                filteredTransactions.map((tx) => {
                                    const isEditable = getTransactionEditable(tx);
                                    const isIncome = tx.type === 'income';

                                    return (
                                        <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-zinc-900/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                                                    <div className={`p-1.5 rounded-full ${isIncome ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                                        {isIncome ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                                                    </div>
                                                    {tx.description}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded text-xs font-medium">
                                                    {tx.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-gray-500 text-sm">{new Date(tx.date).toLocaleDateString()}</td>
                                            <td className="px-6 py-4">
                                                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${tx.division === 'Office' ? 'border-purple-200 text-purple-600 bg-purple-50' : 'border-blue-200 text-blue-600 bg-blue-50'}`}>
                                                    {tx.division}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 text-right font-bold ${isIncome ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}`}>
                                                {isIncome ? '+' : '-'}₹{Math.abs(tx.amount).toLocaleString()}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex items-center justify-center gap-2">
                                                    {isEditable ? (
                                                        <>
                                                            <button
                                                                onClick={() => handleEdit(tx)}
                                                                className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                                                                title="Edit (Available < 12h)"
                                                            >
                                                                <Pencil size={18} />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(tx.id)}
                                                                className="p-2 text-rose-500 hover:bg-rose-50 rounded-full transition-colors"
                                                                title="Delete (Available < 12h)"
                                                            >
                                                                <Trash2 size={18} />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <div className="group relative cursor-not-allowed">
                                                            <AlertCircle size={18} className="text-gray-300" />
                                                            <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-32 bg-gray-800 text-white text-xs p-2 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                                                                Read-only ({'>'} 12h)
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            {editingTx && (
                <TransactionModal
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setEditingTx(null);
                    }}
                    transactionToEdit={editingTx}
                />
            )}
        </div>
    );
};

export default Transactions;
