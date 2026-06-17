import React, { useState } from 'react';
import { useGlobalContext } from '../GlobalContext';
import { Bell, Search, MessageSquare, Phone, Home, Users, AlertTriangle, ChevronRight, X, PhoneOff, CheckCircle2, User } from 'lucide-react';

type Tab = 'inbox' | 'kanban' | 'settings';

const MobileCRMApp: React.FC = () => {
  const { 
    businessDetails, callState, customerPhone, 
    ghostLeadNotification, interactions, pipelineDeals, advanceDealStage,
    simulateAgentAnswer, simulateHangup
  } = useGlobalContext();
  
  const name = businessDetails?.companyName || 'Mike\'s Plumbing';
  const [activeTab, setActiveTab] = useState<Tab>('inbox');
  const [selectedInteraction, setSelectedInteraction] = useState<any>(null);

  return (
    <div className="flex-1 w-full h-full bg-slate-100 flex items-center justify-center p-8 overflow-hidden relative">
      
      {/* Ghost Lead Toast Notification */}
      {ghostLeadNotification && (
        <div className="absolute top-10 right-10 bg-red-600 text-white px-6 py-4 rounded-xl shadow-2xl font-bold flex items-center gap-3 z-50 animate-in slide-in-from-top-4 fade-in">
          <AlertTriangle size={24} />
          {ghostLeadNotification}
        </div>
      )}

      {/* Mobile Device Frame Mockup */}
      <div className="w-[375px] h-[812px] bg-white rounded-[3rem] shadow-2xl border-[12px] border-slate-900 overflow-hidden relative flex flex-col shrink-0">
        
        {/* iOS Notch Mockup */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-slate-900 rounded-b-3xl z-20"></div>

        {/* Status Bar Space */}
        <div className="h-12 bg-white w-full relative z-10 flex items-end justify-center pb-1">
          {(callState === 'IN_PROGRESS') && (
            <div className="bg-green-500 text-white text-[10px] font-bold px-3 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
              <Phone size={10} /> Active Call: {customerPhone}
            </div>
          )}
        </div>

        {/* Live Call Overlay */}
        {callState === 'RINGING' && (
          <div className="absolute inset-0 bg-slate-900 z-50 flex flex-col items-center justify-between py-20 px-8 animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center mt-10">
              <h2 className="text-white text-3xl font-light mb-2">Incoming Call</h2>
              <div className="text-slate-400 font-medium text-lg tracking-wide">{customerPhone}</div>
            </div>
            
            <div className="relative mt-8">
               <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-ping scale-150"></div>
               <div className="w-32 h-32 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center relative z-10">
                 <User className="text-slate-400" size={64} />
               </div>
            </div>

            <div className="flex w-full justify-between px-6 mt-auto">
              <button onClick={() => simulateHangup('declined')} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-400 transition-colors">
                  <PhoneOff className="text-white" size={28} />
                </div>
                <span className="text-white text-xs font-medium">Decline</span>
              </button>
              <button onClick={simulateAgentAnswer} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-400 transition-colors">
                  <Phone className="text-white" size={28} />
                </div>
                <span className="text-white text-xs font-medium">Answer</span>
              </button>
            </div>
          </div>
        )}

        {/* App Header */}
        <div className="px-6 py-4 flex justify-between items-center bg-white z-10 border-b border-slate-100 shadow-sm shrink-0">
          <div>
            <h1 className="text-xl font-bold text-slate-900 truncate max-w-[200px]">{name}</h1>
            <p className="text-xs text-slate-500 font-medium">{activeTab === 'inbox' ? 'Inbox Feed' : 'Pipeline Board'}</p>
          </div>
          <button className="p-2 bg-slate-100 text-slate-700 rounded-full hover:bg-slate-200 transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto bg-slate-50 relative hide-scrollbar">
          
          {/* Inbox Tab */}
          {activeTab === 'inbox' && (
            <div className="p-4 space-y-4">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input type="text" placeholder="Search interactions..." className="w-full bg-white border border-slate-200 py-3 pl-12 pr-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm" />
              </div>

              {interactions.length === 0 ? (
                <div className="text-center text-slate-400 mt-10 text-sm">No recent interactions</div>
              ) : (
                interactions.map((item, i) => (
                  <div 
                    key={item.id + i} 
                    onClick={() => setSelectedInteraction(item)}
                    className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer active:scale-95 transition-transform"
                  >
                    <div>
                      <div className="font-bold text-slate-900 text-sm mb-1">{item.title}</div>
                      <div className="text-xs text-slate-500">{item.subtitle}</div>
                    </div>
                    <div className="text-[10px] text-slate-400">{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Pipeline Kanban Tab */}
          {activeTab === 'kanban' && (
            <div className="h-full flex overflow-x-auto p-4 gap-4 snap-x hide-scrollbar items-start">
              {['New Opportunity', 'Quote Sent', 'Deposit Paid', 'Completed'].map(stage => (
                <div key={stage} className="w-[280px] shrink-0 snap-center bg-slate-100 rounded-2xl p-3 flex flex-col max-h-full">
                  <h3 className="text-sm font-bold text-slate-800 mb-3 uppercase tracking-wider px-2">{stage}</h3>
                  <div className="flex-1 overflow-y-auto space-y-3 pb-2 hide-scrollbar">
                    {pipelineDeals.filter(d => d.stage === stage).map(deal => (
                      <div key={deal.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-bold text-slate-900 text-sm">{deal.clientName}</div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            deal.priority === 'High' ? 'bg-red-100 text-red-700' :
                            deal.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {deal.priority}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mb-4 font-medium">Value: <span className="text-slate-900">{deal.quoteTotal}</span></div>
                        
                        {stage !== 'Completed' && (
                          <button 
                            onClick={() => advanceDealStage(deal.id)}
                            className="w-full bg-slate-50 hover:bg-slate-100 text-blue-600 border border-slate-200 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                          >
                            Advance Stage <ChevronRight size={14} />
                          </button>
                        )}
                        {stage === 'Completed' && (
                          <div className="w-full bg-green-50 text-green-600 border border-green-100 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1">
                            <CheckCircle2 size={14} /> Won
                          </div>
                        )}
                      </div>
                    ))}
                    {pipelineDeals.filter(d => d.stage === stage).length === 0 && (
                      <div className="text-center text-slate-400 text-xs py-4 border-2 border-dashed border-slate-200 rounded-xl">Empty</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Interaction Modal */}
        {selectedInteraction && (
          <div className="absolute inset-0 z-40 bg-black/40 flex items-end animate-in fade-in">
            <div className="bg-white w-full rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-full duration-300">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{selectedInteraction.title}</h3>
                  <p className="text-sm text-slate-500">{selectedInteraction.subtitle}</p>
                </div>
                <button onClick={() => setSelectedInteraction(null)} className="p-2 bg-slate-100 rounded-full text-slate-500">
                  <X size={18} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button className="bg-blue-600 text-white py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2">
                  <MessageSquare size={16} /> Send Quote
                </button>
                <button className="bg-green-600 text-white py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2">
                  <Phone size={16} /> Call Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Tab Navigation */}
        <div className="bg-white border-t border-slate-200 px-6 py-4 flex justify-between items-center pb-8 z-30 shrink-0">
          <button 
            onClick={() => setActiveTab('inbox')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'inbox' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-900'}`}
          >
            <MessageSquare size={24} />
            <span className="text-[10px] font-medium">Inbox Feed</span>
          </button>
          <button 
            onClick={() => setActiveTab('kanban')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'kanban' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-900'}`}
          >
            <Users size={24} />
            <span className="text-[10px] font-medium">Pipeline</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'settings' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-900'}`}
          >
            <Home size={24} />
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileCRMApp;
