import React from 'react';
import { Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

const SummaryCards = ({ transactions, timeframe }) => {
    // Calculate totals based on filtered transactions
    // However, "Total Balance" usually implies current money in hand (all time).
    // "Income" and "Expense" are periodic.

    // Calculate All-Time Balance (from account balances or all transactions?)
    // Using account balances is more accurate for "Money in hand".
    // But here we might want to show "Net" for the period?
    // Let's show:
    // 1. Total Balance (Sum of all accounts)
    // 2. Income (in selected timeframe)
    // 3. Expense (in selected timeframe)

    // Actually, let's rely on props. We expect 'transactions' to be ALREADY filtered by timeframe 
    // OR we filter here. Better: Parent filters transactions, but we also need 'Total Balance' which is global.
    // Let's assume parent passes 'filteredTransactions' and 'totalBalance'.

    // Wait, if I change logic, I should do it in Dashboard.jsx.
    // For now let's just make this a presentational component receiving values.

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card
                title="Total Balance"
                amount={0} // Placeholder, logic in parent
                icon={Wallet}
                color="bg-blue-500"
                type="balance"
            />
            <Card
                title="Income"
                amount={0}
                icon={ArrowUpCircle}
                color="bg-emerald-500"
                type="income"
            />
            <Card
                title="Expense"
                amount={0}
                icon={ArrowDownCircle}
                color="bg-rose-500"
                type="expense"
            />
        </div>
    );
};

// Re-writing to accept values directly
const SummaryCardsWithValues = ({ totalBalance, income, expense }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Wallet size={100} />
                </div>
                <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-white/20 rounded-full">
                            <Wallet size={24} />
                        </div>
                        <span className="font-medium text-blue-100">Total Balance</span>
                    </div>
                    <h3 className="text-3xl font-bold">₹{totalBalance.toLocaleString()}</h3>
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-6 opacity-30 group-hover:scale-110 transition-transform">
                    <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-full text-emerald-500">
                        <ArrowUpCircle size={32} />
                    </div>
                </div>
                <div>
                    <span className="text-gray-500 dark:text-gray-400 font-medium">Income</span>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">₹{income.toLocaleString()}</h3>
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
                <div className="absolute right-0 top-0 p-6 opacity-30 group-hover:scale-110 transition-transform">
                    <div className="bg-rose-100 dark:bg-rose-900/30 p-3 rounded-full text-rose-500">
                        <ArrowDownCircle size={32} />
                    </div>
                </div>
                <div>
                    <span className="text-gray-500 dark:text-gray-400 font-medium">Expense</span>
                    <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">₹{expense.toLocaleString()}</h3>
                </div>
            </div>
        </div>
    );
};

export default SummaryCardsWithValues;
