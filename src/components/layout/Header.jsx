import React, { useState, useEffect } from 'react';
import { useFinanceStore } from '../../store/useFinanceStore';
import { Menu, Moon, Sun, Bell } from 'lucide-react';

export const Header = ({ toggleSidebar }) => {
  const { role, setRole } = useFinanceStore();
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 sticky top-0 z-10 transition-colors">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar} 
          className="p-2 hover:bg-accent rounded-md md:hidden"
        >
          <Menu className="w-5 h-5 text-muted-foreground" />
        </button>
        <h2 className="text-lg font-semibold hidden md:block">Financial Overview</h2>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value)}
          className="text-sm bg-accent text-accent-foreground border border-border rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer transition-colors"
        >
          <option value="viewer">Viewer Mode</option>
          <option value="admin">Admin Mode</option>
        </select>

        <div className="flex items-center gap-2 border-l border-border pl-3 md:pl-6 relative">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 hover:bg-accent rounded-full text-muted-foreground hover:text-foreground transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-accent rounded-full text-muted-foreground hover:text-foreground transition-colors hidden sm:block relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
            </button>
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-card border border-border rounded-xl shadow-lg py-1 z-50 animate-in fade-in zoom-in-95 duration-200">
                <div className="px-4 py-2 border-b border-border font-semibold text-sm">Notifications</div>
                <div className="px-4 py-6 text-sm text-center text-muted-foreground">
                  No new notifications at this time.
                </div>
              </div>
            )}
          </div>

          <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm ml-2 select-none shadow-sm shadow-foreground/10">
            Z
          </div>
        </div>
      </div>
    </header>
  );
};
