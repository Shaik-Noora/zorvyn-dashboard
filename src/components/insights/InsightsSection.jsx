import React, { useMemo } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Lightbulb, TrendingDown, TrendingUp, AlertCircle } from 'lucide-react';

export const InsightsSection = () => {
  const { transactions } = useFinanceStore();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const income = transactions.filter(t => t.type === 'income');
    
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
    
    // Highest category
    const categoryMap = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});
    
    let highestCat = { name: 'None', amount: 0 };
    for (const [name, amount] of Object.entries(categoryMap)) {
      if (amount > highestCat.amount) highestCat = { name, amount };
    }

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : (totalExpenses > 0 ? -100 : 0);

    const insightsList = [];
    
    if (highestCat.amount > 0) {
      insightsList.push({
        id: 1,
        title: 'Top Expense Category',
        description: `You spent the most on ${highestCat.name} (₹${highestCat.amount.toLocaleString(undefined, {minimumFractionDigits: 2})}). Consider reviewing this category to increase savings.`,
        icon: TrendingDown,
        color: 'text-red-600 dark:text-red-400',
        bgColor: 'bg-red-500/10'
      });
    }

    if (savingsRate >= 20) {
      insightsList.push({
        id: 2,
        title: 'Great Savings Rate',
        description: `Your savings rate is ${savingsRate.toFixed(1)}%. This is an excellent indicator of financial health!`,
        icon: TrendingUp,
        color: 'text-green-600 dark:text-green-400',
        bgColor: 'bg-green-500/10'
      });
    } else if (savingsRate > 0) {
      insightsList.push({
        id: 3,
        title: 'Positive Cash Flow',
        description: `You are saving ${savingsRate.toFixed(1)}% of your income. Look for ways to boost this above 20%.`,
        icon: Lightbulb,
        color: 'text-blue-600 dark:text-blue-400',
        bgColor: 'bg-blue-500/10'
      });
    } else if (savingsRate < 0) {
      insightsList.push({
        id: 4,
        title: 'Negative Cash Flow Warning',
        description: `Your expenses currently exceed your income. Please review your spending to restore balance.`,
        icon: AlertCircle,
        color: 'text-amber-600 dark:text-amber-400',
        bgColor: 'bg-amber-500/10'
      });
    }

    return insightsList;
  }, [transactions]);

  if (transactions.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-xl shadow-sm p-6 mt-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight">AI Insights</h2>
        <p className="text-sm text-muted-foreground mt-1">Smart observations based on your financial habits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight) => (
          <div key={insight.id} className="flex gap-4 p-4 rounded-xl border border-border bg-background hover:bg-muted/30 transition-colors shadow-sm">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${insight.bgColor}`}>
              <insight.icon className={`w-5 h-5 ${insight.color}`} />
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-1">{insight.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {insight.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
