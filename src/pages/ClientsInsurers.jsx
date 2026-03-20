import React, { useState } from 'react';
import { FaUsers, FaPlus, FaSearch, FaHistory, FaShieldAlt, FaEllipsisV, FaCheckCircle, FaTimesCircle, FaBuilding, FaKey, FaHandshake, FaChartBar, FaGlobe, FaLock, FaExternalLinkAlt, FaDatabase, FaExchangeAlt, FaUserShield, FaChevronRight } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const ClientsInsurers = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeAccount, setActiveAccount] = useState(null);

  const clients = [
    { id: 'EXT-501', name: 'Bupa Health UK Core', email: 'portal@bupa.co.uk', activeAppointments: 124, status: 'Active Node', permissions: ['Calendar', 'Booking'], lastLogin: '2h ago', yield: '96%' },
    { id: 'EXT-502', name: 'AXA PPP Healthcare Grid', email: 'admin@axappp.com', activeAppointments: 86, status: 'Active Node', permissions: ['Calendar', 'Booking', 'Billing'], lastLogin: '5h ago', yield: '88%' },
    { id: 'EXT-503', name: 'Aviva Insurance Hub', email: 'bookings@aviva.co.uk', activeAppointments: 42, status: 'Restricted', permissions: ['Calendar'], lastLogin: '1d ago', yield: '92%' },
    { id: 'EXT-504', name: 'Vitality Strategic Health', email: 'external@vitality.co.uk', activeAppointments: 18, status: 'Inactive', permissions: [], lastLogin: 'Never', yield: '0%' },
  ];

  const handleAction = (action, item) => {
    alert(`External Gate Sync: Initiating "${action}" for Entity ${item ? item.id : 'Cluster'}. Security Hash Verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Institutional Gateways</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Administrate external insurance accounts, cross-institutional access nodes, and booking permissions.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaHistory />} onClick={() => handleAction('Global Login Audit')}>Login Audit</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => setIsAddModalOpen(true)} leftIcon={<FaPlus />}>Register Institutional node</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Registered Entities', count: '24', status: 'Scale Active', icon: <FaBuilding />, color: 'blue' },
          { label: 'External Inflow', count: '842', status: 'Yield Sync', icon: <FaChartBar />, color: 'emerald' },
          { label: 'Security Protocols', count: 'Standard', status: 'AES-256', icon: <FaUserShield />, color: 'indigo' },
          { label: 'Global Capacity', count: 'Unlimited', status: 'Enterprise', icon: <FaGlobe />, color: 'slate' }
        ].map((stat, i) => (
          <Card key={i} className="p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-[32px]">
             <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl bg-${stat.color === 'clinicPrimary' ? 'blue' : stat.color}-50 text-${stat.color === 'clinicPrimary' ? 'blue' : stat.color}-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}>
                   {React.cloneElement(stat.icon, { size: 24 })}
                </div>
                <span className="text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors uppercase">{stat.status}</span>
             </div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 opacity-60">{stat.label}</p>
             <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{stat.count}</h3>
          </Card>
        ))}
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-premium bg-white rounded-[40px]">
        <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-50/20">
          <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] flex items-center gap-4">
             <FaHandshake className="text-clinicPrimary" /> external entity ledger
          </h3>
          <div className="relative group/search min-w-[350px] w-full md:w-auto">
            <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={14}/>
            <input 
              type="text" 
              placeholder="Query insurance gateway nodes..." 
              className="block w-full pl-16 pr-6 py-5 bg-white border border-slate-100 rounded-[28px] text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[1100px]">
            <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] border-b border-slate-50">
              <tr>
                <th className="px-10 py-6">Insurer Entity node</th>
                <th className="px-10 py-6">Gateway Status</th>
                <th className="px-10 py-6 text-center">Protocol Syncs</th>
                <th className="px-10 py-6 text-center">Permission Layer</th>
                <th className="px-10 py-6 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {clients.map(client => (
                <tr key={client.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer border-l-4 border-transparent hover:border-clinicPrimary" onClick={() => setActiveAccount(client)}>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-white shadow-premium text-slate-300 group-hover:text-clinicPrimary group-hover:border-clinicPrimary/20 flex items-center justify-center border border-slate-50 transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                        <FaBuilding size={24} />
                      </div>
                      <div>
                         <p className="text-[15px] font-black text-slate-900 tracking-tight leading-none group-hover:text-clinicPrimary transition-colors uppercase">{client.name}</p>
                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3">{client.email} • {client.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                     <div className="flex items-center gap-3">
                        {client.status === 'Active Node' ? <FaCheckCircle className="text-emerald-500" size={12}/> : <FaTimesCircle className="text-rose-400" size={12}/>}
                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${client.status === 'Active Node' ? 'text-emerald-600' : 'text-rose-500'}`}>{client.status}</span>
                     </div>
                  </td>
                  <td className="px-10 py-8 text-center">
                     <p className="text-[18px] font-black text-slate-900 tracking-tighter leading-none group-hover:text-clinicPrimary transition-colors">{client.activeAppointments}</p>
                     <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-2">Active Sessions</p>
                  </td>
                  <td className="px-10 py-8 text-center">
                     <div className="flex flex-wrap justify-center gap-2 max-w-[200px] mx-auto">
                        {client.permissions.length > 0 ? client.permissions.map(p => (
                          <span key={p} className="px-3 py-1 bg-blue-50 text-clinicPrimary text-[9px] font-black rounded-lg border border-blue-100 uppercase tracking-widest shadow-soft transition-all group-hover:bg-white">{p}</span>
                        )) : (
                          <span className="text-[9px] font-black text-slate-300 uppercase italic tracking-widest opacity-40">Locked Matrix</span>
                        )}
                     </div>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                      <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:bg-blue-50 hover:border-blue-100 shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Key rotation', client); }}>
                        <FaKey size={14}/>
                      </button>
                      <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-emerald-500 hover:bg-emerald-50 hover:border-emerald-100 shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Growth Analytics', client); }}>
                        <FaChartBar size={14}/>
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
      
      <Card className="p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[40px] cursor-pointer" onClick={() => handleAction('Security Protocol Audit')}>
         <FaLock className="absolute -right-24 -bottom-24 text-white/5 text-[350px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
         <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="w-24 h-24 rounded-[32px] bg-white/5 flex items-center justify-center text-clinicPrimary shadow-glass border border-white/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
               <FaShieldAlt size={36}/>
            </div>
            <div className="flex-1 text-center md:text-left">
               <h3 className="text-2xl font-black text-white uppercase tracking-tighter mb-4">External Protocol Firewall</h3>
               <p className="text-[13px] font-bold text-slate-500 uppercase tracking-[0.2em] leading-relaxed max-w-2xl opacity-80">All external gateway nodes are monitored via real-time biometric identity verification. Access logs are sharded and synchronized across the institutional ledger for compliance auditing.</p>
            </div>
            <div className="px-8 py-5 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-all flex items-center gap-4">
               <div className="flex -space-x-3">
                  {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[10px] font-black text-white">{i}</div>)}
               </div>
               <span className="text-[11px] font-black text-white uppercase tracking-widest opacity-60 italic">Active Auditors</span>
            </div>
         </div>
      </Card>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Register External institutional Gateway"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsAddModalOpen(false)}>Abort sequence</Button>
            <Button variant="accent" onClick={() => { setIsAddModalOpen(false); handleAction('Gateway Registry Finalized'); }} leftIcon={<FaHandshake />}>Register Gateway</Button>
          </div>
        }
      >
        <div className="space-y-8 p-4 font-sans text-left">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Company Entity institutional Alias</label>
              <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. Allianz Global Strategic Hub" />
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Portal administrator Sync</label>
                <input type="email" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="portal@company.com" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Account Secret Hash (API)</label>
                <div className="relative">
                  <input type="password" readonly className="w-full p-5 bg-slate-100 border border-slate-200 rounded-2xl text-[13px] font-bold text-slate-400 outline-none cursor-not-allowed shadow-inner-soft" value="******************" />
                  <FaKey className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300" />
                </div>
              </div>
           </div>
           <div className="space-y-6">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-1">Access Matrix permissions</label>
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { id: 'cal', label: 'Calendar View Sync', default: true },
                   { id: 'book', label: 'Dispatch Bookings', default: true },
                   { id: 'pat', label: 'Access Bio-Registry', default: false },
                   { id: 'bill', label: 'Financial yield Audit', default: false },
                 ].map(perm => (
                   <label key={perm.id} className="flex items-center gap-4 p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-soft transition-all cursor-pointer group/perm">
                     <div className="relative">
                        <input type="checkbox" defaultChecked={perm.default} className="peer hidden" id={perm.id} />
                        <div className="w-6 h-6 rounded-lg border-2 border-slate-200 peer-checked:bg-clinicPrimary peer-checked:border-clinicPrimary transition-all flex items-center justify-center">
                           <FaCheckCircle className="text-white opacity-0 peer-checked:opacity-100 transition-opacity" size={12}/>
                        </div>
                     </div>
                     <span className="text-[11px] font-black text-slate-500 group-hover/perm:text-slate-900 transition-colors uppercase tracking-tight leading-none">{perm.label}</span>
                   </label>
                 ))}
              </div>
           </div>
           <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 shadow-soft">
              <p className="text-[9px] font-black text-blue-600 uppercase tracking-[0.2em] leading-relaxed">Identity Warning: Gateway registration requires institutional authentication by the Security Director node before synchronization completes.</p>
           </div>
        </div>
      </Modal>

      {activeAccount && (
        <Modal 
          isOpen={!!activeAccount} 
          onClose={() => setActiveAccount(null)}
          title="Institutional Gateway Auditor"
          footer={
            <div className="flex gap-4 justify-end w-full px-2">
              <Button variant="secondary" onClick={() => setActiveAccount(null)}>Abort Audit</Button>
              <Button variant="accent" onClick={() => handleAction('Account Protocol Sync', activeAccount)} leftIcon={<FaExchangeAlt />}>Synchronize Node</Button>
            </div>
          }
        >
          <div className="space-y-8 p-4 text-left">
             <div className="flex items-center gap-8 p-8 bg-slate-50 rounded-[40px] border border-slate-100 shadow-inner-soft">
                <div className="w-24 h-24 bg-white rounded-[32px] shadow-premium flex items-center justify-center text-clinicPrimary font-black text-3xl border border-slate-50 rotate-3 transform hover:rotate-0 transition-transform duration-500">
                   {activeAccount.yield.replace('%', '')}
                </div>
                <div>
                   <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">{activeAccount.name}</h4>
                   <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{activeAccount.id} • LAST SYNC {activeAccount.lastLogin}</p>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Network status', value: activeAccount.status, color: 'emerald' },
                  { label: 'Active Session Cluster', value: activeAccount.activeAppointments, color: 'blue' },
                  { label: 'Historical Yield', value: activeAccount.yield, color: 'indigo' },
                  { label: 'temporal node', value: activeAccount.lastLogin, color: 'rose' }
                ].map(item => (
                  <div key={item.label} className="p-6 bg-white border border-slate-100 rounded-[28px] shadow-soft hover:shadow-google transition-all cursor-pointer group/card border-l-4 border-l-transparent hover:border-l-clinicPrimary">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{item.label}</p>
                     <p className={`text-[15px] font-black text-slate-800 uppercase tracking-tight`}>{item.value}</p>
                  </div>
                ))}
             </div>
             <div className="p-8 bg-slate-900 rounded-[32px] flex items-center justify-between group cursor-pointer" onClick={() => handleAction('Deep Permsync Audit', activeAccount)}>
                <div>
                   <p className="text-[12px] font-bold text-white uppercase tracking-tight mb-1">Authenticated Permission Hash</p>
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">MD5/SHA-256 Validated</p>
                </div>
                <FaLock className="text-clinicPrimary group-hover:scale-125 transition-transform" size={24}/>
             </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ClientsInsurers;
