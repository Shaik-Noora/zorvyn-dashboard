import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';

export const SummaryCards = ({ balance, income, expenses }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-card border border-border p-5 rounded-xl shadow-sm flex items-center justify-between transition-transform hover:-translate-y-1 duration-300">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Balance</p>
          <p className="text-3xl font-bold">₹{balance.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center">
          <Wallet className="w-6 h-6 text-foreground" />
        </div>
      </div>
      
      <div className="bg-card border border-border p-5 rounded-xl shadow-sm flex items-center justify-between transition-transform hover:-translate-y-1 duration-300">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Income</p>
          <p className="text-3xl font-bold">₹{income.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
        </div>
      </div>

      <div className="bg-card border border-border p-5 rounded-xl shadow-sm flex items-center justify-between transition-transform hover:-translate-y-1 duration-300">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Expenses</p>
          <p className="text-3xl font-bold">₹{expenses.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
          <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
        </div>
      </div>
    </div>
  );
};
