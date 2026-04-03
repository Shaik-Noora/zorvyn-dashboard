import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';

export const useFinanceStore = create(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: 'viewer', // roles: 'viewer' | 'admin'
      activeTab: 'Dashboard',
      
      setActiveTab: (tab) => set({ activeTab: tab }),
      setRole: (role) => set({ role }),
      
      addTransaction: (transaction) => set((state) => ({
        transactions: [transaction, ...state.transactions]
      })),
      
      editTransaction: (id, updatedTx) => set((state) => ({
        transactions: state.transactions.map((tx) => 
          tx.id === id ? { ...tx, ...updatedTx } : tx
        )
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((tx) => tx.id !== id)
      })),
      
      resetData: () => set({ transactions: mockTransactions })
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
