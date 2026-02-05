import React, { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import SummaryCards from '../components/dashboard/SummaryCards';
import { IncomeExpenseChart, ExpensePieChart } from '../components/dashboard/FinancialCharts';
import RecentTransactions from '../components/transactions/RecentTransactions';
import { ChevronDown, Calendar } from 'lucide-react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, startOfYear, endOfYear, isWithinInterval, parseISO } from 'date-fns';

const Dashboard = () => {
    const { transactions, accounts } = useFinance();
    const [timeframe, setTimeframe] = useState('monthly'); // monthly, weekly, yearly

    // Calculate Total Balance (from accounts)
    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

    // Filter transactions based on timeframe
    const filteredTransactions = useMemo(() => {
        const now = new Date();
        let start, end;

        switch (timeframe) {
            case 'weekly':
                start = startOfWeek(now);
                end = endOfWeek(now);
                break;
            case 'yearly':
                start = startOfYear(now);
                end = endOfYear(now);
                break;
            case 'monthly':
            default:
                start = startOfMonth(now);
                end = endOfMonth(now);
                break;
        }

        return transactions.filter(t => {
            const date = parseISO(t.date); // Use the user-selected date
            return isWithinInterval(date, { start, end });
        });
    }, [transactions, timeframe]);

    // Calculate Income/Expense
    const { income, expense } = useMemo(() => {
        return filteredTransactions.reduce((acc, t) => {
            if (t.type === 'income') acc.income += t.amount;
            else if (t.type === 'expense') acc.expense += t.amount;
            return acc;
        }, { income: 0, expense: 0 });
    }, [filteredTransactions]);

    // Prepare Chart Data (Example: Last 5 months/weeks? Or Breakdown by day?)
    // For simplicity: Breakdown by Category (Pie) and Income/Expense Total (Bar - Single bar or Breakdown?)
    // Request: "Summary charts (bar/pie)".
    // Bar Chart: Comparison of Income vs Expense (maybe just two bars?) OR over time within period?
    // Let's do breakdown by day for Monthly/Weekly, breakdown by month for Yearly.
    // For MVP: Simple Income vs Expense

    const chartData = [
        { name: 'Total', income, expense }
    ];

    // Pie Chart Data
    const categoryData = useMemo(() => {
        const expenseTx = filteredTransactions.filter(t => t.type === 'expense');
        const grouped = expenseTx.reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
        }, {});

        return Object.keys(grouped).map(k => ({ name: k, value: grouped[k] }));
    }, [filteredTransactions]);

    return (
        <div className="space-y-8">
            {/* Header & Filter */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold dark:text-white">Dashboard</h2>
                    <p className="text-gray-500 dark:text-gray-400">Overview of your finances</p>
                </div>

                <div className="relative">
                    <select
                        value={timeframe}
                        onChange={(e) => setTimeframe(e.target.value)}
                        className="appearance-none bg-white dark:bg-zinc-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 py-2 pl-4 pr-10 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="weekly">This Week</option>
                        <option value="monthly">This Month</option>
                        <option value="yearly">This Year</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
            </div>

            {/* Summary Cards */}
            <SummaryCards totalBalance={totalBalance} income={income} expense={expense} />

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-6 dark:text-white">Income vs Expense</h3>
                    <IncomeExpenseChart data={chartData} />
                </div>
                <div className="bg-white dark:bg-zinc-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="text-lg font-bold mb-6 dark:text-white">Expense by Category</h3>
                    {categoryData.length > 0 ? (
                        <ExpensePieChart data={categoryData} />
                    ) : (
                        <div className="h-64 flex items-center justify-center text-gray-400">No expense data</div>
                    )}
                </div>
            </div>

            {/* Recent Transactions */}
            <div>
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold dark:text-white">Recent Transactions</h3>
                    <button className="text-blue-500 font-medium hover:text-blue-600">View All</button>
                </div>
                <RecentTransactions transactions={transactions.slice(0, 5)} />
            </div>
        </div>
    );
};

export default Dashboard;
