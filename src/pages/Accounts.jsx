import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import TransferModal from '../components/accounts/TransferModal';
import { Plus, ArrowRightLeft, CreditCard, Banknote, Wallet } from 'lucide-react';

// Helper to get icon based on account type name
const getAccountIcon = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('bank')) return CreditCard;
    if (lower.includes('wallet')) return Wallet;
    return Banknote;
};

const Accounts = () => {
    const { accounts } = useFinance();
    const [isTransferOpen, setIsTransferOpen] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold dark:text-white">Accounts</h2>
                    <p className="text-gray-500 dark:text-gray-400">Manage your bank accounts and wallets</p>
                </div>
                <button
                    onClick={() => setIsTransferOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-blue-500/30 transition-colors"
                >
                    <ArrowRightLeft size={18} />
                    Transfer
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts.map((acc) => {
                    const Icon = getAccountIcon(acc.name);
                    return (
                        <div key={acc.id} className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
                            <div className="absolute right-0 top-0 p-6 opacity-5 dark:opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
                                <Icon size={120} />
                            </div>

                            <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                                <div className="flex items-start justify-between">
                                    <div className="p-3 bg-gray-100 dark:bg-zinc-700/50 rounded-2xl">
                                        <Icon size={24} className="text-gray-600 dark:text-gray-300" />
                                    </div>
                                    <span className="bg-gray-100 dark:bg-zinc-700/50 px-3 py-1 rounded-full text-xs font-semibold text-gray-500 dark:text-gray-400">
                                        {acc.type}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-gray-500 dark:text-gray-400 font-medium mb-1">{acc.name}</h3>
                                    <p className="text-3xl font-bold dark:text-white">₹{acc.balance.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Add Account Placeholder (Optional) */}
                <button className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl p-6 flex flex-col items-center justify-center text-gray-400 gap-3 hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all group">
                    <div className="p-4 bg-gray-100 dark:bg-zinc-800 rounded-full group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                        <Plus size={24} className="group-hover:text-blue-500" />
                    </div>
                    <span className="font-medium group-hover:text-blue-500">Add New Account</span>
                </button>
            </div>

            <TransferModal isOpen={isTransferOpen} onClose={() => setIsTransferOpen(false)} />
        </div>
    );
};

export default Accounts;
