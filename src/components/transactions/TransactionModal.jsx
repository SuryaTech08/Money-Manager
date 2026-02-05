import React, { useState, useEffect } from 'react';
import { X, Calendar, Wallet, Tag, AlignLeft } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

const TransactionModal = ({ isOpen, onClose, transactionToEdit = null }) => {
    const { accounts, categories, addTransaction, editTransaction } = useFinance();
    const [activeTab, setActiveTab] = useState('expense');

    const [formData, setFormData] = useState({
        amount: '',
        date: new Date().toISOString().split('T')[0],
        description: '',
        category: '',
        accountId: '',
        division: 'Personal',
    });

    useEffect(() => {
        if (transactionToEdit) {
            setActiveTab(transactionToEdit.type);
            setFormData({
                amount: transactionToEdit.amount,
                date: transactionToEdit.date.split('T')[0],
                description: transactionToEdit.description,
                category: transactionToEdit.category,
                accountId: transactionToEdit.accountId,
                division: transactionToEdit.division || 'Personal',
            });
        } else {
            // Reset form
            setFormData({
                amount: '',
                date: new Date().toISOString().split('T')[0],
                description: '',
                category: '',
                accountId: accounts[0]?.id || '',
                division: 'Personal',
            });
            setActiveTab('expense');
        }
    }, [transactionToEdit, isOpen, accounts]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.amount || !formData.accountId || !formData.category) return;

        const data = {
            ...formData,
            amount: parseFloat(formData.amount),
            type: activeTab,
        };

        if (transactionToEdit) {
            editTransaction(transactionToEdit.id, data);
        } else {
            addTransaction(data);
        }
        onClose();
    };

    // Filter categories based on type (simple logic for now, or split categories in context)
    // Context provides simple list. We might want to split them or just show all?
    // User request: "Category selection: Fuel, Movie... (editable list)".
    // Context has specific lists. Let's assume some are income, some expense.
    // Actually context has a single list. Let's filter in UI or just show all.
    // For better UX, let's partition them hardcoded or improve context later.
    // Context default categories: Salary (Income), others are Expense.

    const incomeCategories = ['Salary', 'Freelance', 'Business', 'Interest', 'Other'];
    const expenseCategories = categories.filter(c => !incomeCategories.includes(c));
    const displayedCategories = activeTab === 'income' ? incomeCategories : expenseCategories;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-zinc-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
                    <h2 className="text-2xl font-bold dark:text-gray-100">
                        {transactionToEdit ? 'Edit Transaction' : 'New Transaction'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex p-2 bg-gray-50 dark:bg-zinc-900/50 m-6 mb-0 rounded-2xl">
                    <button
                        onClick={() => setActiveTab('income')}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all ${activeTab === 'income'
                                ? 'bg-emerald-500 text-white shadow-lg'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                            }`}
                    >
                        Income
                    </button>
                    <button
                        onClick={() => setActiveTab('expense')}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all ${activeTab === 'expense'
                                ? 'bg-rose-500 text-white shadow-lg'
                                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                            }`}
                    >
                        Expense
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 pt-4 space-y-5 overflow-y-auto flex-1">
                    {/* Amount */}
                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-400">₹</span>
                            <input
                                type="number"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                className="w-full pl-10 pr-4 py-4 text-2xl font-bold bg-gray-50 dark:bg-zinc-900/50 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
                                placeholder="0.00"
                                autoFocus
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Date</label>
                            <div className="relative">
                                <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="date"
                                    value={formData.date}
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                                    required
                                />
                            </div>
                        </div>

                        {/* Division */}
                        <div>
                            <label className="block text-sm font-medium text-gray-500 mb-1">Division</label>
                            <div className="relative">
                                <Tag size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                                <select
                                    value={formData.division}
                                    onChange={e => setFormData({ ...formData, division: e.target.value })}
                                    className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none appearance-none dark:text-white"
                                >
                                    <option value="Personal">Personal</option>
                                    <option value="Office">Office</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Account */}
                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Account</label>
                        <div className="relative">
                            <Wallet size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <select
                                value={formData.accountId}
                                onChange={e => setFormData({ ...formData, accountId: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none appearance-none dark:text-white"
                                required
                            >
                                {accounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>{acc.name} (₹{acc.balance})</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Category</label>
                        <div className="grid grid-cols-3 gap-2">
                            {displayedCategories.map(cat => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, category: cat })}
                                    className={`py-2 px-1 text-sm rounded-lg border transition-all truncate ${formData.category === cat
                                            ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300'
                                            : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Description</label>
                        <div className="relative">
                            <AlignLeft size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                                placeholder="What is this for?"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`w-full py-4 text-white font-bold rounded-2xl shadow-lg transition-transform active:scale-95 ${activeTab === 'income'
                                ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30'
                                : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/30'
                            }`}
                    >
                        {transactionToEdit ? 'Update Transaction' : 'Add Transaction'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TransactionModal;
