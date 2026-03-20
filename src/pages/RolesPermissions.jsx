import React, { useState } from 'react';
import { FaUserShield, FaPlus, FaSearch, FaCheck, FaTimes, FaLock, FaUserCog, FaShieldAlt, FaChevronRight, FaSave, FaUndo, FaEye, FaEdit, FaTrashAlt, FaUsers, FaFileInvoiceDollar, FaMicroscope, FaBrain, FaLayerGroup, FaBolt, FaHistory, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const RolesPermissions = () => {
  const [selectedRole, setSelectedRole] = useState('Practitioner');
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const roles = [
    { id: 'RL-001', name: 'Clinical Owner', users: 2, level: 'Global Access', color: 'bg-rose-500', icon: <FaUserShield /> },
    { id: 'RL-002', name: 'Practitioner', users: 12, level: 'Clinical Only', color: 'bg-blue-500', icon: <FaUserCog /> },
    { id: 'RL-003', name: 'Front Desk', users: 4, level: 'Operational', color: 'bg-emerald-500', icon: <FaUsers /> },
    { id: 'RL-004', name: 'Billing Manager', users: 1, level: 'Finance Node', color: 'bg-amber-500', icon: <FaFileInvoiceDollar /> },
  ];

  const permissions = [
    { cat: 'Patient Management', actions: ['Create Identity', 'Read Dossier', 'Update Bio-Data', 'Delete Node', 'Export Registry'] },
    { cat: 'Clinical Records', actions: ['Initialize Note', 'Read History', 'Modify Logic', 'Archive Node', 'Encryption Lock'] },
    { cat: 'Financial Assets', actions: ['Invoicing', 'Claim Submission', 'Refund Auth', 'Revenue Audit'] },
    { cat: 'System Architecture', actions: ['User Provisioning', 'Clinic Calibration', 'Security Protocol', 'API Integration'] },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert(`Security Matrix Synchronized: Permissions for role "${selectedRole}" have been distributed across the administrative cloud.`);
    }, 2000);
  };

  const handleAction = (action) => {
    alert(`Security Intelligence: Initiating "${action}" for High-Fidelity Access Protocol. Handshake verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Security Authority Matrix</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Calibrate institutional permission nodes and authority hierarchies for maximum clinical integrity.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => handleAction('Review Security Log')} leftIcon={<FaHistory />}>History</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => setIsRoleModalOpen(true)} leftIcon={<FaPlus />}>Initialize Role</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Role Selector */}
        <div className="lg:col-span-4 space-y-6">
           <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] px-6 mb-4">Authority Hubs</h4>
           {roles.map(role => (
              <button 
                key={role.id} 
                onClick={() => setSelectedRole(role.name)}
                className={`w-full p-8 rounded-[40px] border-none transition-all text-left flex items-center gap-6 group relative overflow-hidden ${
                  selectedRole === role.name 
                    ? 'bg-slate-900 text-white shadow-2xl translate-x-3' 
                    : 'bg-white text-slate-400 hover:bg-slate-50 hover:shadow-premium'
                }`}
              >
                 <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center text-white shrink-0 shadow-lg transition-all duration-500 group-hover:rotate-6 ${role.color} ${selectedRole === role.name ? 'shadow-google scale-110' : ''}`}>
                    {role.icon}
                 </div>
                 <div className="flex-1 min-w-0 relative z-10">
                    <h3 className={`text-[15px] font-black uppercase tracking-tight truncate mb-1.5 transition-colors ${selectedRole === role.name ? 'text-white' : 'text-slate-800 group-hover:text-clinicPrimary'}`}>{role.name}</h3>
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">{role.level}</p>
                    <div className="flex items-center gap-3">
                       <span className={`w-2 h-2 rounded-full ${selectedRole === role.name ? 'bg-clinicPrimary' : 'bg-slate-200'}`}></span>
                       <span className={`text-[10px] font-black uppercase tracking-widest ${selectedRole === role.name ? 'text-clinicPrimary' : 'text-slate-400'}`}>{role.users} Active Identifiers</span>
                    </div>
                 </div>
                 {selectedRole === role.name && (
                    <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-clinicPrimary/10 rounded-full blur-3xl"></div>
                 )}
                 <FaChevronRight className={`ml-auto transition-transform duration-500 ${selectedRole === role.name ? 'text-clinicPrimary translate-x-2 rotate-90 sm:rotate-0' : 'text-slate-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-1'}`} />
              </button>
           ))}
        </div>

        {/* Permissions Grid */}
        <div className="lg:col-span-8 space-y-10">
          <Card className="p-0 bg-white border-none shadow-premium overflow-hidden rounded-[40px]">
            <div className="p-10 border-b border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-8 bg-slate-50/20 relative overflow-hidden group">
               <div className="flex items-center gap-8 relative z-10">
                  <div className="w-16 h-16 bg-white shadow-premium rounded-[24px] text-clinicPrimary flex items-center justify-center group-hover:rotate-6 transition-all duration-500 border border-slate-50 shadow-soft">
                     <FaShieldAlt size={24}/>
                  </div>
                  <div>
                     <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase leading-none">{selectedRole} Matrix</h3>
                     <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-3 opacity-80 italic">Calibrating institutional access for this identity node.</p>
                  </div>
               </div>
               <button 
                onClick={() => handleAction('Security Perimeter Lock')}
                className="text-[10px] font-black text-clinicPrimary uppercase tracking-widest flex items-center gap-3 px-8 py-4 border border-clinicPrimary/20 rounded-2xl hover:bg-clinicPrimary hover:text-white transition-all shadow-soft active:scale-95 group/btn"
               >
                  <FaLock size={12} className="group-hover/btn:animate-bounce" /> Perimeter Lock
               </button>
               <div className="absolute top-0 right-0 w-32 h-32 bg-clinicPrimary/5 rounded-full blur-[40px] -mr-16 -mt-16"></div>
            </div>

            <div className="overflow-x-auto custom-scrollbar">
               <table className="w-full text-left min-w-[800px]">
                  <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] border-b border-slate-50">
                     <tr>
                        <th className="px-10 py-8">Operational Cluster</th>
                        {['Inspect', 'Modify', 'Purge', 'Admin'].map(act => (
                          <th key={act} className="px-10 py-8 text-center">{act} Node</th>
                        ))}
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {permissions.map((p) => (
                        <tr key={p.cat} className="hover:bg-slate-50/20 transition-all group/tr border-l-8 border-l-transparent hover:border-l-clinicPrimary">
                           <td className="px-10 py-8">
                              <div className="flex flex-col gap-2">
                                 <span className="text-slate-900 font-black text-[15px] uppercase tracking-tight group-hover/tr:text-clinicPrimary transition-colors leading-none">{p.cat}</span>
                                 <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">{p.actions.length} Permissions Active</span>
                              </div>
                           </td>
                           {[1, 2, 3, 4].map(idx2 => (
                              <td key={idx2} className="px-10 py-8 text-center">
                                 <label className="relative inline-flex items-center cursor-pointer group/toggle active:scale-95 transition-transform">
                                    <input type="checkbox" className="sr-only peer" defaultChecked={idx2 <= 2 || (selectedRole === 'Clinical Owner' && idx2 <= 4)}/>
                                    <div className="w-14 h-7 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-clinicPrimary shadow-inner-soft group-hover/toggle:shadow-premium transition-all"></div>
                                 </label>
                              </td>
                           ))}
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
            
            <div className="p-10 bg-slate-50/30 flex flex-col sm:flex-row justify-between items-center gap-8 border-t border-slate-50 rounded-b-[40px]">
               <div className="flex items-center gap-4 py-2 px-6 bg-white rounded-2xl border border-slate-100 shadow-soft">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Protocol Verified Level 5.0 • Sync Active</p>
               </div>
               <div className="flex gap-4 w-full sm:w-auto">
                  <Button 
                    variant="secondary" 
                    onClick={() => handleAction('Security Reset Protocol')}
                    className="flex-1 sm:flex-none px-10 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest border-none shadow-premium hover:shadow-google transition-all"
                    leftIcon={<FaUndo />}
                  >
                    Reset Grid
                  </Button>
                  <Button 
                    variant="accent"
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex-1 sm:flex-none h-14 px-12 text-[10px] font-black uppercase tracking-widest shadow-google active:scale-95 transition-all"
                    leftIcon={isSaving ? null : <FaSave />}
                  >
                    {isSaving ? 'Synchronizing...' : 'Save Matrix'}
                  </Button>
               </div>
            </div>
          </Card>

          <Card className="p-10 bg-slate-900 border-none rounded-[40px] relative overflow-hidden group">
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="w-20 h-20 rounded-[30px] bg-white/5 flex items-center justify-center text-clinicPrimary shadow-glass group-hover:rotate-12 transition-transform duration-500 shrink-0">
                   <FaBrain size={32} />
                </div>
                <div>
                   <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-3 leading-none">Institutional Security Ledger</h4>
                   <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed opacity-80 max-w-xl italic">
                     "Authority nodes are periodically audited for compliance with HIPAA/GDPR clinical data sovereignty protocols."
                   </p>
                </div>
                <Button variant="secondary" className="bg-white/5 border-none text-white hover:bg-clinicPrimary h-14 px-8 rounded-2xl ml-auto text-[10px] font-black uppercase tracking-widest transition-all">Audit Permissions</Button>
             </div>
             <FaLayerGroup className="absolute right-[-40px] bottom-[-40px] text-white/5 text-[220px] rotate-12 opacity-50 pointer-events-none" />
          </Card>
        </div>
      </div>

      <Modal 
        isOpen={isRoleModalOpen} 
        onClose={() => setIsRoleModalOpen(false)}
        title="Initialize System Hierarchy Node"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsRoleModalOpen(false)}>Terminate Protocol</Button>
            <Button variant="accent" onClick={() => { setIsRoleModalOpen(false); alert('Hierarchy Cluster Initialized: New Role synchronized with the clinical grid.'); }} leftIcon={<FaPlus />}>Authorize Role</Button>
          </div>
        }
      >
        <div className="space-y-10 p-4 font-sans text-left">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Hierarchy Alias (Role Label)</label>
              <div className="relative group">
                 <FaUserCog className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within/input:text-clinicPrimary transition-colors" size={16}/>
                 <input type="text" className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[28px] text-[15px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. Longitudinal Research Lead" />
              </div>
           </div>
           
           <div className="space-y-6">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Access Partition Logic</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {[
                   { label: 'Clinical Partition Only', active: true },
                   { label: 'Financial & Billing Node', active: false },
                   { label: 'Operational & Frontend', active: false },
                   { label: 'Global Institutional Access', active: false }
                 ].map(opt => (
                    <button key={opt.label} className={`p-6 rounded-[30px] border text-left flex items-center justify-between transition-all active:scale-95 ${opt.active ? 'bg-clinicPrimary text-white border-clinicPrimary shadow-google' : 'bg-white border-slate-100 text-slate-400 hover:bg-slate-50'}`}>
                       <span className="text-[10px] font-black uppercase tracking-widest leading-tight">{opt.label}</span>
                       <div className={`w-3 h-3 rounded-full ${opt.active ? 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'bg-slate-100'}`}></div>
                    </button>
                 ))}
              </div>
           </div>

           <div className="p-8 bg-amber-50 rounded-[32px] border border-amber-100 flex items-center gap-8">
              <div className="w-16 h-16 rounded-[24px] bg-white flex items-center justify-center text-amber-500 shadow-soft shrink-0">
                 <FaExclamationTriangle size={24} />
              </div>
              <p className="text-[11px] font-black text-amber-700 uppercase tracking-widest leading-relaxed">System Warning: New authority nodes require manual identity assignment from the Administrative Core before protocol activation.</p>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default RolesPermissions;
