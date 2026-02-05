import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

const DEFAULT_ACCOUNTS = [
    { id: 'acc_cash', name: 'Cash', type: 'Cash', balance: 0 },
    { id: 'acc_bank', name: 'Bank Account', type: 'Bank', balance: 0 },
    { id: 'acc_wallet', name: 'Wallet', type: 'Mobile Wallet', balance: 0 },
];

const DEFAULT_CATEGORIES = [
    'Salary', 'Freelance', 'Business', // Income
    'Food', 'Fuel', 'Movie', 'Loan', 'Medical', 'Shopping', 'Travel', 'Bills', 'Rent' // Expense
];

export const FinanceProvider = ({ children }) => {
    // State initialization with lazy loading from localStorage
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('mm_transactions');
        return saved ? JSON.parse(saved) : [];
    });

    const [accounts, setAccounts] = useState(() => {
        const saved = localStorage.getItem('mm_accounts');
        return saved ? JSON.parse(saved) : DEFAULT_ACCOUNTS;
    });

    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem('mm_categories');
        return saved ? JSON.parse(saved) : DEFAULT_CATEGORIES;
    });

    // Persistence
    useEffect(() => {
        localStorage.setItem('mm_transactions', JSON.stringify(transactions));
    }, [transactions]);

    useEffect(() => {
        localStorage.setItem('mm_accounts', JSON.stringify(accounts));
    }, [accounts]);

    useEffect(() => {
        localStorage.setItem('mm_categories', JSON.stringify(categories));
    }, [categories]);

    // Actions
    const addTransaction = (transaction) => {
        const newTx = {
            id: uuidv4(),
            createdAt: new Date().toISOString(), // creation time for 12h rule
            date: transaction.date || new Date().toISOString(), // user selected date
            ...transaction
        };

        setTransactions(prev => [newTx, ...prev]);

        // Update account balance
        updateAccountBalance(transaction.accountId, transaction.amount, transaction.type);
    };

    const updateAccountBalance = (accountId, amount, type) => {
        setAccounts(prev => prev.map(acc => {
            if (acc.id === accountId) {
                const value = parseFloat(amount);
                const newBalance = type === 'income' ? acc.balance + value : acc.balance - value;
                return { ...acc, balance: newBalance };
            }
            return acc;
        }));
    };

    const editTransaction = (id, updatedData) => {
        // 12h restriction check should handle in UI or here?
        // Let's enforce here for safety, but UI should also disable.
        const txIndex = transactions.findIndex(t => t.id === id);
        if (txIndex === -1) return;

        const oldTx = transactions[txIndex];

        // Revert old balance
        // Note: If account changed, this is complex. For mvp assume account doesn't change or handle it.
        // Simplifying: reverse old effect, apply new effect.

        // Reverse old
        updateAccountBalance(oldTx.accountId, oldTx.amount, oldTx.type === 'income' ? 'expense' : 'income'); // invert type to reverse

        // Apply new
        updateAccountBalance(updatedData.accountId, updatedData.amount, updatedData.type);

        const updatedTx = { ...oldTx, ...updatedData };
        setTransactions(prev => {
            const newTx = [...prev];
            newTx[txIndex] = updatedTx;
            return newTx;
        });
    };

    const deleteTransaction = (id) => {
        const tx = transactions.find(t => t.id === id);
        if (!tx) return;

        // Reverse balance
        updateAccountBalance(tx.accountId, tx.amount, tx.type === 'income' ? 'expense' : 'income');

        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const transferMoney = (fromAccountId, toAccountId, amount, date, description) => {
        const value = parseFloat(amount);
        if (isNaN(value) || value <= 0) return;

        // Create two transactions? Or a special transfer type?
        // Requirement says "Maintain transfer history". 
        // Usually transfers are pairs of transactions or a special record.
        // Let's create two transactions: Expense from Source, Income to Dest, linked or marked as transfer.

        const transferId = uuidv4();
        const timestamp = new Date().toISOString();

        const debitTx = {
            id: uuidv4(),
            transferId,
            type: 'expense',
            accountId: fromAccountId,
            amount: value,
            category: 'Transfer',
            division: 'Personal', // Transfers usually personal?
            description: `Transfer to ${accounts.find(a => a.id === toAccountId)?.name || 'Account'} - ${description}`,
            date: date || timestamp,
            createdAt: timestamp,
            isTransfer: true
        };

        const creditTx = {
            id: uuidv4(),
            transferId,
            type: 'income',
            accountId: toAccountId,
            amount: value,
            category: 'Transfer',
            division: 'Personal',
            description: `Transfer from ${accounts.find(a => a.id === fromAccountId)?.name || 'Account'} - ${description}`,
            date: date || timestamp,
            createdAt: timestamp,
            isTransfer: true
        };

        setTransactions(prev => [debitTx, creditTx, ...prev]);

        // Update balances
        setAccounts(prev => prev.map(acc => {
            if (acc.id === fromAccountId) return { ...acc, balance: acc.balance - value };
            if (acc.id === toAccountId) return { ...acc, balance: acc.balance + value };
            return acc;
        }));
    };

    const getTransactionEditable = (tx) => {
        const created = new Date(tx.createdAt).getTime();
        const now = new Date().getTime();
        const hoursDiff = (now - created) / (1000 * 60 * 60);
        return hoursDiff <= 12;
    };

    return (
        <FinanceContext.Provider value={{
            transactions,
            accounts,
            categories,
            addTransaction,
            editTransaction,
            deleteTransaction,
            transferMoney,
            getTransactionEditable
        }}>
            {children}
        </FinanceContext.Provider>
    );
};
