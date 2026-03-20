import React, { useState } from 'react';
import { FaCog, FaBell, FaGlobe, FaLink, FaMobileAlt, FaShieldAlt, FaSave, FaCheckCircle, FaLock, FaMicroscope, FaDatabase, FaHistory, FaUserShield, FaWifi, FaChevronRight, FaSync } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const BookingSettings = () => {
  const [activeTab, setActiveTab] = useState('Policy & Rules');

  const handleUpdate = () => {
    alert('System Configuration: Master booking protocols have been synchronized with the cloud network. 100% consistency verified.');
  };

  const menuItems = [
    { name: 'Policy & Rules', icon: <FaShieldAlt /> },
    { name: 'Notifications', icon: <FaBell /> },
    { name: 'Online Gateway', icon: <FaGlobe /> },
    { name: 'Integration Node', icon: <FaLink /> },
    { name: 'SMS Protocol', icon: <FaMobileAlt /> },
  ];

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Booking Configurations</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Administrate scheduling protocols, policy validation, and institutional gateway sync.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" leftIcon={<FaHistory />} onClick={() => alert('Configuration History: Audit log synchronized.')}>Audit Log</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" onClick={handleUpdate} leftIcon={<FaSync />}>Apply Protocols</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 space-y-3">
          {menuItems.map(item => (
            <button 
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center justify-between px-8 py-5 rounded-[24px] transition-all group active:scale-95 border-b-4 ${activeTab === item.name ? 'bg-slate-900 border-clinicPrimary text-white shadow-xl' : 'bg-white border-transparent text-slate-400 hover:bg-slate-50 hover:text-slate-900 shadow-premium'}`}
            >
              <div className="flex items-center gap-4">
                 <span className={`text-lg transform group-hover:scale-110 transition-transform ${activeTab === item.name ? 'text-clinicPrimary' : 'text-slate-200 group-hover:text-clinicPrimary'}`}>{item.icon}</span>
                 <span className="text-[11px] font-black uppercase tracking-[0.2em]">{item.name}</span>
              </div>
              <FaChevronRight size={10} className={`${activeTab === item.name ? 'opacity-100' : 'opacity-0'} group-hover:opacity-40 transition-opacity`}/>
            </button>
          ))}
          
          <div className="mt-10 p-8 bg-clinicPrimary/5 rounded-[32px] border border-clinicPrimary/10 relative overflow-hidden group">
             <FaDatabase className="absolute -right-6 -bottom-6 text-clinicPrimary/10 text-[100px] rotate-12 group-hover:rotate-0 transition-transform duration-700"/>
             <p className="text-[10px] font-black text-clinicPrimary uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                <FaWifi /> Node Reliability
             </p>
             <p className="text-[12px] font-bold text-slate-600 leading-relaxed uppercase tracking-tight relative z-10">System is currently synchronized with the Global Clinical Grid v4.0.2. Latency: 14ms.</p>
          </div>
        </div>

        <Card className="lg:col-span-9 p-0 overflow-hidden border-none shadow-premium bg-white rounded-[40px]">
          <div className="p-10 border-b border-slate-50 bg-slate-50/20 flex items-center justify-between">
             <h3 className="text-[13px] font-black text-slate-900 uppercase tracking-[0.3em] flex items-center gap-4">
                <FaLock className="text-clinicPrimary" /> {activeTab} Configuration partition
             </h3>
             <span className="px-4 py-1.5 bg-emerald-50 text-emerald-500 rounded-xl text-[9px] font-black uppercase tracking-widest border border-emerald-100 shadow-soft">Verified Node</span>
          </div>
          
          <div className="p-12 space-y-12">
             <section className="space-y-8">
               <div className="flex items-center gap-6">
                  <div className="w-1.5 h-10 bg-clinicPrimary rounded-full"></div>
                  <div>
                     <h4 className="text-[16px] font-black text-slate-900 uppercase tracking-tight leading-none">Global Booking Thresholds</h4>
                     <p className="text-[11px] font-bold text-slate-400 mt-2 uppercase tracking-widest">Fine-tune institutional availability and notice period protocols.</p>
                  </div>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Notice Protocol</label>
                   <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all cursor-pointer">
                      <option>24 Hours T-Minus</option>
                      <option>12 Hours T-Minus</option>
                      <option>Instant Sync Enable</option>
                   </select>
                   <p className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter italic">Minimum threshold for external booking dispatches.</p>
                 </div>
                 <div className="space-y-3">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Projection Horizon</label>
                   <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all cursor-pointer">
                      <option>90 Day Project Shard</option>
                      <option>180 Day Project Shard</option>
                      <option>360 Day Full Cycle</option>
                   </select>
                   <p className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter italic">Maximum future availability node visible to clients.</p>
                 </div>
               </div>
             </section>

             <section className="space-y-8">
               <div className="flex items-center gap-6">
                  <div className="w-1.5 h-10 bg-rose-500 rounded-full"></div>
                  <h4 className="text-[16px] font-black text-slate-900 uppercase tracking-tight leading-none">Interruption Control Layer</h4>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <label className="flex items-start gap-6 p-8 bg-slate-50/50 rounded-[32px] border-2 border-slate-50 cursor-pointer group hover:bg-white hover:border-clinicPrimary/20 hover:shadow-google transition-all">
                     <div className="relative pt-1">
                        <input type="checkbox" defaultChecked className="peer hidden" id="payment_req" />
                        <div className="w-6 h-6 rounded-lg border-2 border-slate-200 peer-checked:bg-clinicPrimary peer-checked:border-clinicPrimary transition-all flex items-center justify-center">
                           <FaCheckCircle className="text-white opacity-0 peer-checked:opacity-100 transition-opacity" size={12}/>
                        </div>
                     </div>
                     <div>
                        <p className="text-[14px] font-black text-slate-900 uppercase tracking-tight mb-2">Pre-Payment Protocol</p>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Require financial ledger sync for all prospective bookings.</p>
                     </div>
                  </label>
                  <label className="flex items-start gap-6 p-8 bg-slate-50/50 rounded-[32px] border-2 border-slate-50 cursor-pointer group hover:bg-white hover:border-clinicPrimary/20 hover:shadow-google transition-all">
                     <div className="relative pt-1">
                        <input type="checkbox" className="peer hidden" id="auto_rebook" />
                        <div className="w-6 h-6 rounded-lg border-2 border-slate-200 peer-checked:bg-clinicPrimary peer-checked:border-clinicPrimary transition-all flex items-center justify-center">
                           <FaCheckCircle className="text-white opacity-0 peer-checked:opacity-100 transition-opacity" size={12}/>
                        </div>
                     </div>
                     <div>
                        <p className="text-[14px] font-black text-slate-900 uppercase tracking-tight mb-2">Automated Resync node</p>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Suggest alternative availability shards if cancellation occurs.</p>
                     </div>
                  </label>
               </div>
             </section>

             <Card className="p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[32px]">
                <FaUserShield className="absolute -right-12 -bottom-12 text-white/5 text-[220px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
                <div className="space-y-6 relative z-10">
                   <p className="text-[10px] font-black text-clinicPrimary uppercase tracking-[0.3em] mb-4">Identity Verification Script</p>
                   <textarea className="w-full p-8 bg-white/5 border border-white/10 rounded-[24px] text-[13px] font-bold text-white outline-none focus:ring-4 focus:ring-clinicPrimary/10 h-32 tracking-tight shadow-glass transition-all" defaultValue="Protocol Verified: Your session at DeePhysio Clinic is confirmed. Bio-data sync complete. Please arrive 5 minutes prior to temporal node."></textarea>
                   <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">This message will be dispatched via institutional gateway (SMS/Email) upon confirmation.</p>
                </div>
             </Card>
          </div>
          
          <div className="p-10 bg-slate-50/50 border-t border-slate-50 flex justify-end">
             <Button variant="accent" size="lg" className="rounded-[24px] h-14 px-12 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest" onClick={handleUpdate} leftIcon={<FaSave />}>Finalize All Protocols</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BookingSettings;
