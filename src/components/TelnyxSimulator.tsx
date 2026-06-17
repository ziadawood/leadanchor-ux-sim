import React, { useEffect, useRef } from 'react';
import { useGlobalContext } from '../GlobalContext';
import { Phone, PhoneIncoming, PhoneOff, Hash, Activity, Terminal } from 'lucide-react';

const TelnyxSimulator: React.FC = () => {
  const {
    customerPhone,
    setCustomerPhone,
    callState,
    webhookLogs,
    simulateInboundCall,
    simulateAgentAnswer,
    simulateHangup,
    simulateDtmf,
    clearLogs,
    businessDetails
  } = useGlobalContext();

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [webhookLogs]);

  const businessName = businessDetails?.companyName || 'Mike\'s Plumbing';

  return (
    <div className="h-full w-full bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 font-sans text-slate-300">
      {/* Header */}
      <div className="p-5 border-b border-slate-800 bg-slate-950/50 flex items-center gap-3 shrink-0">
        <Activity className="text-green-500" size={20} />
        <h2 className="font-semibold text-white tracking-wide text-sm uppercase">Telnyx Telecom Simulator</h2>
      </div>

      {/* Control Deck */}
      <div className="p-6 border-b border-slate-800 shrink-0 space-y-6">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-2 uppercase tracking-wider">Mock Customer Caller ID</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text" 
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>
        </div>

        <button 
          onClick={simulateInboundCall}
          disabled={callState !== 'IDLE' && callState !== 'COMPLETED'}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-500 text-white py-3 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
        >
          <PhoneIncoming size={18} />
          Simulate Inbound Call to Tracking Number
        </button>
      </div>

      {/* Dynamic Call State Window */}
      <div className="p-6 border-b border-slate-800 shrink-0 bg-slate-800/20">
        <h3 className="text-xs font-medium text-slate-500 mb-4 uppercase tracking-wider">Active Call State Machine</h3>
        
        <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 relative overflow-hidden">
          {/* Status Indicators */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">STATE:</span>
              <span className={`text-xs font-bold px-2 py-1 rounded bg-slate-800 ${
                callState === 'IDLE' ? 'text-slate-400' :
                callState === 'RINGING' ? 'text-yellow-400 animate-pulse' :
                callState === 'COMPLETED' ? 'text-red-400' :
                'text-green-400'
              }`}>
                {callState}
              </span>
            </div>
            {callState === 'IDLE' && (
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                <div className="w-1.5 h-2.5 bg-green-500 rounded-full"></div>
                <div className="w-1.5 h-3.5 bg-green-500 rounded-full"></div>
                <div className="w-1.5 h-4.5 bg-green-500 rounded-full opacity-30"></div>
              </div>
            )}
          </div>

          {/* State Contents */}
          <div className="min-h-[120px] flex flex-col justify-center">
            {callState === 'IDLE' && (
              <div className="text-center text-slate-500">
                <Phone className="mx-auto mb-2 opacity-50" size={32} />
                <p className="text-sm">Ready for inbound call...</p>
              </div>
            )}

            {callState === 'RINGING' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-yellow-500/20 rounded-full animate-ping"></div>
                    <PhoneIncoming className="text-yellow-400 relative z-10" size={32} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={simulateAgentAnswer} className="bg-green-600 hover:bg-green-500 text-white py-2 rounded text-xs font-medium transition-colors">
                    Agent Answers Live
                  </button>
                  <button onClick={() => simulateHangup('abandoned')} className="bg-slate-700 hover:bg-red-500 hover:text-white py-2 rounded text-xs font-medium transition-colors">
                    Caller Hangs Up Early
                  </button>
                </div>
              </div>
            )}

            {callState === 'IVR_ACTIVE' && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <div className="bg-slate-900 border border-slate-700 p-3 rounded text-center">
                  <p className="text-sm text-slate-300 italic">
                    "{businessName} here. Press 1 to get a secure text quote link."
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => simulateDtmf('1')} className="bg-blue-600 hover:bg-blue-500 text-white py-2 rounded text-xs font-medium transition-colors flex items-center justify-center gap-1">
                    <Hash size={14} /> Caller Presses 1
                  </button>
                  <button onClick={() => simulateHangup('normal_clearing')} className="bg-slate-700 hover:bg-red-500 hover:text-white py-2 rounded text-xs font-medium transition-colors flex items-center justify-center gap-1">
                    <PhoneOff size={14} /> Caller Drops Call
                  </button>
                </div>
              </div>
            )}

            {callState === 'IN_PROGRESS' && (
              <div className="text-center space-y-4 animate-in fade-in duration-300">
                <div className="text-green-400 font-medium">Quote Link SMS Dispatched</div>
                <button onClick={() => simulateHangup('normal_clearing')} className="w-full bg-slate-700 hover:bg-red-500 hover:text-white py-2 rounded text-xs font-medium transition-colors flex items-center justify-center gap-1">
                  <PhoneOff size={14} /> End Call
                </button>
              </div>
            )}

            {callState === 'COMPLETED' && (
              <div className="text-center text-slate-500">
                <PhoneOff className="mx-auto mb-2 text-slate-600" size={32} />
                <p className="text-sm">Call terminated.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Webhook Terminal */}
      <div className="flex-1 flex flex-col min-h-0 bg-black">
        <div className="p-3 bg-slate-950 border-b border-slate-800 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-slate-500" />
            <span className="text-xs font-medium text-slate-400">Telnyx Webhook Log Stream</span>
          </div>
          <button onClick={clearLogs} className="text-[10px] text-slate-500 hover:text-slate-300 uppercase tracking-wider">Clear</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[10px] sm:text-xs">
          {webhookLogs.length === 0 ? (
            <div className="text-slate-600 italic">Listening for webhooks...</div>
          ) : (
            webhookLogs.map(log => (
              <div key={log.id} className="animate-in slide-in-from-bottom-2">
                <div className="text-slate-500 mb-1 flex justify-between">
                  <span>POST /webhooks/telnyx</span>
                  <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="bg-slate-950 p-3 rounded border border-slate-800 text-green-400 break-all">
                  <span className="text-blue-400 font-semibold">{log.event_type}</span>
                  <pre className="mt-2 text-slate-300 overflow-x-auto">
                    {JSON.stringify(log.payload, null, 2)}
                  </pre>
                </div>
              </div>
            ))
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>
    </div>
  );
};

export default TelnyxSimulator;
