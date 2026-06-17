import React, { useState } from 'react';
import { useGlobalContext } from '../GlobalContext';
import { Users, Server, Settings, CheckCircle2, PhoneCall, Loader2, Search } from 'lucide-react';

const SuperAdminPortal: React.FC = () => {
  const { businessDetails, setBusinessDetails } = useGlobalContext();
  const [step, setStep] = useState(1);

  // Local form state
  const [formData, setFormData] = useState({
    companyName: businessDetails?.companyName || '',
    phone: businessDetails?.phone || '',
    track: businessDetails?.track || null,
    address: businessDetails?.address || '',
    hours: businessDetails?.hours || '9:00 AM - 5:00 PM',
    integrations: {
      telnyx: businessDetails?.integrations.telnyx || false,
      stripe: businessDetails?.integrations.stripe || false,
      googleBusiness: businessDetails?.integrations.googleBusiness || false,
    }
  });

  const [areaCode, setAreaCode] = useState('');
  const [isProvisioning, setIsProvisioning] = useState(false);
  const [provisionedNumber, setProvisionedNumber] = useState<string | null>(null);

  const handleComplete = () => {
    setBusinessDetails({
      companyName: formData.companyName || 'Demo Business',
      phone: provisionedNumber || formData.phone || '555-0199',
      track: formData.track as any || 'Trades',
      address: formData.address || '123 Demo St',
      hours: formData.hours,
      integrations: formData.integrations
    });
    alert('Business Onboarded Successfully!');
  };

  const handleProvisionNumber = () => {
    if (!areaCode || areaCode.length < 3) return;
    setIsProvisioning(true);
    // Simulate network delay for API call
    setTimeout(() => {
      const newNum = `+1 (${areaCode}) 555-${Math.floor(1000 + Math.random() * 9000)}`;
      setProvisionedNumber(newNum);
      setFormData(prev => ({ ...prev, phone: newNum }));
      
      // Instantly update global context if we already have business details
      if (businessDetails) {
        setBusinessDetails({
          ...businessDetails,
          phone: newNum
        });
      }
      setIsProvisioning(false);
    }, 1500);
  };

  return (
    <div className="flex h-full bg-slate-50 w-full overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col shrink-0 shadow-sm">
        <h2 className="text-slate-900 font-bold text-lg mb-8 uppercase tracking-wider text-xs">Super Admin</h2>
        <nav className="flex flex-col gap-2">
          <button className="flex items-center gap-3 px-4 py-3 bg-slate-900 text-white rounded-lg font-medium transition-colors">
            <Users size={20} />
            Tenants
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
            <Server size={20} />
            System Status
          </button>
          <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors">
            <Settings size={20} />
            Global Config
          </button>
        </nav>
      </div>

      {/* Main Content - Onboarding Form */}
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">New Business Onboarding</h1>
            <p className="text-slate-500">Provision a new tenant and configure their initial settings.</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            {/* Steps Header */}
            <div className="flex items-center mb-8 border-b border-slate-100 pb-8">
              {[1, 2, 3].map((s) => (
                <React.Fragment key={s}>
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold transition-colors ${step >= s ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {step > s ? <CheckCircle2 size={20} /> : s}
                  </div>
                  {s < 3 && <div className={`flex-1 h-1 mx-4 rounded ${step > s ? 'bg-slate-900' : 'bg-slate-100'}`} />}
                </React.Fragment>
              ))}
            </div>

            {/* Step 1: Profile */}
            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h3 className="text-xl font-semibold mb-6">Basic Profile</h3>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                    <input type="text" value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all" placeholder="e.g. Acme Plumbing" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-3">Business Track</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button onClick={() => setFormData({...formData, track: 'Trades'})} className={`p-4 border rounded-xl text-left transition-all ${formData.track === 'Trades' ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}>
                        <div className="font-semibold mb-1">Track A: Trades</div>
                        <div className="text-xs text-slate-500">Plumbers, Electricians, HVAC. High urgency leads.</div>
                      </button>
                      <button onClick={() => setFormData({...formData, track: 'Predictable Services'})} className={`p-4 border rounded-xl text-left transition-all ${formData.track === 'Predictable Services' ? 'border-slate-900 ring-1 ring-slate-900 bg-slate-50 shadow-sm' : 'border-slate-200 hover:border-slate-300'}`}>
                        <div className="font-semibold mb-1">Track B: Predictable</div>
                        <div className="text-xs text-slate-500">Cleaners, Landscapers. Scheduled maintenance.</div>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex justify-end">
                  <button onClick={() => setStep(2)} className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors">Next Step</button>
                </div>
              </div>
            )}

            {/* Step 2: Location & Hours */}
            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h3 className="text-xl font-semibold mb-6">Location & Hours</h3>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Business Address</label>
                    <input type="text" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all" placeholder="123 Main St, City, ST" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Operating Hours</label>
                    <select value={formData.hours} onChange={e => setFormData({...formData, hours: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all bg-white">
                      <option>9:00 AM - 5:00 PM</option>
                      <option>8:00 AM - 6:00 PM</option>
                      <option>24/7 Emergency Service</option>
                    </select>
                  </div>
                </div>
                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(1)} className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors">Back</button>
                  <button onClick={() => setStep(3)} className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors">Next Step</button>
                </div>
              </div>
            )}

            {/* Step 3: Integrations & Telephony */}
            {step === 3 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <h3 className="text-xl font-semibold mb-6">Integrations & Telephony</h3>
                <div className="space-y-6">
                  
                  {/* Telnyx Virtual Number Allocator */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-inner">
                    <div className="flex items-center gap-2 mb-4 text-slate-900 font-bold">
                      <PhoneCall size={18} className="text-blue-600" /> Telnyx Virtual Number Allocator
                    </div>
                    
                    {!provisionedNumber ? (
                      <div className="space-y-4">
                        <p className="text-sm text-slate-600">Search and provision a local tracking number for this workspace.</p>
                        <div className="flex gap-3">
                          <div className="relative w-1/3">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input 
                              type="text" 
                              placeholder="Area Code (e.g. 214)" 
                              maxLength={3}
                              value={areaCode}
                              onChange={e => setAreaCode(e.target.value)}
                              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
                            />
                          </div>
                          <button 
                            onClick={handleProvisionNumber}
                            disabled={isProvisioning || areaCode.length < 3}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors"
                          >
                            {isProvisioning ? <Loader2 size={18} className="animate-spin" /> : 'Provision Local Tracking Number'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-center justify-between animate-in fade-in">
                        <div>
                          <p className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">Active Tracking Number</p>
                          <p className="text-lg font-bold text-green-900">{provisionedNumber}</p>
                        </div>
                        <CheckCircle2 size={32} className="text-green-500" />
                      </div>
                    )}
                  </div>

                  {/* Standard Toggles */}
                  <div className="space-y-3">
                    {[
                      { id: 'telnyx', name: 'Telnyx Voice/SMS API', desc: 'Enable programmatic telephony features' },
                      { id: 'stripe', name: 'Stripe Account Linking', desc: 'Enable credit card payments for leads' },
                      { id: 'googleBusiness', name: 'Google Business Profile', desc: 'Sync reviews and location data' }
                    ].map(integration => (
                      <div key={integration.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                        <div>
                          <div className="font-medium text-slate-900">{integration.name}</div>
                          <div className="text-sm text-slate-500">{integration.desc}</div>
                        </div>
                        <button
                          onClick={() => setFormData({
                            ...formData,
                            integrations: {
                              ...formData.integrations,
                              [integration.id]: !formData.integrations[integration.id as keyof typeof formData.integrations]
                            }
                          })}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${formData.integrations[integration.id as keyof typeof formData.integrations] ? 'bg-blue-600' : 'bg-slate-300'}`}
                        >
                          <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.integrations[integration.id as keyof typeof formData.integrations] ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex justify-between">
                  <button onClick={() => setStep(2)} className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors">Back</button>
                  <button onClick={handleComplete} className="px-6 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    Complete Setup
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminPortal;
