import React, { useState, useEffect, useRef } from 'react';
import { useGlobalContext } from '../GlobalContext';
import { Phone, MapPin, Clock, Star, ArrowRight, MessageCircle, X, Send, Bot, CheckCircle2, Smartphone, Image as ImageIcon, Check } from 'lucide-react';

const GeneratedWebsiteView: React.FC = () => {
  const { businessDetails, addChatTicket, callState } = useGlobalContext();

  const name = businessDetails?.companyName || 'Mike\'s Plumbing';
  const track = businessDetails?.track || 'Trades';
  const address = businessDetails?.address || '123 Main St';
  const phone = businessDetails?.phone || '(555) 123-4567';
  const hours = businessDetails?.hours || '9:00 AM - 5:00 PM';

  // Chat Widget State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'bot'|'user'; text: string }[]>([]);
  const [chatStep, setChatStep] = useState<number>(0);
  const [isTyping, setIsTyping] = useState(false);
  
  // Intake Portal State
  const [showSmsAlert, setShowSmsAlert] = useState(false);
  const [isIntakePortalActive, setIsIntakePortalActive] = useState(false);
  const [intakeDesc, setIntakeDesc] = useState('');
  const [intakeFileUploaded, setIntakeFileUploaded] = useState(false);
  const [intakeSubmitted, setIntakeSubmitted] = useState(false);

  // Form data for chat
  const [chatName, setChatName] = useState('');
  const [chatPhone, setChatPhone] = useState('');
  const [chatProblem, setChatProblem] = useState('');
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Monitor Call State for SMS Fallback
  useEffect(() => {
    if (callState === 'IN_PROGRESS' && !isIntakePortalActive) {
      setShowSmsAlert(true);
    } else {
      setShowSmsAlert(false);
    }
  }, [callState, isIntakePortalActive]);

  // Initial greeting when opened
  useEffect(() => {
    if (isChatOpen && messages.length === 0) {
      setIsTyping(true);
      setTimeout(() => {
        setMessages([{ sender: 'bot', text: `Welcome to ${name}! I'm your virtual assistant. Are you looking to book an appointment or request an emergency quote?` }]);
        setIsTyping(false);
        setChatStep(1);
      }, 1000);
    }
  }, [isChatOpen, name, messages.length]);

  const handleOptionClick = (option: string) => {
    setMessages(prev => [...prev, { sender: 'user', text: option }]);
    setChatStep(2);
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot', text: "Great! Let's get started. What's your name and phone number?" }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatStep === 2 && chatName) {
      setMessages(prev => [...prev, { sender: 'user', text: `${chatName} - ${chatPhone}` }]);
      setChatStep(3);
      setIsTyping(true);
      setChatName(''); // reset input
      setTimeout(() => {
        setMessages(prev => [...prev, { sender: 'bot', text: "Thanks! Lastly, please briefly describe the issue or service you need." }]);
        setIsTyping(false);
      }, 1000);
    } else if (chatStep === 3 && chatProblem) {
      setMessages(prev => [...prev, { sender: 'user', text: chatProblem }]);
      setChatStep(4);
      setIsTyping(true);
      setTimeout(() => {
        setMessages(prev => [...prev, { sender: 'bot', text: "Simulated Submission Complete! A team member will reach out shortly." }]);
        setIsTyping(false);
        // Fire global context ticket
        addChatTicket(chatName || 'New Client', chatPhone || 'Unknown Phone', chatProblem);
      }, 1000);
    }
  };

  const handleIntakeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (intakeDesc) {
      setIntakeSubmitted(true);
      addChatTicket('Fallback Lead', 'Verified Caller', `[Photo Attached] ${intakeDesc}`);
    }
  };

  const services = track === 'Predictable Services' ? [
    'Weekly Cleaning', 'Deep Clean Service', 'Move-in/Move-out', 'Office Sanitization'
  ] : [
    'Emergency Repair', 'Installation & Upgrades', 'Routine Maintenance', 'Diagnostic Inspection'
  ];

  if (isIntakePortalActive) {
    return (
      <div className="flex-1 w-full h-full overflow-y-auto bg-slate-50 font-sans flex flex-col items-center py-16 px-6">
        <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-500">
          <div className="bg-blue-600 text-white p-6 text-center">
            <h2 className="text-2xl font-bold mb-1">{name} Secure Intake</h2>
            <p className="text-blue-100 text-sm">Please provide details to expedite your request.</p>
          </div>
          
          <div className="p-8">
            {!intakeSubmitted ? (
              <form onSubmit={handleIntakeSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Describe your issue or request</label>
                  <textarea 
                    className="w-full border border-slate-300 rounded-xl p-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all h-32 resize-none"
                    placeholder="e.g. My sink is leaking under the cabinet..."
                    value={intakeDesc}
                    onChange={e => setIntakeDesc(e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Attach a Photo (Optional)</label>
                  <button 
                    type="button"
                    onClick={() => setIntakeFileUploaded(true)}
                    className={`w-full border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-colors ${intakeFileUploaded ? 'border-green-400 bg-green-50' : 'border-slate-300 hover:border-blue-400 hover:bg-blue-50'}`}
                  >
                    {intakeFileUploaded ? (
                      <>
                        <Check className="text-green-500 mb-2" size={28} />
                        <span className="text-green-700 font-semibold">issue_photo_01.jpg attached</span>
                      </>
                    ) : (
                      <>
                        <ImageIcon className="text-slate-400 mb-2" size={28} />
                        <span className="text-slate-600 font-medium">Click to simulate photo upload</span>
                      </>
                    )}
                  </button>
                </div>

                <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg">
                  Submit Request
                </button>
              </form>
            ) : (
              <div className="text-center py-10 animate-in fade-in">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Request Received!</h3>
                <p className="text-slate-600">Our team has been notified and will review your photo and description shortly. We'll be in touch soon.</p>
                <button onClick={() => setIsIntakePortalActive(false)} className="mt-8 text-blue-600 font-semibold hover:underline">Return to Home</button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full h-full overflow-y-auto bg-white font-sans relative">
      
      {/* SMS Fallback Notification Overlay */}
      {showSmsAlert && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top-10 fade-in duration-500 cursor-pointer hover:scale-105 transition-transform" onClick={() => { setIsIntakePortalActive(true); setShowSmsAlert(false); }}>
          <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4">
            <div className="bg-green-500 p-2 rounded-full animate-bounce">
              <Smartphone size={20} className="text-white" />
            </div>
            <div>
              <div className="font-bold">Link received via WhatsApp/Web Fallback!</div>
              <div className="text-slate-300 text-sm">Click to open Intake Form</div>
            </div>
            <ArrowRight className="text-slate-400 ml-4" />
          </div>
        </div>
      )}

      {/* Website Header */}
      <header className="bg-slate-900 text-white py-5 px-8 flex justify-between items-center shadow-lg relative z-10">
        <div className="text-3xl font-extrabold tracking-tight">{name}</div>
        <div className="hidden md:flex items-center gap-8 font-medium">
          <a href="#" className="hover:text-blue-400 transition-colors">Services</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Testimonials</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Contact</a>
          <a href={`tel:${phone}`} className="flex items-center gap-2 bg-blue-600 px-6 py-2.5 rounded-full font-bold hover:bg-blue-500 transition-all shadow-md">
            <Phone size={18} />
            {phone}
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-slate-50 py-24 px-8 border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100 opacity-50"></div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 space-y-6">
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-800 font-bold text-sm rounded-full tracking-wide shadow-sm">
              Premium {track} Professionals
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight">
              Top Rated Service You Can Trust.
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
              We provide exceptional {track.toLowerCase()} for residential and commercial properties. Guaranteed satisfaction and prompt response times.
            </p>
            <div className="flex gap-4 pt-6">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-500/20 hover:-translate-y-1 flex items-center gap-2">
                Get a Free Quote
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg">
             <div className="grid grid-cols-2 gap-4">
               {services.map((srv, i) => (
                 <div key={i} className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 hover:border-blue-200 transition-colors">
                   <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                     <CheckCircle2 size={24} />
                   </div>
                   <h3 className="font-bold text-slate-900">{srv}</h3>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>

      {/* Info Bar */}
      <section className="bg-white py-16 px-8 border-b border-slate-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="bg-blue-600 text-white p-4 rounded-xl shadow-md">
              <MapPin size={28} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-1">Our Location</h3>
              <p className="text-slate-600 leading-relaxed">{address}</p>
            </div>
          </div>
          <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="bg-blue-600 text-white p-4 rounded-xl shadow-md">
              <Clock size={28} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-1">Operating Hours</h3>
              <p className="text-slate-600 leading-relaxed">{hours}</p>
            </div>
          </div>
          <div className="flex items-start gap-5 p-6 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
            <div className="bg-blue-600 text-white p-4 rounded-xl shadow-md">
              <Star size={28} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg mb-1">5-Star Rated</h3>
              <p className="text-slate-600 leading-relaxed">Based on 100+ local reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating AI Chat Widget */}
      <div className="fixed bottom-6 right-6 z-40">
        {/* Chat Window */}
        {isChatOpen && (
          <div className="absolute bottom-20 right-0 w-[350px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col animate-in slide-in-from-bottom-4 fade-in duration-300">
            {/* Header */}
            <div className="bg-slate-900 p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                  <Bot size={18} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Virtual Assistant</h3>
                  <p className="text-blue-300 text-[10px]">Powered by AI</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Message Area */}
            <div className="h-[350px] overflow-y-auto p-4 bg-slate-50 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'bot' && (
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                      <Bot size={12} />
                    </div>
                  )}
                  <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${
                    msg.sender === 'user' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex gap-2 justify-start">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <Bot size={12} />
                  </div>
                  <div className="bg-white p-3 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100 flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              )}

              {chatStep === 1 && !isTyping && (
                <div className="flex flex-col gap-2 pt-2 animate-in fade-in">
                  <button onClick={() => handleOptionClick('Book a Slot')} className="bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                    Book a Slot
                  </button>
                  <button onClick={() => handleOptionClick('Request Quote')} className="bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                    Request Quote
                  </button>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-slate-100">
              <form onSubmit={handleChatSubmit} className="flex gap-2">
                {chatStep === 2 ? (
                  <div className="flex-1 flex gap-2">
                    <input 
                      type="text" placeholder="Name" value={chatName} onChange={e => setChatName(e.target.value)}
                      className="w-1/2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    />
                    <input 
                      type="text" placeholder="Phone" value={chatPhone} onChange={e => setChatPhone(e.target.value)}
                      className="w-1/2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>
                ) : (
                  <input 
                    type="text" 
                    placeholder={chatStep === 4 ? "Chat completed" : "Type a message..."}
                    value={chatProblem}
                    onChange={e => setChatProblem(e.target.value)}
                    disabled={chatStep < 3 || chatStep === 4 || isTyping}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 disabled:opacity-50"
                  />
                )}
                <button 
                  type="submit" 
                  disabled={chatStep < 2 || chatStep === 4 || isTyping}
                  className="bg-blue-600 text-white p-2.5 rounded-lg hover:bg-blue-500 disabled:opacity-50 disabled:bg-slate-300 transition-colors"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Floating Button */}
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
            isChatOpen ? 'bg-slate-800 text-white' : 'bg-blue-600 text-white animate-bounce shadow-blue-500/50'
          }`}
        >
          {isChatOpen ? <X size={28} /> : <MessageCircle size={28} />}
        </button>
      </div>
    </div>
  );
};

export default GeneratedWebsiteView;
