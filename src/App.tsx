import React from 'react';
import { GlobalProvider, useGlobalContext } from './GlobalContext';
import MasterNav from './components/MasterNav';
import SuperAdminPortal from './views/SuperAdminPortal';
import GeneratedWebsiteView from './views/GeneratedWebsiteView';
import MobileCRMApp from './views/MobileCRMApp';
import TelnyxSimulator from './components/TelnyxSimulator';

const AppContent: React.FC = () => {
  const { activeView } = useGlobalContext();

  return (
    <div className="flex flex-row h-screen w-screen overflow-hidden bg-slate-900">
      {/* LEFT PANEL (35% Width) */}
      <div className="w-[35%] min-w-[320px] max-w-[500px] h-full z-20 shadow-2xl relative">
        <TelnyxSimulator />
      </div>

      {/* RIGHT PANEL (65% Width) */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        <MasterNav />
        <main className="flex-1 overflow-hidden relative">
          {activeView === 'super-admin' && <SuperAdminPortal />}
          {activeView === 'customer-website' && <GeneratedWebsiteView />}
          {activeView === 'mobile-crm' && <MobileCRMApp />}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <GlobalProvider>
      <AppContent />
    </GlobalProvider>
  );
};

export default App;
