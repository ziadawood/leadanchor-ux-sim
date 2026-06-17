import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';

export type ViewType = 'super-admin' | 'customer-website' | 'mobile-crm';
export type CallState = 'IDLE' | 'RINGING' | 'IVR_ACTIVE' | 'IN_PROGRESS' | 'COMPLETED';

export interface BusinessDetails {
  companyName: string;
  phone: string;
  track: 'Trades' | 'Predictable Services' | null;
  address: string;
  hours: string;
  integrations: {
    telnyx: boolean;
    stripe: boolean;
    googleBusiness: boolean;
  };
}

export interface WebhookLog {
  id: string;
  timestamp: string;
  event_type: string;
  payload: any;
}

export type PipelineStage = 'New Opportunity' | 'Quote Sent' | 'Deposit Paid' | 'Completed';

export interface PipelineDeal {
  id: string;
  clientName: string;
  quoteTotal: string;
  priority: 'High' | 'Medium' | 'Low';
  stage: PipelineStage;
  phone: string;
}

export interface Interaction {
  id: string;
  type: 'call' | 'chat' | 'booking';
  title: string;
  subtitle: string;
  timestamp: string;
}

interface GlobalContextType {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  businessDetails: BusinessDetails | null;
  setBusinessDetails: (details: BusinessDetails) => void;
  
  // Telephony State
  customerPhone: string;
  setCustomerPhone: (phone: string) => void;
  callState: CallState;
  setCallState: (state: CallState) => void;
  webhookLogs: WebhookLog[];
  simulateInboundCall: () => void;
  simulateAgentAnswer: () => void;
  simulateHangup: (reason: string) => void;
  simulateDtmf: (digit: string) => void;
  clearLogs: () => void;

  // CRM State
  pipelineDeals: PipelineDeal[];
  interactions: Interaction[];
  advanceDealStage: (id: string) => void;
  addChatTicket: (name: string, phone: string, problem: string) => void;
  ghostLeadNotification: string | null;
  setGhostLeadNotification: (msg: string | null) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [activeView, setActiveView] = useState<ViewType>('super-admin');
  const [businessDetails, setBusinessDetails] = useState<BusinessDetails | null>(null);

  // Telephony State
  const [customerPhone, setCustomerPhone] = useState<string>('+1 (214) 555-0199');
  const [callState, setCallState] = useState<CallState>('IDLE');
  const [webhookLogs, setWebhookLogs] = useState<WebhookLog[]>([]);

  // CRM State
  const [pipelineDeals, setPipelineDeals] = useState<PipelineDeal[]>([
    { id: '1', clientName: 'Sarah Johnson', quoteTotal: '$450', priority: 'High', stage: 'New Opportunity', phone: '(555) 111-2222' },
    { id: '2', clientName: 'Michael Chen', quoteTotal: '$1,200', priority: 'Medium', stage: 'Quote Sent', phone: '(555) 333-4444' }
  ]);
  const [interactions, setInteractions] = useState<Interaction[]>([
    { id: 'i1', type: 'booking', title: '📅 Booking Request', subtitle: 'Sarah Johnson requested a slot for Tomorrow', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 'i2', type: 'call', title: '📞 Inbound Call', subtitle: 'Completed call with Michael Chen (5m 32s)', timestamp: new Date(Date.now() - 7200000).toISOString() }
  ]);
  const [ghostLeadNotification, setGhostLeadNotification] = useState<string | null>(null);

  const addLog = useCallback((event_type: string, payload: any) => {
    setWebhookLogs(prev => [...prev, {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      event_type,
      payload
    }]);
  }, []);

  const simulateInboundCall = useCallback(() => {
    setCallState('RINGING');
    addLog('call.initiated', {
      call_control_id: 'v2:A3b...',
      connection_id: '12345',
      call_leg_id: 'leg_1',
      call_session_id: 'session_1',
      client_state: null,
      from: customerPhone,
      to: businessDetails?.phone || '+1 (555) 000-0000',
      direction: 'incoming',
      state: 'ringing'
    });
  }, [customerPhone, businessDetails, addLog]);

  const simulateAgentAnswer = useCallback(() => {
    setCallState('IN_PROGRESS'); // Changed from IVR_ACTIVE to IN_PROGRESS for direct agent answer
    addLog('call.answered', {
      call_control_id: 'v2:A3b...',
      connection_id: '12345',
      call_leg_id: 'leg_1',
      call_session_id: 'session_1',
      client_state: null,
      from: customerPhone,
      to: businessDetails?.phone || '+1 (555) 000-0000',
      state: 'answered'
    });
  }, [customerPhone, businessDetails, addLog]);

  const simulateHangup = useCallback((reason: string) => {
    setCallState('COMPLETED');
    addLog('call.hangup', {
      call_control_id: 'v2:A3b...',
      connection_id: '12345',
      call_leg_id: 'leg_1',
      call_session_id: 'session_1',
      client_state: null,
      from: customerPhone,
      to: businessDetails?.phone || '+1 (555) 000-0000',
      hangup_cause: reason,
      hangup_source: 'caller'
    });
    
    if (reason === 'abandoned') {
      // Create Ghost Lead
      setGhostLeadNotification(`🚨 Ghost Lead Captured from ${customerPhone}`);
      setTimeout(() => setGhostLeadNotification(null), 5000);
      
      const newDealId = Math.random().toString(36).substring(2, 9);
      setPipelineDeals(prev => [{
        id: newDealId,
        clientName: `Unknown Caller`,
        quoteTotal: 'Pending',
        priority: 'High',
        stage: 'New Opportunity',
        phone: customerPhone
      }, ...prev]);
      
      setInteractions(prev => [{
        id: newDealId,
        type: 'call',
        title: '📞 Ghost Lead (Hung Up)',
        subtitle: `Missed call from ${customerPhone}`,
        timestamp: new Date().toISOString()
      }, ...prev]);
    }

    // Reset to idle after 3 seconds
    setTimeout(() => {
      setCallState('IDLE');
    }, 3000);
  }, [customerPhone, businessDetails, addLog]);

  const simulateDtmf = useCallback((digit: string) => {
    setCallState('IN_PROGRESS'); // Progress past IVR
    addLog('call.dtmf.received', {
      call_control_id: 'v2:A3b...',
      connection_id: '12345',
      call_leg_id: 'leg_1',
      call_session_id: 'session_1',
      client_state: null,
      digit: digit,
      from: customerPhone,
      to: businessDetails?.phone || '+1 (555) 000-0000',
    });
  }, [customerPhone, businessDetails, addLog]);

  const clearLogs = useCallback(() => {
    setWebhookLogs([]);
  }, []);

  const advanceDealStage = useCallback((id: string) => {
    setPipelineDeals(prev => prev.map(deal => {
      if (deal.id === id) {
        const stages: PipelineStage[] = ['New Opportunity', 'Quote Sent', 'Deposit Paid', 'Completed'];
        const currentIndex = stages.indexOf(deal.stage);
        if (currentIndex < stages.length - 1) {
          return { ...deal, stage: stages[currentIndex + 1] };
        }
      }
      return deal;
    }));
  }, []);

  const addChatTicket = useCallback((name: string, phone: string, problem: string) => {
    const newDealId = Math.random().toString(36).substring(2, 9);
    setPipelineDeals(prev => [{
      id: newDealId,
      clientName: name,
      quoteTotal: 'Pending Quote',
      priority: 'Medium',
      stage: 'New Opportunity',
      phone: phone
    }, ...prev]);
    
    setInteractions(prev => [{
      id: newDealId,
      type: 'chat',
      title: '💬 AI Web Chat Inquiry',
      subtitle: `${name}: "${problem}"`,
      timestamp: new Date().toISOString()
    }, ...prev]);
  }, []);

  return (
    <GlobalContext.Provider
      value={{
        activeView, setActiveView,
        businessDetails, setBusinessDetails,
        customerPhone, setCustomerPhone,
        callState, setCallState,
        webhookLogs,
        simulateInboundCall, simulateAgentAnswer, simulateHangup, simulateDtmf, clearLogs,
        pipelineDeals, interactions, advanceDealStage, addChatTicket,
        ghostLeadNotification, setGhostLeadNotification
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalContext must be used within a GlobalProvider');
  }
  return context;
};
