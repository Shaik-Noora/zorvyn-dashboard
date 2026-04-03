import React from 'react';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { TransactionsSection } from './components/transactions/TransactionsSection';
import { InsightsSection } from './components/insights/InsightsSection';
import { useFinanceStore } from './store/useFinanceStore';

function App() {
  const { activeTab } = useFinanceStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <DashboardOverview />;
      case 'Transactions':
        return <div className="mt-2"><TransactionsSection /></div>;
      case 'Insights':
        return <div className="mt-2"><InsightsSection /></div>;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 text-center border border-dashed border-border rounded-xl bg-card">
            <h2 className="text-xl font-semibold mb-2">{activeTab}</h2>
            <p className="text-muted-foreground">This section is currently under construction.</p>
          </div>
        );
    }
  };

  return (
    <DashboardLayout>
      {renderContent()}
    </DashboardLayout>
  );
}

export default App;
