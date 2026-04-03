import React, { useState } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { TransactionList } from './TransactionList';
import { TransactionForm } from './TransactionForm';
import { Plus } from 'lucide-react';

export const TransactionsSection = () => {
  const { role } = useFinanceStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const handleEdit = (tx) => {
    setEditingTransaction(tx);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <div className="space-y-6 bg-card border border-border rounded-xl shadow-sm p-6 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Recent Transactions</h2>
          <p className="text-sm text-muted-foreground mt-1">Review and manage your latest financial activities.</p>
        </div>
        
        {role === 'admin' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-foreground text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors shadow-sm whitespace-nowrap w-fit shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Transaction
          </button>
        )}
      </div>

      <TransactionList onEdit={handleEdit} />

      {isModalOpen && (
        <TransactionForm 
          onClose={handleClose} 
          transaction={editingTransaction} 
        />
      )}
    </div>
  );
};
