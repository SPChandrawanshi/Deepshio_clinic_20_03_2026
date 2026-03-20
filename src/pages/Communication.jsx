import React, { useState } from 'react';
import { FaPlus, FaSearch, FaChevronRight, FaPhoneAlt, FaEnvelope, FaVideo, FaCommentAlt, FaPaperPlane, FaWhatsapp, FaInfoCircle, FaRegClock } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const Communication = () => {
  const [activeTab, setActiveTab] = useState('sms');
  const [isCommModalOpen, setIsCommModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeThreadId, setActiveThreadId] = useState(1);
  const [messageText, setMessageText] = useState('');
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  const [conversations, setConversations] = useState([
    { id: 1, name: 'James Wilson', initial: 'JW', lastMsg: 'Protocol evaluated.', time: '10:45 AM', status: 'active', unread: false },
    { id: 2, name: 'Sarah Thompson', initial: 'ST', lastMsg: 'Imaging results ready.', time: '09:30 AM', status: 'online', unread: true },
    { id: 3, name: 'Robert Davis', initial: 'RD', lastMsg: 'Next session confirmed.', time: 'Yesterday', status: 'offline', unread: false },
    { id: 4, name: 'Emily Brown', initial: 'EB', lastMsg: 'Payment link received.', time: 'Yesterday', status: 'online', unread: false },
  ]);

  const [chatHistory, setChatHistory] = useState([
    { id: 1, sender: 'James Wilson', initial: 'JW', text: "Subject: Protocol Authentication. Just confirming tomorrow's evaluation window at 10:00 AM clinical time. Is the station authenticated?", time: '10:42 AM', isMe: false },
    { id: 2, sender: 'You', initial: 'KP', text: "Access Granted James. Protocol window 10:00-11:00 is authenticated. Your progression data has been synchronized for validation.", time: '10:45 AM', isMe: true },
  ]);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    const newMessage = {
      id: Date.now(),
      sender: 'You',
      initial: 'KP',
      text: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setChatHistory([...chatHistory, newMessage]);
    setMessageText('');
  };

  const handleBroadcast = () => {
    setIsBroadcasting(true);
    setTimeout(() => {
      setIsBroadcasting(false);
      setIsCommModalOpen(false);
      alert('Broadcast Sync Executed Successfully to all target nodes.');
    }, 2000);
  };

  const filteredConversations = conversations.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeThread = conversations.find(c => c.id === activeThreadId) || conversations[0];

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-8 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[32px]">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Comm Hub</h1>
          <p className="text-slate-500 font-medium mt-1 text-xs md:text-base">Manage patient interactions across all channels.</p>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 bg-slate-50 p-1 md:p-1.5 rounded-xl md:rounded-2xl border border-slate-100 relative z-10 shadow-inner-soft overflow-x-auto no-scrollbar max-w-full">
          {[
            { id: 'sms', icon: <FaCommentAlt />, label: 'SMS' },
            { id: 'whatsapp', icon: <FaWhatsapp />, label: 'WA' },
            { id: 'email', icon: <FaEnvelope />, label: 'Mail' },
            { id: 'telehealth', icon: <FaVideo />, label: 'Video' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 md:gap-3 px-3 md:px-6 py-2 md:py-2.5 rounded-lg md:rounded-xl text-[10px] md:text-[11px] font-bold uppercase tracking-widest transition-all duration-300 whitespace-nowrap ${activeTab === tab.id ? 'bg-white text-clinicPrimary shadow-soft border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <span className="text-xs md:text-sm">{tab.icon}</span>
              <span className="inline">{tab.label}</span>
            </button>
          ))}
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <Modal 
        isOpen={isCommModalOpen} 
        onClose={() => !isBroadcasting && setIsCommModalOpen(false)}
        title="Broadcast Notification"
        footer={
          <div className="flex gap-3 justify-end w-full">
            <Button variant="secondary" onClick={() => setIsCommModalOpen(false)} disabled={isBroadcasting}>Cancel Action</Button>
            <Button 
              variant="accent" 
              onClick={handleBroadcast} 
              leftIcon={isBroadcasting ? null : <FaPaperPlane />}
              disabled={isBroadcasting}
            >
              {isBroadcasting ? 'Processing...' : 'Execute Sync'}
            </Button>
          </div>
        }
      >
        <div className="space-y-8 p-2">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Target Audience</label>
            <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/10 focus:border-clinicPrimary transition-all cursor-pointer">
              <option>Individual Patient Record</option>
              <option>Active Patient Database</option>
              <option>Pending Follow-up Queue</option>
              <option>Appointment Waitlist</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Message Content</label>
            <textarea className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl text-[13px] font-medium text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/10 focus:border-clinicPrimary transition-all h-40 custom-scrollbar placeholder:text-slate-300" placeholder="Enter clinical or administrative notification text..."></textarea>
          </div>
          <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 flex items-start gap-4">
             <FaInfoCircle className="text-blue-500 mt-0.5" />
             <p className="text-[11px] font-medium text-blue-700 leading-relaxed">Broadcast messages will be delivered through the primary communication channel set in the patient's profile preferences.</p>
          </div>
        </div>
      </Modal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 min-h-[700px]">
        <Card className="lg:col-span-4 flex flex-col p-0 overflow-hidden border-none shadow-premium bg-white h-[500px] lg:h-full transition-all rounded-3xl md:rounded-[32px]">
          <div className="p-6 md:p-8 border-b border-slate-50 flex items-center justify-between bg-white">
            <h3 className="text-[10px] md:text-[11px] font-bold text-slate-900 uppercase tracking-[0.2em]">{activeTab} Threads</h3>
            <Button 
              variant="accent" 
              size="icon" 
              className="h-9 w-9 md:h-11 md:w-11 rounded-lg md:rounded-xl shadow-lg transform hover:rotate-90 transition-all duration-500 active:scale-90"
              onClick={() => setIsCommModalOpen(true)}
            >
              <FaPlus size={12} className="md:w-3.5 md:h-3.5"/>
            </Button>
          </div>
          <div className="p-6 md:p-8 pb-3 md:pb-4">
            <div className="relative group">
              <span className="absolute inset-y-0 left-4 md:left-5 flex items-center text-slate-300 group-focus-within:text-clinicPrimary transition-colors">
                <FaSearch size={12} className="md:w-3.5 md:h-3.5"/>
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="block w-full pl-11 md:pl-14 pr-4 md:pr-6 py-3 md:py-4 bg-slate-50 border-none rounded-xl md:rounded-2xl text-[12px] md:text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/10 transition-all shadow-inner-soft placeholder:text-slate-300 font-sans"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar px-3 md:px-4 pb-4">
            {filteredConversations.map((thread) => (
              <div 
                key={thread.id} 
                onClick={() => setActiveThreadId(thread.id)}
                className={`p-4 md:p-6 rounded-2xl md:rounded-[24px] mb-2 flex items-center gap-4 md:gap-6 cursor-pointer transition-all duration-300 border border-transparent ${activeThreadId === thread.id ? 'bg-clinicPrimary/5 border-clinicPrimary px-5 md:px-8' : 'hover:bg-slate-50'}`}
              >
                <div className="relative">
                  <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl ${activeThreadId === thread.id ? 'bg-slate-900 border-none' : 'bg-slate-100 border border-slate-200'} text-clinicPrimary flex items-center justify-center font-bold text-base md:text-lg shadow-soft relative overflow-hidden transition-all shrink-0`}>
                     {thread.initial}
                     <div className="absolute top-0 right-0 w-8 h-8 bg-white/5 -mr-4 -mt-4 rounded-full"></div>
                  </div>
                  {thread.status === 'online' && <span className="absolute -top-1 -right-1 w-3 h-3 md:w-4 md:h-4 bg-emerald-500 border-2 md:border-4 border-white rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1 md:mb-2">
                    <p className={`text-[13px] md:text-[15px] font-bold truncate tracking-tight transition-colors ${activeThreadId === thread.id ? 'text-clinicPrimary' : 'text-slate-900'}`}>{thread.name}</p>
                    <span className="text-[8px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest whitespace-nowrap ml-2 mt-0.5">{thread.time}</span>
                  </div>
                  <p className="text-[11px] md:text-[13px] text-slate-400 truncate font-medium tracking-tight opacity-70">{thread.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card glass className="lg:col-span-8 flex flex-col p-0 overflow-hidden border-none shadow-premium bg-white h-[600px] lg:h-full relative rounded-3xl md:rounded-[32px]">
          <div className="p-5 md:p-8 border-b border-slate-50 flex items-center justify-between bg-white/60 sticky top-0 z-20 backdrop-blur-xl">
            <div className="flex items-center gap-4 md:gap-6">
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-clinicPrimary text-white flex items-center justify-center font-bold text-lg md:text-xl shadow-lg relative overflow-hidden shrink-0">
                 {activeThread.initial}
                 <div className="absolute bottom-0 left-0 w-8 h-8 bg-white/10 -ml-4 -mb-4 rounded-full"></div>
              </div>
              <div>
                <p className="text-[15px] md:text-[17px] font-bold text-slate-900 tracking-tight leading-none mb-1.5 md:mb-2 truncate max-w-[120px] md:max-w-none">{activeThread.name}</p>
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="relative flex items-center">
                    <span className={`w-1.5 h-1.5 md:w-2 md:h-2 ${activeThread.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'} rounded-full`}></span>
                  </div>
                  <p className="text-[8px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none truncate max-w-[80px] md:max-w-none">{activeThread.status === 'online' ? 'Active' : 'Offline'}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-3">
              <Button variant="secondary" size="icon" className="h-9 w-9 md:h-12 md:w-12 rounded-lg md:rounded-xl bg-slate-50 border-none shadow-premium hover:shadow-glass hover:text-clinicPrimary transition-all"><FaPhoneAlt size={12} className="md:w-3.5 md:h-3.5"/></Button>
              <Button variant="secondary" size="icon" className="h-9 w-9 md:h-12 md:w-12 rounded-lg md:rounded-xl bg-slate-50 border-none shadow-premium hover:shadow-glass hover:text-clinicPrimary transition-all"><FaVideo size={12} className="md:w-3.5 md:h-3.5"/></Button>
              <Button variant="secondary" size="icon" className="h-9 w-9 md:h-12 md:w-12 rounded-lg md:rounded-xl bg-slate-50 border-none shadow-premium hover:shadow-glass hover:text-clinicPrimary transition-all hidden sm:flex"><FaInfoCircle size={12} className="md:w-3.5 md:h-3.5"/></Button>
            </div>
          </div>

          <div className="flex-1 p-6 md:p-10 overflow-y-auto custom-scrollbar bg-slate-50/20 space-y-8 md:space-y-10">
            <div className="flex justify-center">
              <span className="px-4 md:px-5 py-1.5 md:py-2 bg-white/80 border border-slate-100 rounded-full text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.25em] shadow-premium backdrop-blur-sm">March 18, 2026</span>
            </div>
            
            <div className="flex flex-col gap-6 md:gap-8">
              {chatHistory.map((msg) => (
                <div key={msg.id} className={`flex items-start gap-3 md:gap-6 max-w-[90%] md:max-w-[80%] ${msg.isMe ? 'self-end flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl ${msg.isMe ? 'bg-clinicPrimary text-white' : 'bg-slate-900 text-clinicPrimary'} shadow-xl flex items-center justify-center text-[10px] md:text-xs font-bold shrink-0 relative overflow-hidden`}>
                     {msg.initial}
                     <div className={`absolute ${msg.isMe ? 'bottom-0 left-0' : 'top-0 right-0'} w-4 h-4 bg-white/10 -m-2 rounded-full`}></div>
                  </div>
                  <div className={`p-5 md:p-8 ${msg.isMe ? 'bg-clinicPrimary text-white shadow-project' : 'bg-white border border-slate-50 text-slate-700 shadow-premium'} rounded-2xl md:rounded-[32px] ${msg.isMe ? 'rounded-tr-none' : 'rounded-tl-none'} group/msg hover:-translate-y-1 transition-all duration-300`}>
                    <p className="text-[13px] md:text-[15px] font-medium leading-relaxed tracking-tight">{msg.text}</p>
                    <div className={`flex items-center ${msg.isMe ? 'justify-between' : 'justify-end'} gap-2 mt-3 md:mt-4 opacity-60 transition-opacity`}>
                       {msg.isMe && <p className="text-[8px] md:text-[10px] font-bold tracking-widest uppercase">{msg.time}</p>}
                       <div className="flex items-center gap-1">
                          <FaRegClock size={8} className="md:w-2.5 md:h-2.5" />
                          <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest">{msg.isMe ? 'Sent' : msg.time}</span>
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 md:p-8 border-t border-slate-50 bg-white/40 backdrop-blur-xl relative z-10 px-6 md:px-10">
            <div className="flex items-center gap-3 md:gap-5 bg-white p-2 md:p-3 rounded-2xl md:rounded-[32px] border border-slate-50 shadow-premium focus-within:shadow-glass focus-within:border-clinicPrimary/30 transition-all duration-500">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Message..."
                className="flex-1 bg-transparent border-none text-[13px] md:text-[15px] font-medium tracking-tight px-4 md:px-6 outline-none text-slate-700 placeholder:text-slate-300 py-2 md:py-2.5 font-sans"
              />
              <Button 
                variant="accent" 
                size="icon" 
                onClick={handleSendMessage}
                className="h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-[20px] shadow-lg shadow-clinicPrimary/30 transform hover:scale-110 active:scale-95 transition-all shrink-0"
              >
                <FaPaperPlane size={14} className="md:w-4.5 md:h-4.5"/>
              </Button>
            </div>
          </div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[60px] pointer-events-none opacity-50"></div>
        </Card>
      </div>
    </div>
  );
};

export default Communication;
