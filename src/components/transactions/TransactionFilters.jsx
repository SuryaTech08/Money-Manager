import React from 'react';
import { Filter, Calendar } from 'lucide-react';

const TransactionFilters = ({ filters, onChange, categories }) => {
    const handleChange = (key, value) => {
        onChange({ ...filters, [key]: value });
    };

    return (
        <div className="bg-white dark:bg-zinc-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row gap-4 items-center">
            <div className="flex items-center gap-2 text-gray-500 font-medium">
                <Filter size={20} />
                <span>Filters</span>
            </div>

            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Division Filter */}
                <select
                    value={filters.division}
                    onChange={(e) => handleChange('division', e.target.value)}
                    className="appearance-none bg-gray-50 dark:bg-zinc-700/50 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="All">All Divisions</option>
                    <option value="Personal">Personal</option>
                    <option value="Office">Office</option>
                </select>

                {/* Category Filter */}
                <select
                    value={filters.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    className="appearance-none bg-gray-50 dark:bg-zinc-700/50 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="All">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>

                {/* Start Date */}
                <div className="relative">
                    <input
                        type="date"
                        value={filters.startDate}
                        onChange={(e) => handleChange('startDate', e.target.value)}
                        className="w-full bg-gray-50 dark:bg-zinc-700/50 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Start Date"
                    />
                </div>

                {/* End Date */}
                <div className="relative">
                    <input
                        type="date"
                        value={filters.endDate}
                        onChange={(e) => handleChange('endDate', e.target.value)}
                        className="w-full bg-gray-50 dark:bg-zinc-700/50 border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="End Date"
                    />
                </div>
            </div>

            {(filters.division !== 'All' || filters.category !== 'All' || filters.startDate || filters.endDate) && (
                <button
                    onClick={() => onChange({ division: 'All', category: 'All', startDate: '', endDate: '' })}
                    className="text-sm text-red-500 hover:text-red-700 font-medium px-2"
                >
                    Clear
                </button>
            )}
        </div>
    );
};

export default TransactionFilters;
