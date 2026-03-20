import React, { useState } from 'react';
import { FaUserMd, FaPlus, FaSearch, FaFileInvoice, FaCheckCircle, FaExclamationCircle, FaExchangeAlt, FaHistory, FaBuilding, FaChevronRight, FaPrint, FaRegFileAlt, FaMicroscope, FaDownload } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const Referrals = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeReferral, setActiveReferral] = useState(null);

  const referrals = [
    { id: 'REF-801', doctor: 'Dr. Gregory House', clinic: 'Princeton Plainsboro', date: 'Mar 10, 2026', type: 'Incoming Node', status: 'Validated', priority: 'High' },
    { id: 'REF-802', doctor: 'Dr. Stephen Strange', clinic: 'Sanctum Medical', date: 'Feb 25, 2026', type: 'Outgoing Node', status: 'Synchronized', priority: 'Medium' },
    { id: 'REF-803', doctor: 'Dr. Meredith Grey', clinic: 'Grey Sloan Memorial', date: 'Feb 15, 2026', type: 'Incoming Node', status: 'Preliminary', priority: 'Low' },
    { id: 'REF-804', doctor: 'Dr. James Wilson', clinic: 'Princeton Oncology', date: 'Mar 12, 2026', type: 'Incoming Node', status: 'Validated', priority: 'High' },
  ];

  const handleAction = (action, ref) => {
    alert(`Clinical Sync: Initiating "${action}" for Referral Node ${ref ? ref.id : 'Cluster'}. Authentication confirmed.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Referral Exchange Hub</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Administrate cross-institutional clinical referrals and practitioner sync nodes.</p>
        </div>
        <div className="flex gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="flex-1 lg:flex-none rounded-[24px] h-14 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest" leftIcon={<FaHistory />} onClick={() => handleAction('Full Audit Log')}>Audit History</Button>
           <Button variant="accent" size="lg" className="flex-1 lg:flex-none rounded-[24px] h-14 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest" onClick={() => setIsModalOpen(true)} leftIcon={<FaPlus />}>Initialize Referral</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Active Inbound', count: '124', delta: '+8.2%', icon: <FaUserMd />, color: 'blue' },
          { label: 'Pending Outbound', count: '12', delta: 'Requires Sync', icon: <FaExchangeAlt />, color: 'purple' },
          { label: 'Sync Compliance', count: '99.2%', delta: 'Audited', icon: <FaCheckCircle />, color: 'emerald' },
          { label: 'Practitioner Nodes', count: '48', delta: 'Active Directory', icon: <FaBuilding />, color: 'indigo' }
        ].map((stat, i) => (
          <Card key={i} className="p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-[32px]">
             <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-${stat.color}-50 text-${stat.color}-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}>
                   {React.cloneElement(stat.icon, { size: 24 })}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors uppercase">{stat.delta}</span>
             </div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 opacity-60">{stat.label}</p>
             <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{stat.count}</h3>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <Card className="lg:col-span-9 p-0 overflow-hidden border-none shadow-premium bg-white rounded-[40px]">
          <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-50/20">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] flex items-center gap-4">
               <FaExchangeAlt className="text-clinicPrimary" /> exchange ledger partition
            </h3>
            <div className="relative group/search min-w-[350px] w-full md:w-auto">
              <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={14}/>
              <input 
                type="text" 
                placeholder="Query referral nodes..." 
                className="block w-full pl-16 pr-6 py-5 bg-white border border-slate-100 rounded-[28px] text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left min-w-[1000px]">
              <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] border-b border-slate-50">
                <tr>
                  <th className="px-10 py-6">Intelligence node</th>
                  <th className="px-10 py-6">Temporal sync</th>
                  <th className="px-10 py-6 text-center">Referral class</th>
                  <th className="px-10 py-6 text-center">Compliance</th>
                  <th className="px-10 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {referrals.map(ref => (
                  <tr key={ref.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer border-l-4 border-transparent hover:border-clinicPrimary" onClick={() => setActiveReferral(ref)}>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-white shadow-premium text-clinicPrimary flex items-center justify-center border border-slate-50 transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500 font-black text-xs">
                           <FaUserMd size={24}/>
                        </div>
                        <div>
                          <p className="text-[15px] font-black text-slate-900 group-hover:text-clinicPrimary transition-colors leading-none uppercase tracking-tight">{ref.doctor}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3">{ref.clinic} • {ref.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8 text-[12px] font-bold text-slate-500 uppercase tracking-widest">{ref.date}</td>
                    <td className="px-10 py-8 text-center">
                       <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all duration-300 shadow-soft ${ref.type === 'Incoming Node' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-purple-50 text-purple-600 border-purple-100'}`}>{ref.type}</span>
                    </td>
                    <td className="px-10 py-8 text-center">
                       <div className={`flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest ${ref.status === 'Validated' ? 'text-emerald-500' : 'text-amber-500'}`}>
                          {ref.status === 'Validated' ? <FaCheckCircle size={12}/> : <FaExclamationCircle size={12}/>}
                          {ref.status}
                       </div>
                    </td>
                    <td className="px-10 py-8 text-right">
                       <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:bg-blue-50 hover:border-blue-100 hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('View Artifact', ref); }}>
                             <FaRegFileAlt size={14}/>
                          </button>
                          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-indigo-500 hover:bg-indigo-50 hover:border-indigo-100 hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Print Intelligence', ref); }}>
                             <FaPrint size={14}/>
                          </button>
                          <button className="w-10 h-10 rounded-xl bg-clinicPrimary text-white shadow-google flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
                             <FaChevronRight size={12}/>
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="lg:col-span-3 space-y-8">
           <Card className="p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[40px]">
              <FaFileInvoice className="absolute -right-12 -bottom-12 text-white/5 text-[240px] rotate-12 transition-transform group-hover:rotate-6 duration-1000 pointer-events-none"/>
              <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-10 relative z-10 flex items-center gap-4">
                 <FaHistory /> Inflow Stats
              </h3>
              <div className="space-y-6 relative z-10">
                 <div className="p-6 bg-white/5 rounded-[32px] border border-white/5 shadow-glass">
                    <p className="text-[28px] font-black text-white tracking-tighter mb-2">14</p>
                    <p className="text-[10px] font-black text-clinicPrimary uppercase tracking-widest leading-none">Incoming Protocols</p>
                 </div>
                 <div className="p-6 bg-white/5 rounded-[32px] border border-white/5 shadow-glass">
                    <p className="text-[28px] font-black text-white tracking-tighter mb-2">08</p>
                    <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest leading-none">Outgoing Dispatches</p>
                 </div>
              </div>
              <div className="mt-10 p-5 bg-clinicPrimary/20 rounded-2xl border border-clinicPrimary/10">
                 <p className="text-[9px] font-black text-clinicPrimary uppercase tracking-widest leading-relaxed">System sync: 100% of referrals were routed via scientific grid v4.0.2</p>
              </div>
           </Card>
           
           <Card className="p-10 border-none shadow-premium bg-white group hover:shadow-google transition-all rounded-[40px] cursor-pointer" onClick={() => handleAction('Global Archive Access')}>
              <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] mb-8 flex items-center gap-4 leading-none">
                 <FaExchangeAlt className="text-clinicPrimary" /> Core Exchange
              </h4>
              <div className="space-y-4">
                 {[
                   { label: 'Bulk Export Nodes', icon: <FaDownload /> },
                   { label: 'System Reconciliation', icon: <FaMicroscope /> }
                 ].map(op => (
                   <div key={op.label} className="w-full h-14 flex items-center justify-between px-6 bg-slate-50 rounded-2xl border border-slate-100 hover:bg-white transition-all group/op">
                      <span className="text-[11px] font-black text-slate-400 group-hover/op:text-slate-900 transition-colors uppercase tracking-tight">{op.label}</span>
                      <span className="text-slate-200 group-hover/op:text-clinicPrimary transition-colors">{op.icon}</span>
                   </div>
                 ))}
              </div>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Initialize institutional Referral node"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Discard Draft</Button>
            <Button variant="accent" onClick={() => { setIsModalOpen(false); handleAction('Referral Node Registry'); }} leftIcon={<FaPlus />}>Finalize Registry</Button>
          </div>
        }
      >
        <div className="space-y-8 p-4 font-sans text-left">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Target Professional Identity</label>
              <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. Dr. Arthur Conan Doyle" />
           </div>
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Exchange protocol Direction</label>
              <div className="grid grid-cols-2 gap-4">
                 <button className="py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest hover:border-clinicPrimary hover:bg-white hover:text-clinicPrimary transition-all">Incoming Node</button>
                 <button className="py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-widest hover:border-clinicPrimary hover:bg-white hover:text-clinicPrimary transition-all">Outgoing Node</button>
              </div>
           </div>
           <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 shadow-soft">
              <p className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] leading-relaxed">Warning: New referral nodes will trigger an automated medical history transfer request unless encrypted flags are set.</p>
           </div>
        </div>
      </Modal>

      {activeReferral && (
        <Modal 
          isOpen={!!activeReferral} 
          onClose={() => setActiveReferral(null)}
          title="Referral Node auditor"
          footer={
            <div className="flex gap-4 justify-end w-full px-2">
              <Button variant="secondary" onClick={() => setActiveReferral(null)}>Close Auditor</Button>
              <Button variant="accent" onClick={() => handleAction('Full Case Export', activeReferral)} leftIcon={<FaRegFileAlt />}>Export Case Artifact</Button>
            </div>
          }
        >
          <div className="space-y-8 p-4 text-left">
             <div className="flex items-center gap-8 p-8 bg-slate-50 rounded-[40px] border border-slate-100 shadow-inner-soft">
                <div className="w-24 h-24 bg-white rounded-[32px] shadow-premium flex items-center justify-center text-clinicPrimary font-black text-3xl border border-slate-50 rotate-3 transform hover:rotate-0 transition-transform duration-500">
                   {activeReferral.priority[0]}
                </div>
                <div>
                   <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">{activeReferral.doctor}</h4>
                   <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{activeReferral.clinic} • {activeReferral.id}</p>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Priority Node', value: activeReferral.priority, color: 'rose' },
                  { label: 'Validation state', value: activeReferral.status, color: 'emerald' },
                  { label: 'temporal node', value: activeReferral.date, color: 'blue' },
                  { label: 'Protocol class', value: activeReferral.type, color: 'indigo' }
                ].map(item => (
                  <div key={item.label} className="p-6 bg-white border border-slate-100 rounded-[28px] shadow-soft hover:shadow-google transition-all cursor-pointer group/card border-l-4 border-l-transparent hover:border-l-clinicPrimary">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{item.label}</p>
                     <p className={`text-[15px] font-black text-slate-800 uppercase tracking-tight`}>{item.value}</p>
                  </div>
                ))}
             </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Referrals;
