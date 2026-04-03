import React from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { LayoutDashboard, Receipt, PieChart, Wallet, CreditCard, X } from 'lucide-react';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const { activeTab, setActiveTab } = useFinanceStore();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Transactions', icon: Receipt },
    { name: 'Budgets', icon: Wallet },
    { name: 'Cards', icon: CreditCard },
    { name: 'Insights', icon: PieChart },
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-20 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar container */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-30 w-64 bg-card border-r border-border
        transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full md:translate-x-0 md:shadow-none'}
      `}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-foreground flex items-center justify-center shadow-md shadow-foreground/20">
              <Wallet className="w-4 h-4 text-background" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground">Zorvyn</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="md:hidden p-1.5 hover:bg-accent text-muted-foreground hover:text-foreground rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-3 mt-2">Menu</div>
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActiveTab(item.name);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.name 
                  ? 'bg-foreground text-background shadow-md shadow-foreground/10' 
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </button>
          ))}
        </nav>
        
        <div className="p-5 border-t border-border mt-auto">
          <div className="bg-gradient-to-br from-accent to-accent/50 rounded-2xl p-4 text-center border border-border/50 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-foreground opacity-5 rounded-full blur-xl"></div>
            <p className="text-sm font-semibold text-foreground mb-1 relative z-10">Pro Features</p>
            <p className="text-xs text-muted-foreground mb-4 relative z-10">Unlock all insights & reports</p>
            <button className="w-full text-xs bg-foreground text-background py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity shadow-sm relative z-10">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
