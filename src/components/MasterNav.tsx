import React from 'react';
import { useGlobalContext } from '../GlobalContext';
import type { ViewType } from '../GlobalContext';
import { Monitor, Smartphone, LayoutDashboard } from 'lucide-react';

const MasterNav: React.FC = () => {
  const { activeView, setActiveView } = useGlobalContext();

  const views: { id: ViewType; label: string; icon: React.ReactNode }[] = [
    { id: 'super-admin', label: 'Super Admin Portal', icon: <LayoutDashboard size={18} /> },
    { id: 'customer-website', label: 'Generated Website', icon: <Monitor size={18} /> },
    { id: 'mobile-crm', label: 'Mobile CRM App', icon: <Smartphone size={18} /> },
  ];

  return (
    <div className="bg-slate-900 text-slate-300 px-6 py-3 flex items-center justify-between shadow-md border-b border-slate-800 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-xl">
          L
        </div>
        <span className="font-semibold text-white tracking-wide">LeadAnchor Simulator</span>
      </div>

      <div className="flex bg-slate-800 p-1 rounded-lg">
        {views.map((view) => (
          <button
            key={view.id}
            onClick={() => setActiveView(view.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              activeView === view.id
                ? 'bg-slate-700 text-white shadow-sm'
                : 'hover:bg-slate-700/50 hover:text-white'
            }`}
          >
            {view.icon}
            {view.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MasterNav;
