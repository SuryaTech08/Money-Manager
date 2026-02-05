import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { ExpensePieChart } from '../components/dashboard/FinancialCharts';

const Reports = () => {
    const { transactions } = useFinance();

    // Aggregate data by category
    const categorySummary = useMemo(() => {
        const expenseTx = transactions.filter(t => t.type === 'expense');
        const grouped = expenseTx.reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
        }, {});

        // Convert to array and sort by value desc
        return Object.entries(grouped)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);
    }, [transactions]);

    const totalExpense = categorySummary.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold dark:text-white">Financial Reports</h2>
                <p className="text-gray-500 dark:text-gray-400">Detailed breakdown of your spending</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Chart */}
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-6 dark:text-white">Expense by Category</h3>
                    {categorySummary.length > 0 ? (
                        <div className="flex flex-col items-center">
                            <ExpensePieChart data={categorySummary} />
                            <div className="mt-4 text-center">
                                <p className="text-gray-500">Total Expenses</p>
                                <p className="text-2xl font-bold dark:text-white">₹{totalExpense.toLocaleString()}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="h-64 flex items-center justify-center text-gray-400">No expense data available</div>
                    )}
                </div>

                {/* List Breakdown */}
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-6 dark:text-white">Category Breakdown</h3>
                    <div className="space-y-4">
                        {categorySummary.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">No data found</div>
                        ) : (
                            categorySummary.map((item) => {
                                const percentage = ((item.value / totalExpense) * 100).toFixed(1);
                                return (
                                    <div key={item.name} className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-1">
                                                <span className="font-medium dark:text-gray-200">{item.name}</span>
                                                <span className="text-gray-500 text-sm">{percentage}%</span>
                                            </div>
                                            <div className="w-full bg-gray-100 dark:bg-zinc-700 rounded-full h-2">
                                                <div
                                                    className="bg-blue-500 h-2 rounded-full"
                                                    style={{ width: `${percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                        <div className="ml-4 font-bold dark:text-white">
                                            ₹{item.value.toLocaleString()}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
