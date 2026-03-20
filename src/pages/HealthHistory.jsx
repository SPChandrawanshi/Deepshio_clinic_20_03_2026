import React, { useState } from 'react';
import { FaNotesMedical, FaCheckCircle, FaExclamationTriangle, FaSearch, FaPlus, FaFilter, FaFileMedicalAlt, FaHeartbeat, FaPills, FaUserShield, FaNotesMedical as FaMedicalHistory, FaMicroscope, FaExclamationCircle, FaShieldAlt, FaChevronRight, FaDatabase, FaClock } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const HealthHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeNode, setActiveNode] = useState(null);
  const [isResyncing, setIsResyncing] = useState(false);
  
  const records = [
    { id: 1, type: 'Pathological Node', value: 'Diabetes Type 2', date: 'Jan 2024', severity: 'Monitored State', impact: 'Moderate', code: 'E11.9' },
    { id: 2, type: 'Immune Alert', value: 'Penicillin Compound', date: 'Critical Restriction', severity: 'Active Alert', impact: 'High', code: 'Z88.0' },
    { id: 3, type: 'Surgical Procedure', value: 'ACL Reconstruction', date: 'Oct 2021', severity: 'Healed Node', impact: 'Low', code: '0MSW0ZZ' },
    { id: 4, type: 'Pharmaceutical Sync', value: 'Metformin HCl', date: 'Daily Protocol', severity: 'Optimized', impact: 'Standard', code: 'RX-902' },
  ];

  const handleAction = (action, item) => {
    alert(`Clinical Ledger: Initiating "${action}" for Health Node ${item ? item.id : 'Synchronization'}. Authorization verified.`);
  };

  const resyncIntelligence = () => {
    setIsResyncing(true);
    setTimeout(() => {
      setIsResyncing(false);
      alert('Node Synchronization Complete: Historical pathologies aligned with latest diagnostic standards.');
    }, 1500);
  };

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'Active Alert': return 'text-rose-500 bg-rose-50 border-rose-100 shadow-[0_0_15px_rgba(244,63,94,0.3)]';
      case 'Monitored State': return 'text-amber-500 bg-amber-50 border-amber-100 shadow-[0_0_15px_rgba(245,158,11,0.3)]';
      case 'Optimized': return 'text-emerald-500 bg-emerald-50 border-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
      default: return 'text-slate-400 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Clinical Intelligence Hub</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Audit chronic conditions, pathological alerts, and longitudinal clinical interventions.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaMicroscope />}>Deep Audit</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => setIsModalOpen(true)} leftIcon={<FaPlus />}>Register Clinical Entry</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Critical Pathologies', count: '02 Alerts', status: 'Requires Review', icon: <FaExclamationCircle />, color: 'rose' },
          { label: 'Active Protocols', count: '08 Medications', status: 'Synchronized', icon: <FaPills />, color: 'blue' },
          { label: 'Clinical Integrity', count: '100% Valid', status: 'Certified', icon: <FaUserShield />, color: 'emerald' },
          { label: 'Neural Index', count: 'Optimum', status: 'Stable Flow', icon: <FaHeartbeat />, color: 'indigo' }
        ].map((stat, i) => (
          <Card key={i} className="p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-[32px]">
             <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-${stat.color}-50 text-${stat.color}-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}>
                   {React.cloneElement(stat.icon, { size: 24 })}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors">{stat.status}</span>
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
               <FaMedicalHistory className="text-clinicPrimary" /> Longitudinal Partition
            </h3>
            <div className="relative group/search min-w-[350px] w-full md:w-auto">
              <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={14}/>
              <input
                type="text"
                placeholder="Query medical history clusters..."
                className="block w-full pl-16 pr-6 py-5 bg-white border border-slate-100 rounded-[24px] text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left min-w-[900px]">
              <thead className="bg-slate-50/50 text-slate-400 font-black text-[10px] uppercase tracking-[0.25em] border-b border-slate-50">
                <tr>
                  <th className="px-10 py-6">Intelligence Class</th>
                  <th className="px-10 py-6">Description Node</th>
                  <th className="px-10 py-6">Temporal Sync</th>
                  <th className="px-10 py-6 text-center">Severity Factor</th>
                  <th className="px-10 py-6 text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {records.map(record => (
                  <tr key={record.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer" onClick={() => setActiveNode(record)}>
                    <td className="px-10 py-8">
                       <span className="px-5 py-2 bg-white border border-slate-100 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest shadow-soft group-hover:border-clinicPrimary group-hover:text-clinicPrimary transition-all">{record.type}</span>
                    </td>
                    <td className="px-10 py-8">
                       <div className="flex flex-col">
                          <p className="text-[15px] font-black text-slate-900 tracking-tight group-hover:text-clinicPrimary transition-colors uppercase">{record.value}</p>
                          <div className="flex items-center gap-3 mt-2">
                             <span className="text-[9px] font-black text-white bg-slate-900 px-2 py-0.5 rounded-md tracking-widest">{record.code}</span>
                             <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-none">Impact: {record.impact}</span>
                          </div>
                       </div>
                    </td>
                    <td className="px-10 py-8">
                       <div className="flex items-center gap-3 text-slate-400 group-hover:text-slate-600 transition-colors">
                          <FaClock size={12} className="opacity-40" />
                          <span className="text-[12px] font-black uppercase tracking-widest">{record.date}</span>
                       </div>
                    </td>
                    <td className="px-10 py-8">
                       <div className={`mx-auto w-fit px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] border transition-all duration-500 shadow-soft ${getSeverityStyle(record.severity)}`}>
                          {record.severity}
                       </div>
                    </td>
                    <td className="px-10 py-8 text-right">
                       <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Filter Partition', record); }}>
                             <FaFilter size={14}/>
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
           <Card className="p-10 bg-slate-900 border-none shadow-2xl flex flex-col items-center text-center group relative overflow-hidden rounded-[40px]">
              <div className="relative z-10 w-24 h-24 rounded-[32px] bg-white/5 flex items-center justify-center mb-10 border border-white/10 shadow-glass transform group-hover:rotate-12 transition-transform duration-700">
                 <FaDatabase className="text-clinicPrimary" size={32}/>
              </div>
              <div className="relative z-10">
                 <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-4">Integrity Protocol</h3>
                 <p className="text-[13px] text-slate-400 font-bold leading-relaxed mb-10 uppercase tracking-tight">Clinical history sharded and synchronized against global diagnostic benchmarks.</p>
                 <div className="bg-white/5 p-6 rounded-[28px] border border-white/5 shadow-inner-soft group-hover:bg-white/10 transition-colors mb-10">
                    <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[.25em] flex items-center justify-center gap-3">
                       <FaCheckCircle size={14} className="animate-pulse" /> Validated Cluster
                    </p>
                 </div>
                 <Button variant="accent" className="w-full h-16 rounded-[24px] shadow-google transform active:scale-95 transition-all font-black uppercase tracking-[0.2em] text-[10px]" onClick={resyncIntelligence} disabled={isResyncing}>
                   {isResyncing ? 'Processing Shards...' : 'Resync Node Hub'}
                 </Button>
              </div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-clinicPrimary/10 rounded-full blur-[80px] group-hover:bg-clinicPrimary/20 transition-all duration-1000"></div>
           </Card>

           <Card className="p-10 bg-white border-none shadow-premium flex items-center gap-6 group hover:-translate-y-2 transition-all rounded-[40px] cursor-pointer" onClick={() => handleAction('Hardware Security Detail')}>
              <div className="w-16 h-16 rounded-[22px] bg-blue-50 flex items-center justify-center text-clinicPrimary font-black text-2xl border border-blue-100 shadow-soft group-hover:scale-110 group-hover:-rotate-6 transition-all">
                 <FaShieldAlt size={24}/>
              </div>
              <div>
                 <p className="text-[14px] font-black text-slate-900 uppercase tracking-tight leading-none mb-2">GDPR Partition</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">End-to-End Encryption</p>
              </div>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Register Clinical Sequence"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Abort Registration</Button>
            <Button variant="accent" onClick={() => { setIsModalOpen(false); handleAction('Live Protocol Integration'); }} leftIcon={<FaPlus />}>Initialize Record Node</Button>
          </div>
        }
      >
        <div className="space-y-8 p-4 font-sans text-left">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pathological Domain</label>
              <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all cursor-pointer">
                 <option>Pathological Node (Diagnosis)</option>
                 <option>Pharmaceutical Interface (Medication)</option>
                 <option>Surgical Intersection (Procedure)</option>
                 <option>Immune Firewall (Allergy)</option>
                 <option>Lifestyle Component (Habit)</option>
              </select>
           </div>
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Protocol Description</label>
              <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. Type 2 Diabetic Partition" />
           </div>
           <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Risk Severity</label>
                 <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all cursor-pointer">
                    <option>Standard / Background</option>
                    <option>Moderate / Monitor</option>
                    <option>High / Critical</option>
                    <option>Lethal / Bio-Shield</option>
                 </select>
              </div>
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Registry Date</label>
                 <input type="date" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all" />
              </div>
           </div>
        </div>
      </Modal>

      {activeNode && (
        <Modal 
          isOpen={!!activeNode} 
          onClose={() => setActiveNode(null)}
          title="Clinical Node Audit"
          footer={
            <div className="flex gap-4 justify-end w-full px-2">
              <Button variant="secondary" onClick={() => setActiveNode(null)}>Close Dossier</Button>
              <Button variant="accent" onClick={() => handleAction('Full Protocol Export', activeNode)}>Secure Export</Button>
            </div>
          }
        >
          <div className="space-y-8 p-6 text-left font-sans">
             <div className="flex items-center gap-8 p-10 bg-slate-50 rounded-[40px] border border-slate-100 shadow-inner-soft relative overflow-hidden group/modal_head">
                <div className={`w-28 h-28 rounded-[36px] bg-white shadow-premium flex items-center justify-center group-hover/modal_head:scale-110 group-hover/modal_head:rotate-6 transition-all duration-700 ${getSeverityStyle(activeNode.severity)}`}>
                   <FaFileMedicalAlt size={48} />
                </div>
                <div className="relative z-10">
                   <h4 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">{activeNode.value}</h4>
                   <div className="flex items-center gap-4 mt-6">
                      <span className="px-5 py-1.5 bg-slate-900 text-white rounded-xl text-[10px] font-black tracking-widest shadow-lg">{activeNode.code}</span>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.25em]">{activeNode.type} Node</span>
                   </div>
                </div>
                <div className="absolute right-0 top-0 w-32 h-32 bg-clinicPrimary/5 rounded-bl-[80px] pointer-events-none group-hover/modal_head:bg-clinicPrimary/10 transition-all duration-1000"></div>
             </div>
             <div className="grid grid-cols-2 gap-8">
                {[
                  { label: 'Validated On', value: activeNode.date, icon: <FaClock /> },
                  { label: 'Intensity Node', value: activeNode.impact, icon: <FaHeartbeat /> },
                  { label: 'Audit Result', value: activeNode.severity, icon: <FaShieldAlt /> },
                  { label: 'Cluster Logic', value: 'Authorized Partition', icon: <FaDatabase /> },
                ].map(detail => (
                  <div key={detail.label} className="p-8 bg-white border border-slate-100 rounded-[32px] shadow-soft group/detail hover:border-clinicPrimary/30 transition-all">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                        <span className="text-slate-200 group-hover/detail:text-clinicPrimary transition-colors">{detail.icon}</span>
                        {detail.label}
                     </p>
                     <p className="text-[16px] font-black text-slate-800 tracking-tight uppercase">{detail.value}</p>
                  </div>
                ))}
             </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default HealthHistory;
