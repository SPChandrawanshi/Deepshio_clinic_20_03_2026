import React, { useState } from 'react';
import { FaUsers, FaSms, FaEnvelope, FaPaperPlane, FaSearch, FaHistory, FaCheckCircle, FaFilter, FaLayerGroup, FaBolt, FaChartLine, FaDownload, FaSync, FaExclamationTriangle, FaBullhorn, FaMicroscope, FaBrain } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const BulkMessaging = () => {
  const [activeTab, setActiveTab] = useState('new');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [channel, setChannel] = useState('sms');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [message, setMessage] = useState('');

  const groups = [
    { name: 'All Patients', count: 1240, segment: 'Global Domain' },
    { name: 'Post-Op (Rehab)', count: 85, segment: 'Clinical Priority' },
    { name: 'Pending Initial Assessment', count: 24, segment: 'Intake Queue' },
    { name: 'Insurance Waiting', count: 42, segment: 'Billing Standby' },
  ];

  const recentCampaigns = [
    { id: 'CAMP-902', name: 'Winter Wellness Sync', type: 'Email', sentTo: '1.2k', date: 'Jan 15, 2026', status: 'Completed', yield: '14%' },
    { id: 'CAMP-905', name: 'Post-Op Protocol Delta', type: 'SMS', sentTo: '85', date: 'Feb 02, 2026', status: 'Completed', yield: '92%' },
    { id: 'CAMP-910', name: 'Waitlist Node Optimization', type: 'SMS', sentTo: '24', date: 'Feb 18, 2026', status: 'In Progress', yield: 'N/A' },
  ];

  const handleAction = (action) => {
    alert(`Bulk Intelligence: Initiating "${action}" for Clinical Outreach Node. Handshake verified.`);
  };

  const runCampaignLaunch = () => {
    if (!selectedGroup || !message) {
      alert('Logical Error: Destination Node and Payload required for transmission.');
      return;
    }
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setIsPreviewOpen(false);
      alert('Campaign Synchronized: Mass transmission executed across all target clinical nodes.');
    }, 2000);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[40px]">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Campaign Logic</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80">Orchestrate clinical outreach nodes.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="flex-1 lg:flex-none rounded-xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" onClick={() => handleAction('Review Engagement History')} leftIcon={<FaHistory size={12}/>}>Audit</Button>
           <Button variant="accent" size="lg" className="flex-1 lg:flex-none rounded-xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" onClick={() => handleAction('Sync Marketing Nodes')} leftIcon={<FaSync size={12} />}>Sync</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
           <Card className="p-0 border-none shadow-premium bg-white rounded-3xl md:rounded-[40px] overflow-hidden transition-all duration-500">
              <div className="flex bg-slate-50/50 p-1.5 md:p-2 border-b border-slate-50">
                <button 
                  onClick={() => setActiveTab('new')}
                  className={`flex-1 py-3.5 md:py-5 rounded-xl md:rounded-[22px] text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'new' ? 'bg-white text-clinicPrimary shadow-soft border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  New Campaign
                </button>
                <button 
                  onClick={() => setActiveTab('history')}
                  className={`flex-1 py-3.5 md:py-5 rounded-xl md:rounded-[22px] text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-white text-clinicPrimary shadow-soft border border-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  History
                </button>
              </div>

              {activeTab === 'new' ? (
                <div className="p-6 md:p-10 space-y-8 md:space-y-10 animate-in slide-in-from-bottom-2 duration-500">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                      <div className="space-y-3 md:space-y-4">
                         <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[.3em] ml-2 md:ml-4 flex items-center gap-3">
                            <FaUsers size={12} className="text-clinicPrimary" /> Segment
                         </label>
                         <div className="relative group">
                            <select 
                              className="w-full pl-6 md:pl-8 pr-12 py-4 md:py-5 bg-slate-50 border border-slate-100 rounded-xl md:rounded-[24px] text-[12px] md:text-[13px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all appearance-none cursor-pointer"
                              value={selectedGroup}
                              onChange={(e) => setSelectedGroup(e.target.value)}
                            >
                               <option value="">Select Destination Cluster...</option>
                               {groups.map(g => (
                                 <option key={g.name} value={g.name}>{g.name} ({g.count})</option>
                               ))}
                            </select>
                            <FaLayerGroup size={12} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" />
                         </div>
                      </div>
                      <div className="space-y-3 md:space-y-4">
                         <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[.3em] ml-2 md:ml-4 flex items-center gap-3">
                            <FaBolt size={12} className="text-clinicPrimary" /> Medium
                         </label>
                         <div className="grid grid-cols-2 gap-3 md:gap-4">
                            {[
                               { id: 'sms', label: 'SMS', icon: <FaSms /> },
                               { id: 'email', label: 'Email', icon: <FaEnvelope /> }
                            ].map(item => (
                               <button 
                                 key={item.id}
                                 onClick={() => setChannel(item.id)}
                                 className={`flex items-center justify-center gap-2 md:gap-4 py-4 md:py-5 rounded-xl md:rounded-[24px] text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all border ${channel === item.id ? 'bg-clinicPrimary text-white shadow-google border-clinicPrimary' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'}`}
                               >
                                  {item.icon} {item.label}
                               </button>
                            ))}
                         </div>
                      </div>
                   </div>

                   <div className="space-y-3 md:space-y-4">
                      <div className="flex justify-between items-center px-2 md:px-4">
                         <label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[.3em] flex items-center gap-3">
                            <FaBullhorn size={12} className="text-clinicPrimary" /> Content
                         </label>
                         <span className="text-[8px] md:text-[9px] font-black text-slate-300 uppercase tracking-widest">{message.length}/160</span>
                      </div>
                      <textarea 
                        className="w-full h-40 md:h-48 p-6 md:p-8 bg-slate-50 border border-slate-100 rounded-2xl md:rounded-[32px] text-[14px] md:text-[15px] font-bold text-slate-800 outline-none focus:ring-4 focus:ring-clinicPrimary/5 resize-none shadow-inner-soft placeholder:text-slate-200 tracking-tight"
                        placeholder="Define clinical message parameters..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                   </div>
 
                   <div className="flex flex-col md:flex-row justify-end items-center gap-4 md:gap-6 pt-4 border-t border-slate-50">
                      <p className="text-[9px] md:text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] italic">Pre-transmission validation</p>
                      <Button 
                        variant="accent" 
                        size="lg"
                        className="w-full md:w-auto rounded-3xl h-14 md:h-16 px-8 md:px-12 shadow-google transition-all active:scale-95 text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] group"
                        onClick={() => setIsPreviewOpen(true)}
                        leftIcon={<FaPaperPlane size={12} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                      >
                         Execute Handshake
                      </Button>
                   </div>
                </div>
              ) : (
                <div className="animate-in fade-in duration-500">
                   <div className="overflow-x-auto custom-scrollbar">
                      <table className="w-full text-left min-w-[800px]">
                         <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[.4em] border-b border-slate-100">
                            <tr>
                               <th className="px-10 py-6">Campaign UID</th>
                               <th className="px-10 py-6">Transmission Density</th>
                               <th className="px-10 py-6">Date Node</th>
                               <th className="px-10 py-6">Yield Delta</th>
                               <th className="px-10 py-6 text-right">Actions</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-50">
                            {recentCampaigns.map(camp => (
                              <tr key={camp.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer border-l-4 border-transparent hover:border-clinicPrimary">
                                 <td className="px-10 py-8">
                                    <div className="flex items-center gap-5">
                                       <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-soft ${camp.type === 'SMS' ? 'bg-blue-50 text-blue-500' : 'bg-purple-50 text-purple-500'} group-hover:scale-110 transition-transform`}>
                                          {camp.type === 'SMS' ? <FaSms /> : <FaEnvelope />}
                                       </div>
                                       <div>
                                          <span className="text-[15px] font-black text-slate-900 uppercase tracking-tight leading-none mb-2 block group-hover:text-clinicPrimary transition-colors">{camp.name}</span>
                                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{camp.id}</span>
                                       </div>
                                    </div>
                                 </td>
                                 <td className="px-10 py-8 text-[15px] font-black text-slate-700 tracking-tighter">{camp.sentTo} Destinations</td>
                                 <td className="px-10 py-8 text-[11px] font-black text-slate-500 tracking-widest uppercase">{camp.date}</td>
                                 <td className="px-10 py-8">
                                    <div className="flex items-center gap-3">
                                       <span className={`text-[11px] font-black uppercase tracking-widest ${camp.status === 'Completed' ? 'text-emerald-500' : 'text-amber-500 animate-pulse'}`}>
                                          {camp.status}
                                       </span>
                                       <span className="text-[10px] font-black text-slate-300 bg-slate-50 px-3 py-1 rounded-lg border border-slate-100">{camp.yield} Flow</span>
                                    </div>
                                 </td>
                                 <td className="px-10 py-8 text-right">
                                    <button onClick={(e) => { e.stopPropagation(); handleAction(`Audit ${camp.id}`); }} className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all shadow-soft"><FaChartLine size={12}/></button>
                                 </td>
                              </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>
              )}
           </Card>
        </div>

        <div className="lg:col-span-4 space-y-6 md:space-y-10">
           <Card className="p-6 md:p-10 bg-slate-900 text-white border-none shadow-premium relative overflow-hidden group rounded-3xl md:rounded-[40px]">
              <FaBullhorn className="absolute -right-16 -bottom-16 text-white/5 text-[200px] md:text-[280px] rotate-12 transition-transform group-hover:rotate-6 duration-1000 pointer-events-none"/>
              <h3 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-8 md:mb-12 relative z-10 flex items-center gap-4">
                 <FaBolt size={12} /> Operational Credits
              </h3>
              <div className="space-y-8 md:space-y-10 relative z-10">
                 <div className="p-6 md:p-8 bg-white/5 rounded-2xl md:rounded-[32px] border border-white/5 space-y-4 md:space-y-6">
                    <div className="flex flex-col gap-2 text-[10px] md:text-[11px] font-black uppercase tracking-[.25em] text-slate-400">
                       <span>SMS Nodes</span>
                       <span className="text-white text-lg md:text-xl tracking-tighter">4,285 Available</span>
                    </div>
                    <div className="w-full h-2 md:h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                       <div className="bg-clinicPrimary h-full rounded-full shadow-[0_0_15px_rgba(46,167,184,0.3)]" style={{ width: '65%' }}></div>
                    </div>
                    <Button variant="secondary" className="w-full h-12 md:h-14 rounded-xl md:rounded-2xl bg-white/5 border border-white/5 hover:bg-clinicPrimary hover:border-clinicPrimary transition-all font-black text-[9px] md:text-[10px] uppercase tracking-widest text-white shadow-soft" onClick={() => handleAction('Credit Acquisition')}>Recharge Nodes</Button>
                 </div>
              </div>
              <div className="mt-8 md:mt-10 p-6 md:p-8 bg-blue-500/10 rounded-2xl md:rounded-[32px] border border-blue-500/20 relative z-10 group-hover:bg-blue-500/20 transition-all border-l-4 border-l-clinicPrimary shadow-soft">
                 <p className="text-[9px] md:text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mb-3 md:mb-4 flex items-center gap-3"><FaExclamationTriangle size={10} /> Compliance active</p>
                 <p className="text-[12px] md:text-[13px] font-bold text-slate-300 leading-relaxed italic opacity-80">
                    "GDPR/TCPA Protocol: Ensure all transmission nodes have authenticated status."
                 </p>
              </div>
           </Card>

           <Card className="p-8 md:p-10 bg-white border-none shadow-premium flex flex-col items-center text-center group hover:-translate-y-1 transition-all rounded-3xl md:rounded-[40px] cursor-pointer" onClick={() => handleAction('Strategic Outreach Session')}>
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl md:rounded-[32px] bg-slate-50 flex items-center justify-center text-clinicPrimary border border-slate-50 shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-6 md:mb-8">
                 <FaBrain size={28} className="md:w-8 md:h-8" />
              </div>
              <h4 className="text-lg md:text-xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3 md:mb-4">Outreach AI</h4>
              <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-relaxed opacity-60">Leverage stochastic modeling to maximize patient reactivation.</p>
              <Button variant="secondary" className="w-full mt-8 md:mt-10 h-12 md:h-14 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[9px] md:text-[10px] shadow-soft border-none hover:shadow-google">Initialize</Button>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isPreviewOpen} 
        onClose={() => !isSyncing && setIsPreviewOpen(false)}
        title="Transmission Preview Handshake"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsPreviewOpen(false)} disabled={isSyncing}>Abort Command</Button>
            <Button variant="accent" onClick={runCampaignLaunch} disabled={isSyncing} leftIcon={isSyncing ? null : <FaPaperPlane />}>
              {isSyncing ? 'Executing Sync...' : 'Launch Global Transmission'}
            </Button>
          </div>
        }
      >
        <div className="space-y-8 p-4 text-left font-sans">
           <div className="flex items-center gap-8 p-8 bg-slate-50 rounded-[40px] border border-slate-100 shadow-inner-soft">
              <div className="w-20 h-20 bg-white rounded-[28px] shadow-premium flex items-center justify-center text-clinicPrimary">
                 {channel === 'sms' ? <FaSms size={28}/> : <FaEnvelope size={28}/>}
              </div>
              <div>
                 <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">Target: {selectedGroup}</h4>
                 <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mt-2">{groups.find(g => g.name === selectedGroup)?.count || 0} Destination Nodes Authenticated</p>
              </div>
           </div>
           <div className="p-10 bg-white border border-slate-100 rounded-[32px] shadow-premium relative group">
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] mb-6 border-b border-slate-50 pb-4">Payload Visualization</p>
              <p className="text-[15px] font-bold text-slate-700 leading-relaxed tracking-tight italic">
                 "{message || 'Awaiting Payload Definition...'}"
              </p>
              <FaMicroscope className="absolute right-8 bottom-8 text-slate-50 text-5xl group-hover:scale-125 transition-transform" />
           </div>
           <div className="flex items-center gap-6 p-6 bg-blue-50/50 rounded-[28px] border border-blue-100">
              <FaExclamationTriangle className="text-blue-500 animate-pulse" />
              <p className="text-[11px] font-black text-blue-700 uppercase tracking-widest leading-relaxed">System is ready for mass deployment. Error margin verified at 0.02%.</p>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default BulkMessaging;
