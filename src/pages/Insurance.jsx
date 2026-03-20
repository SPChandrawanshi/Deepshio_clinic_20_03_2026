import React, { useState } from 'react';
import { FaShieldAlt, FaIdCard, FaBuilding, FaCheckCircle, FaPlus, FaSearch, FaLock, FaMicroscope, FaCreditCard, FaChevronRight, FaPrint, FaRegFileAlt, FaHistory, FaFileInvoiceDollar } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const Insurance = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeProvider, setActiveProvider] = useState(null);

  const providers = [
    { id: 'INS-001', name: 'BUPA Global Core', policy: 'BP-100293-XP', type: 'Private Grid', status: 'Verified Node', yield: '96%', coverage: 'Full Scale' },
    { id: 'INS-002', name: 'AXA PPP Healthcare', policy: 'AX-9920-L', type: 'Institutional', status: 'Active Node', yield: '88%', coverage: 'Managed Node' },
    { id: 'INS-003', name: 'Vitality Health Sync', policy: 'VH-4482-9', type: 'Individual Node', status: 'Audit Pending', yield: '92%', coverage: 'Tier 1' },
    { id: 'INS-004', name: 'Aviva Clinical Care', policy: 'AV-105-NC', type: 'Private Grid', status: 'Verified Node', yield: '98%', coverage: 'Premium Hub' },
  ];

  const handleAction = (action, item) => {
    alert(`Financial Node Sync: Initiating "${action}" for Insurance Node ${item ? item.id : 'Cluster'}. Compliance verified.`);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[40px]">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Insurance Hub</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80">Administrate provider protocols and policy validation.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="flex-1 lg:flex-none rounded-xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" leftIcon={<FaHistory size={12}/>} onClick={() => handleAction('Global Claims Audit')}>Audit</Button>
           <Button variant="accent" size="lg" className="flex-1 lg:flex-none rounded-xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" onClick={() => setIsModalOpen(true)} leftIcon={<FaPlus size={12}/>}>Link Node</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {[
          { label: 'Policies', count: '1,024', status: 'Sync', icon: <FaShieldAlt />, color: 'blue' },
          { label: 'Approved', count: '94.2%', status: 'Standard', icon: <FaCheckCircle />, color: 'emerald' },
          { label: 'Pending', count: '18', status: 'Requires Sync', icon: <FaLock />, color: 'amber' },
          { label: 'Revenue Node', count: '$240k', status: 'Yield', icon: <FaFileInvoiceDollar />, color: 'indigo' }
        ].map((stat, i) => (
          <Card key={i} className="p-6 md:p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-3xl md:rounded-[32px]">
             <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-${stat.color}-50 text-${stat.color}-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}>
                   {React.cloneElement(stat.icon, { size: 20 })}
                </div>
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors">{stat.status}</span>
             </div>
             <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 md:mb-2 opacity-60">{stat.label}</p>
             <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase">{stat.count}</h3>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        <div className="lg:col-span-8 space-y-6 md:space-y-10">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {providers.map(p => (
                <Card key={p.id} className="p-6 md:p-10 border-none shadow-premium bg-white group cursor-pointer hover:border-clinicPrimary/20 hover:shadow-google transition-all duration-500 relative overflow-hidden rounded-3xl md:rounded-[40px] border border-transparent shadow-soft" onClick={() => setActiveProvider(p)}>
                   <div className="absolute -top-10 -right-10 w-32 h-32 bg-clinicPrimary/5 rounded-full blur-[30px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
                   <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-10 relative z-10 transition-all">
                      <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl md:rounded-[24px] bg-slate-50 text-clinicPrimary flex items-center justify-center shadow-soft group-hover:bg-clinicPrimary group-hover:text-white md:group-hover:rotate-6 transition-all duration-500 shrink-0">
                         <FaBuilding size={20} className="md:w-6 md:h-6"/>
                      </div>
                      <div className="min-w-0">
                         <h4 className="text-[16px] md:text-[18px] font-black text-slate-900 leading-none uppercase tracking-tight truncate">{p.name}</h4>
                         <p className="text-[9px] md:text-[10px] font-black text-clinicPrimary mt-2 md:mt-3 uppercase tracking-[0.2em]">{p.type}</p>
                      </div>
                   </div>
                   <div className="space-y-5 md:space-y-6 relative z-10">
                      <div className="flex justify-between items-center text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-400">
                         <span>Protocol</span>
                         <span className="text-slate-900">{p.policy}</span>
                      </div>
                      <div className="flex justify-between items-center bg-slate-50/50 p-4 rounded-xl md:rounded-2xl border border-slate-50 gap-3">
                         <div className={`px-3 md:px-4 py-1.5 rounded-lg md:rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-widest transition-all shadow-soft truncate ${p.status === 'Verified Node' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                            {p.status}
                         </div>
                         <button className="text-[9px] md:text-[10px] font-black text-slate-300 hover:text-clinicPrimary transition-colors uppercase tracking-[0.2em] whitespace-nowrap" onClick={(e) => { e.stopPropagation(); handleAction('Modify Node Details', p); }}>Audit</button>
                      </div>
                   </div>
                </Card>
              ))}
           </div>
 
           <Card className="p-8 md:p-12 border-4 border-dashed border-slate-100 bg-slate-50/30 flex flex-col items-center justify-center text-center group hover:border-clinicPrimary/30 transition-all rounded-3xl md:rounded-[40px] cursor-pointer shadow-inner-soft" onClick={() => setIsModalOpen(true)}>
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl md:rounded-[32px] flex items-center justify-center mb-6 md:mb-8 shadow-premium group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                 <FaPlus className="text-clinicPrimary md:w-6 md:h-6" size={20}/>
              </div>
              <h3 className="text-base md:text-lg font-black uppercase tracking-tighter text-slate-900 mb-2 md:mb-4">Link New Policy</h3>
              <p className="text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed max-w-sm">Synchronize new coverage protocols.</p>
           </Card>
        </div>

        <div className="lg:col-span-4 space-y-6 md:space-y-8">
           <Card className="p-8 md:p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-3xl md:rounded-[40px]">
              <FaShieldAlt className="absolute -right-16 -bottom-16 text-white/5 text-[220px] md:text-[280px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <h3 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.2em] md:tracking-[0.25em] mb-8 md:mb-12 relative z-10 flex items-center gap-3 md:gap-4 leading-none transition-all">
                 <FaMicroscope size={12} className="md:w-3.5 md:h-3.5" /> Auditor Node
              </h3>
              <div className="space-y-6 md:space-y-8 relative z-10">
                 <div className="flex justify-between items-center text-white">
                    <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-tight opacity-60">Pending Cases</span>
                    <span className="text-xl md:text-2xl font-black tracking-tighter uppercase leading-none">14</span>
                 </div>
                 <div className="flex justify-between items-center text-white transition-all">
                    <span className="text-[11px] md:text-[12px] font-bold uppercase tracking-tight opacity-60">Success Yield</span>
                    <span className="text-xl md:text-2xl font-black text-emerald-400 tracking-tighter uppercase leading-none">86%</span>
                 </div>
                 <div className="pt-6 md:pt-8 border-t border-white/5 space-y-5 md:space-y-6 transition-all">
                    <div className="flex justify-between items-center mb-1.5 md:mb-2">
                       <span className="text-[11px] md:text-[12px] font-bold text-slate-500 uppercase tracking-tight">Shard Value</span>
                       <span className="text-xl md:text-2xl font-black text-clinicPrimary tracking-tighter uppercase leading-none">$12,450</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden shadow-inner">
                       <div className="bg-clinicPrimary h-full shadow-[0_0_15px_rgba(46,167,184,0.6)]" style={{ width: '65%' }}></div>
                    </div>
                 </div>
              </div>
              <Button variant="accent" className="w-full mt-8 md:mt-10 h-12 md:h-14 rounded-xl md:rounded-2xl shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest relative z-10" onClick={() => handleAction('Initialize Deep Audit')}>Deep Audit</Button>
           </Card>
 
           <Card className="p-8 md:p-10 border-none shadow-premium bg-white group hover:shadow-google transition-all rounded-3xl md:rounded-[40px] cursor-pointer" onClick={() => handleAction('Provider Grid Access')}>
              <h4 className="text-[10px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] md:tracking-[0.25em] mb-6 md:mb-8 flex items-center gap-3 md:gap-4 leading-none transition-all">
                 <FaCreditCard size={12} className="text-clinicPrimary" /> <span className="uppercase">provider grid node</span>
              </h4>
              <p className="text-[12px] md:text-[13px] font-bold text-slate-600 leading-relaxed uppercase tracking-tighter mb-6 md:mb-8 transition-all">92% of BUPA claim nodes are validated within 48 hours.</p>
              <div className="flex items-center justify-between p-4 md:p-5 bg-slate-50 rounded-xl md:rounded-2xl border border-slate-100 group-hover:bg-white transition-all">
                 <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">Stability</span>
                 <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              </div>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Synchronize Global Insurance node"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Abort Sync</Button>
            <Button variant="accent" onClick={() => { setIsModalOpen(false); handleAction('Policy Node Registry'); }} leftIcon={<FaPlus />}>Finalize Registry</Button>
          </div>
        }
      >
        <div className="space-y-8 p-4 font-sans text-left">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Provider Institutional Alias</label>
              <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all cursor-pointer">
                 <option>BUPA Global Core</option>
                 <option>AXA PPP Healthcare Grid</option>
                 <option>Vitality Strategic Node</option>
                 <option>Individual Self-Funded Shard</option>
              </select>
           </div>
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Policy Identification Number</label>
              <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. POL-8829-NC" />
           </div>
           <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 shadow-soft">
              <p className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] leading-relaxed">System Verification: Policy nodes are validated against the Global Insurance Registry (GIR) in real-time.</p>
           </div>
        </div>
      </Modal>

      {activeProvider && (
        <Modal 
          isOpen={!!activeProvider} 
          onClose={() => setActiveProvider(null)}
          title="Insurance Node auditor"
          footer={
            <div className="flex gap-4 justify-end w-full px-2">
              <Button variant="secondary" onClick={() => setActiveProvider(null)}>Close Dossier</Button>
              <Button variant="accent" onClick={() => handleAction('Full Case Report', activeProvider)} leftIcon={<FaRegFileAlt />}>Export Case Artifact</Button>
            </div>
          }
        >
          <div className="space-y-8 p-4 text-left">
             <div className="flex items-center gap-8 p-8 bg-slate-50 rounded-[40px] border border-slate-100 shadow-inner-soft">
                <div className="w-24 h-24 bg-white rounded-[32px] shadow-premium flex items-center justify-center text-clinicPrimary font-black text-3xl border border-slate-50 rotate-3 transform hover:rotate-0 transition-transform duration-500">
                   {activeProvider.yield.replace('%', '')}
                </div>
                <div>
                   <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">{activeProvider.name}</h4>
                   <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{activeProvider.id} • POLICY {activeProvider.policy}</p>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Network Class', value: activeProvider.type, color: 'blue' },
                  { label: 'Validation Sync', value: activeProvider.status, color: 'emerald' },
                  { label: 'Historical Yield', value: activeProvider.yield, color: 'indigo' },
                  { label: 'Coverage Tier', value: activeProvider.coverage, color: 'rose' }
                ].map(item => (
                  <div key={item.label} className="p-6 bg-white border border-slate-100 rounded-[28px] shadow-soft hover:shadow-google transition-all cursor-pointer group/card border-l-4 border-l-transparent hover:border-l-clinicPrimary">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{item.label}</p>
                     <p className={`text-[15px] font-black text-slate-800 uppercase tracking-tight`}>{item.value}</p>
                  </div>
                ))}
             </div>
             <div className="p-8 bg-slate-900 rounded-[32px] flex items-center justify-between group cursor-pointer" onClick={() => handleAction('Deep Verification Sync', activeProvider)}>
                <div>
                   <p className="text-[12px] font-bold text-white uppercase tracking-tight mb-1">GIR Verification Hash</p>
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">MD5/SHA-256 Validated</p>
                </div>
                <FaShieldAlt className="text-clinicPrimary group-hover:scale-125 transition-transform" size={24}/>
             </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Insurance;
