import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu, X, Plus } from 'lucide-react';

const Layout = ({ children, onAddTransaction }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-zinc-900 dark:text-gray-100 flex">
            {/* Sidebar for Desktop */}
            <Sidebar onAddTransaction={onAddTransaction} />

            {/* Main Content */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen w-full">
                {/* Mobile Header */}
                <header className="md:hidden bg-gray-900 text-white p-4 flex items-center justify-between sticky top-0 z-20 shadow-md">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                        MoneyMgr
                    </h1>
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </header>

                {/* Mobile Sidebar Overlay */}
                {mobileMenuOpen && (
                    <div className="fixed inset-0 z-10 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
                        <div className="w-64 h-full bg-gray-900 p-4" onClick={e => e.stopPropagation()}>
                            <Sidebar onAddTransaction={() => {
                                onAddTransaction();
                                setMobileMenuOpen(false);
                            }} />
                        </div>
                    </div>
                )}

                {/* Page Content */}
                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    {children}
                </main>

                {/* Mobile FAB */}
                <button
                    onClick={onAddTransaction}
                    className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-500/30 z-30 active:scale-90 transition-transform"
                >
                    <Plus size={28} />
                </button>
            </div>
        </div>
    );
};

export default Layout;
