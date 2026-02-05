import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Receipt, Wallet, PieChart, PlusCircle } from 'lucide-react';

const Sidebar = ({ onAddTransaction }) => {
    const navItems = [
        { path: '/', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/transactions', label: 'Transactions', icon: Receipt },
        { path: '/accounts', label: 'Accounts', icon: Wallet },
        { path: '/reports', label: 'Reports', icon: PieChart },
    ];

    return (
        <div className="w-64 bg-gray-900 min-h-screen text-white flex flex-col fixed left-0 top-0 hidden md:flex">
            <div className="p-6 border-b border-gray-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                    MoneyMgr
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                ? 'bg-blue-600 shadow-lg shadow-blue-900/50 text-white'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <button
                    onClick={onAddTransaction}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-3 px-4 rounded-xl shadow-lg shadow-emerald-900/20 transition-all active:scale-95"
                >
                    <PlusCircle size={20} />
                    <span className="font-bold">Add New</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
