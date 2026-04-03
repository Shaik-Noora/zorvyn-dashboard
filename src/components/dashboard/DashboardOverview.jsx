import React, { useMemo } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { SummaryCards } from './SummaryCards';
import { BalanceChart } from './BalanceChart';
import { SpendingChart } from './SpendingChart';
import { TransactionsSection } from '../transactions/TransactionsSection';
import { InsightsSection } from '../insights/InsightsSection';

export const DashboardOverview = () => {
  const { transactions } = useFinanceStore();

  const { balance, income, expenses } = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') {
          acc.income += curr.amount;
          acc.balance += curr.amount;
        } else {
          acc.expenses += curr.amount;
          acc.balance -= curr.amount;
        }
        return acc;
      },
      { balance: 0, income: 0, expenses: 0 }
    );
  }, [transactions]);

  // Generate spending data for pie chart
  const spendingData = useMemo(() => {
    const expensesList = transactions.filter(t => t.type === 'expense');
    const categoryMap = expensesList.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    return Object.entries(categoryMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  // Generate balance trend for area chart
  const balanceData = useMemo(() => {
    // Sort transactions by date ascending
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    let currentBalance = 0;
    
    // Group by date to simplify chart
    const dailyMap = {};
    
    sorted.forEach((t) => {
      currentBalance += t.type === 'income' ? t.amount : -t.amount;
      dailyMap[t.date] = currentBalance;
    });

    return Object.keys(dailyMap).sort().map((date) => ({
      date: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      balance: dailyMap[date]
    }));
  }, [transactions]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-muted-foreground mt-1">Here's a summary of your financial status.</p>
        </div>
      </div>

      <SummaryCards balance={balance} income={income} expenses={expenses} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BalanceChart data={balanceData} />
        </div>
        <div className="lg:col-span-1">
          <SpendingChart data={spendingData} />
        </div>
      </div>
      
      <div className="pt-4">
        <InsightsSection />
      </div>

      <div className="pt-4">
        <TransactionsSection />
      </div>
    </div>
  );
};
