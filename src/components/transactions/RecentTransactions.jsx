import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Coffee, Fuel, ShoppingBag, Home, Zap, DollarSign, Briefcase } from 'lucide-react';

const getCategoryIcon = (category) => {
    const map = {
        Food: Coffee,
        Fuel: Fuel,
        Shopping: ShoppingBag,
        Rent: Home,
        Bills: Zap,
        Salary: DollarSign,
        Business: Briefcase,
    };
    return map[category] || ShoppingBag;
};

const RecentTransactions = ({ transactions }) => {
    if (transactions.length === 0) {
        return (
            <div className="text-center py-10 text-gray-400">
                No recent transactions found.
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {transactions.map((tx) => {
                const Icon = getCategoryIcon(tx.category);
                const isIncome = tx.type === 'income';

                return (
                    <div key={tx.id} className="flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-2xl border border-gray-50 dark:border-gray-700/50 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                            <div className={`p-3 rounded-xl ${isIncome ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600'}`}>
                                <Icon size={20} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900 dark:text-gray-100">{tx.category}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">{tx.description} • {new Date(tx.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className={`text-right ${isIncome ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}`}>
                            <span className="font-bold text-lg">
                                {isIncome ? '+' : '-'}₹{Math.abs(tx.amount).toLocaleString()}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default RecentTransactions;
