import React, { useState } from 'react';
import { X, ArrowRight, Wallet } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

const TransferModal = ({ isOpen, onClose }) => {
    const { accounts, transferMoney } = useFinance();
    const [formData, setFormData] = useState({
        fromAccountId: '',
        toAccountId: '',
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
    });

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.fromAccountId || !formData.toAccountId || !formData.amount) return;
        if (formData.fromAccountId === formData.toAccountId) {
            alert("Source and Destination accounts cannot be the same.");
            return;
        }

        transferMoney(
            formData.fromAccountId,
            formData.toAccountId,
            formData.amount,
            formData.date,
            formData.description
        );
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-zinc-800 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
                    <h2 className="text-xl font-bold dark:text-gray-100">Transfer Funds</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase">From</label>
                            <select
                                value={formData.fromAccountId}
                                onChange={e => setFormData({ ...formData, fromAccountId: e.target.value })}
                                className="w-full p-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                                required
                            >
                                <option value="">Select Account</option>
                                {accounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>{acc.name} (₹{acc.balance})</option>
                                ))}
                            </select>
                        </div>
                        <ArrowRight className="text-gray-400 mt-5" />
                        <div className="flex-1">
                            <label className="block text-xs font-semibold text-gray-400 mb-1 uppercase">To</label>
                            <select
                                value={formData.toAccountId}
                                onChange={e => setFormData({ ...formData, toAccountId: e.target.value })}
                                className="w-full p-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                                required
                            >
                                <option value="">Select Account</option>
                                {accounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>{acc.name} (₹{acc.balance})</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Amount</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-gray-400">₹</span>
                            <input
                                type="number"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                className="w-full pl-10 pr-4 py-3 text-xl font-bold bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                                placeholder="0.00"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Date</label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={e => setFormData({ ...formData, date: e.target.value })}
                            className="w-full p-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-500 mb-1">Note (Optional)</label>
                        <input
                            type="text"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            className="w-full p-3 bg-gray-50 dark:bg-zinc-900/50 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                            placeholder="Reason for transfer"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-4 mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 transition-transform active:scale-95"
                    >
                        Transfer Funds
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TransferModal;
