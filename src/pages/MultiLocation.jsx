import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPlus, FaPhoneAlt, FaRegClock, FaGlobe, FaChevronRight, FaClinicMedical, FaHistory, FaCheckCircle, FaMicroscope, FaBrain, FaLayerGroup, FaBolt, FaUserShield, FaSync, FaShieldAlt } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const MultiLocation = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  const [locations, setLocations] = useState([
    { id: 1, name: 'Main Downtown Hub', address: '123 Health Ave, City Center', phone: '+1 234-567-890', timezone: 'EST (GMT-5)', status: 'Primary', capacity: '94%', active: true },
    { id: 2, name: 'North Suburban Node', address: '456 Wellness Blvd, Northside', phone: '+1 234-987-654', timezone: 'EST (GMT-5)', status: 'Satellite', capacity: '42%', active: true },
  ]);

  const handleAction = (action, item) => {
    alert(`Geographic Logic: Initiating "${action}" for ${item ? `Site ${item.id}` : 'Cluster'}. Synchronization verified.`);
  };

  const runClusterSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('Global Cluster Synchronized: Operational nodes across all locations are now balanced and verified.');
    }, 2000);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Global Site Cluster</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Synchronize and orchestrate clinical operations across distributed geographic nodes.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={runClusterSync} disabled={isSyncing} leftIcon={isSyncing ? null : <FaSync className={isSyncing ? 'animate-spin' : ''} />}>
             {isSyncing ? 'Syncing...' : 'Cluster Handshake'}
           </Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => setIsAddOpen(true)} leftIcon={<FaPlus />}>Deploy Branch</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
           {locations.map(loc => (
             <Card key={loc.id} className="p-10 border-none shadow-premium bg-white group hover:shadow-google hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden rounded-[40px]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-16 -mt-16 group-hover:scale-125 transition-all duration-700"></div>
                
                <div className="flex items-center gap-6 mb-10 relative z-10">
                   <div className="w-16 h-16 rounded-[24px] bg-clinicPrimary text-white flex items-center justify-center shadow-google group-hover:rotate-6 transition-all duration-500">
                      <FaClinicMedical size={28}/>
                   </div>
                   <div className="min-w-0">
                      <span className="text-[9px] font-black text-clinicPrimary uppercase tracking-[0.2em] bg-clinicPrimary/5 px-3 py-1.5 rounded-xl border border-clinicPrimary/10 mb-3 inline-block shadow-soft">
                         {loc.status} Node
                      </span>
                      <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase leading-none truncate group-hover:text-clinicPrimary transition-colors">{loc.name}</h3>
                   </div>
                </div>

                <div className="space-y-6 relative z-10 mb-10">
                   <div className="flex items-start gap-5">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-clinicPrimary transition-colors shrink-0">
                        <FaMapMarkerAlt size={14}/>
                      </div>
                      <p className="text-[14px] font-black text-slate-600 uppercase tracking-tight leading-relaxed">{loc.address}</p>
                   </div>
                   <div className="flex items-center gap-5">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-clinicPrimary transition-colors shrink-0">
                        <FaPhoneAlt size={14}/>
                      </div>
                      <p className="text-[14px] font-black text-slate-600 uppercase tracking-tight leading-none">{loc.phone}</p>
                   </div>
                   <div className="p-6 bg-slate-50/50 rounded-[30px] border border-slate-50">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Load Capacity</p>
                      <div className="flex items-center justify-between">
                         <span className="text-lg font-black text-slate-900 tracking-tighter">{loc.capacity}</span>
                         <div className="w-24 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-clinicPrimary h-full rounded-full" style={{ width: loc.capacity }}></div>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="pt-8 border-t border-slate-50 flex justify-between items-center relative z-10">
                   <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-clinicPrimary transition-colors flex items-center gap-3 group/edit" onClick={(e) => { e.stopPropagation(); handleAction('Edit Parameters', loc); }}>
                      Site Parameters <FaChevronRight className="group-hover/edit:translate-x-1 transition-transform" />
                   </button>
                   <div className="flex items-center gap-3 text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50/50 px-4 py-2 rounded-xl border border-emerald-100">
                      <FaGlobe size={10} className="animate-spin-slow"/> Verified
                   </div>
                </div>
             </Card>
           ))}

           <Card 
             onClick={() => setIsAddOpen(true)}
             className="p-10 border-2 border-dashed border-slate-100 shadow-none bg-slate-50/30 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-clinicPrimary/30 hover:bg-white hover:shadow-premium transition-all rounded-[40px]"
           >
              <div className="w-20 h-20 rounded-[32px] border-2 border-dashed border-slate-200 flex items-center justify-center mb-8 group-hover:border-clinicPrimary group-hover:bg-clinicPrimary/5 transition-all duration-500 group-hover:scale-110">
                 <FaPlus className="text-slate-200 group-hover:text-clinicPrimary transition-all" size={32}/>
              </div>
              <h3 className="text-xl font-black text-slate-300 uppercase tracking-tighter group-hover:text-clinicPrimary transition-all">Append Branch</h3>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-3 opacity-60 max-w-[220px]">Deploy a new site node to scale your clinical footprint.</p>
           </Card>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <Card className="p-10 bg-slate-900 text-white border-none shadow-premium relative overflow-hidden group rounded-[40px]">
              <FaLayerGroup className="absolute -right-12 -top-12 text-white/5 text-[220px] -rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.4em] mb-12 relative z-10 flex items-center gap-4">
                 <FaBolt /> Cluster Dynamics
              </h3>
              <div className="space-y-10 relative z-10">
                 <div className="p-8 bg-white/5 rounded-[32px] border border-white/5 space-y-8">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Aggregate Capacity</p>
                          <p className="text-3xl font-black text-white tracking-tighter">72.4%</p>
                       </div>
                       <div className="w-12 h-12 rounded-2xl bg-white/5 text-clinicPrimary flex items-center justify-center shadow-glass">
                          <FaSync size={20}/>
                       </div>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                       <div className="bg-clinicPrimary h-full rounded-full shadow-[0_0_10px_rgba(46,167,184,0.5)]" style={{ width: '72%' }}></div>
                    </div>
                 </div>

                 <div className="p-8 bg-blue-500/10 rounded-[32px] border border-blue-500/20 shadow-soft border-l-4 border-l-clinicPrimary">
                    <p className="text-[12px] font-bold text-slate-400 leading-relaxed uppercase tracking-widest opacity-80 italic">
                      "Operational balance is maintained via real-time node redistribution across the clinical cluster."
                    </p>
                 </div>
              </div>
           </Card>

           <Card className="p-10 bg-white border-none shadow-premium flex flex-col items-center text-center group hover:-translate-y-1 transition-all rounded-[40px] cursor-pointer" onClick={() => handleAction('Review Global Analytics')}>
              <div className="w-20 h-20 rounded-[30px] bg-slate-50 flex items-center justify-center text-clinicPrimary border border-slate-50 shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-6">
                 <FaBrain size={28} />
              </div>
              <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.3em] mb-3">Predictive Scaling</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-60">Analyze branch performance vectors for Q4 expansion modeling.</p>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isAddOpen} 
        onClose={() => setIsAddOpen(false)}
        title="Deploy New Institutional Branch"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsAddOpen(false)}>Abort Protocol</Button>
            <Button variant="accent" onClick={() => { setIsAddOpen(false); alert('Branch Initialized: New site node added to the clinical grid.'); }} leftIcon={<FaPlus />}>Authorize Deploy</Button>
          </div>
        }
      >
        <div className="space-y-10 p-4 font-sans text-left">
           <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Branch Alias (Identifier)</label>
              <div className="relative group">
                 <FaClinicMedical className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within/input:text-clinicPrimary transition-colors" size={16}/>
                 <input type="text" className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[28px] text-[15px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all placeholder:text-slate-200" placeholder="e.g. Westside Rehabilitation Node" />
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Voice Contact Channel</label>
                 <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[20px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5" placeholder="+1 (000) 000-0000" />
              </div>
              <div className="space-y-4">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-4">Temporal Zone Node</label>
                 <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[20px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 cursor-pointer appearance-none">
                    <option>GMT (London)</option>
                    <option>EST (New York)</option>
                    <option>PST (Los Angeles)</option>
                 </select>
              </div>
           </div>

           <div className="p-8 bg-slate-900 border border-white/5 rounded-[40px] relative overflow-hidden group">
              <div className="relative z-10 flex items-center gap-8">
                 <div className="w-16 h-16 rounded-[24px] bg-white/5 flex items-center justify-center text-clinicPrimary shadow-glass shrink-0">
                    <FaShieldAlt size={24} />
                 </div>
                 <div>
                    <h5 className="text-lg font-black text-white uppercase tracking-tighter mb-2 leading-none">Cluster Integration</h5>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed">New site nodes are automatically provisioned with institutional security perimeters and parent logic.</p>
                 </div>
              </div>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default MultiLocation;
