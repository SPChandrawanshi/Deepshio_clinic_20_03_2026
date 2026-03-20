import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaPlus, FaTrash, FaCheckCircle, FaLock, FaExclamationTriangle, FaSync, FaChevronRight, FaRegClock, FaGlobe, FaShieldAlt } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const Availability = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  const activeSlots = [
    { id: 1, start: '09:00 AM', end: '12:30 PM', sessions: 4 },
    { id: 2, start: '01:30 PM', end: '05:00 PM', sessions: 5 },
  ];

  const blocks = [
    { id: 1, title: 'Staff Meeting (Global)', date: 'Every Wednesday', time: '12:30 PM - 01:30 PM', type: 'Clinical' },
    { id: 2, title: 'Clinic Sanitation cycle', date: 'Mar 25, 2026', time: '08:00 AM - 09:00 AM', type: 'Operational' },
  ];

  const handleAction = (action, item) => {
    alert(`Node Registry: Initiating "${action}" for Temporal Slot ${item ? item.id : 'Cluster'}. Authentication verified.`);
  };

  const syncCalendars = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('Temporal Synchronization Complete: Public booking nodes are now aligned with local practitioner availability.');
    }, 1500);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Schedule Architecture</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Configure practitioner clinical availability nodes and operational time-blocks.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] h-14 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest" onClick={syncCalendars} disabled={isSyncing} leftIcon={isSyncing ? null : <FaSync />}>
             {isSyncing ? 'Synchronizing...' : 'Sync All Nodes'}
           </Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] h-14 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest" onClick={() => setIsBlockModalOpen(true)} leftIcon={<FaLock />}>Register Blockout</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 space-y-4">
           <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 px-4">Temporal Partition</h3>
           <div className="space-y-3 bg-white/50 p-3 rounded-[32px] border border-slate-50 shadow-inner-soft">
             {days.map(day => (
               <button 
                 key={day}
                 onClick={() => setSelectedDay(day)}
                 className={`w-full flex items-center justify-between px-6 py-5 rounded-[22px] transition-all duration-500 group ${selectedDay === day ? 'bg-clinicPrimary text-white shadow-google scale-[1.02]' : 'bg-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
               >
                 <span className={`text-[12px] font-black uppercase tracking-widest ${selectedDay === day ? 'text-white' : 'text-slate-400 group-hover:text-slate-900 transition-colors'}`}>{day}</span>
                 {selectedDay === day ? <FaCheckCircle size={12} className="animate-pulse"/> : <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-clinicPrimary transition-colors"></div>}
               </button>
             ))}
           </div>
        </div>

        <div className="lg:col-span-6 space-y-8">
          <Card className="p-10 border-none shadow-premium bg-white rounded-[40px] relative overflow-hidden group">
            <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-50 pb-8 mb-10 gap-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-clinicPrimary shadow-soft group-hover:rotate-6 transition-transform">
                  <FaClock size={20}/>
                </div>
                <div>
                  <h3 className="text-[15px] font-black uppercase tracking-tight text-slate-900 leading-none">Clinical Hours: {selectedDay}</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">Active Service Partition</p>
                </div>
              </div>
              <button className="text-[11px] font-black text-clinicPrimary uppercase tracking-widest hover:text-slate-900 transition-colors bg-blue-50 px-6 py-2.5 rounded-xl border border-blue-100 shadow-soft" onClick={() => handleAction('Register New Temporal Slot')}>+ Add Slot</button>
            </div>

            <div className="space-y-6">
              {activeSlots.map(slot => (
                <div key={slot.id} className="flex flex-col sm:flex-row items-center gap-6 p-8 bg-slate-50 rounded-[32px] border border-slate-100 group/slot hover:bg-white hover:shadow-google hover:border-clinicPrimary/20 transition-all duration-500">
                  <div className="flex-1 grid grid-cols-2 gap-8 w-full">
                    <div className="space-y-3">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Ingress (Start)</label>
                      <div className="relative">
                        <FaRegClock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={12}/>
                        <input type="text" value={slot.start} readOnly className="w-full bg-white border border-slate-100 rounded-2xl p-4 pl-12 text-[13px] font-black text-slate-900 outline-none shadow-inner-soft transition-all group-hover/slot:border-clinicPrimary/30" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Egress (End)</label>
                      <div className="relative">
                        <FaRegClock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={12}/>
                        <input type="text" value={slot.end} readOnly className="w-full bg-white border border-slate-100 rounded-2xl p-4 pl-12 text-[13px] font-black text-slate-900 outline-none shadow-inner-soft transition-all group-hover/slot:border-clinicPrimary/30" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-slate-100 text-slate-300 hover:text-rose-500 hover:bg-rose-50 hover:border-rose-100 hover:shadow-google transition-all active:scale-90" onClick={() => handleAction('Revoke Slot', slot)}>
                      <FaTrash size={14}/>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-10 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6">
               <label className="flex items-center gap-4 cursor-pointer group/toggle">
                  <div className="relative inline-block w-12 h-6 align-middle select-none transition duration-500 ease-in-out">
                    <input type="checkbox" name="toggle" defaultChecked className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-2 appearance-none cursor-pointer border-clinicPrimary right-0 shadow-lg"/>
                    <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-clinicPrimary cursor-pointer shadow-inner"></label>
                  </div>
                  <span className="text-[11px] font-black text-slate-600 uppercase tracking-tight group-hover/toggle:text-clinicPrimary transition-colors">Accept Online Clinical Submissions</span>
               </label>
               <Button variant="accent" className="h-12 px-8 rounded-xl font-black uppercase tracking-widest text-[10px]" onClick={() => alert('Logic: Temporal parameters for Monday successfully hard-coded.')}>Apply Changes</Button>
            </div>
            <div className="absolute right-0 top-0 w-24 h-24 bg-clinicPrimary/5 rounded-bl-[60px] pointer-events-none group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
          </Card>
        </div>

        <div className="lg:col-span-3 space-y-8">
           <Card className="p-10 bg-slate-900 text-white border-none shadow-premium relative overflow-hidden group rounded-[40px]">
              <FaExclamationTriangle className="absolute -right-16 -bottom-16 text-white/5 text-[220px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-10 relative z-10 flex items-center gap-4">
                 <FaExclamationTriangle className="text-amber-500" /> Active Blockouts
              </h3>
              <div className="space-y-5 relative z-10">
                {blocks.map(block => (
                  <div key={block.id} className="p-6 bg-white/5 rounded-[28px] border border-white/5 hover:bg-white/10 transition-all cursor-pointer group/block relative group/row overflow-hidden" onClick={() => handleAction('Audit Time Block', block)}>
                    <div className="relative z-10">
                       <div className="flex justify-between items-center mb-3">
                          <p className="text-[13px] font-black text-white leading-none group-hover/block:text-clinicPrimary transition-colors uppercase tracking-tight">{block.title}</p>
                          <span className="text-[8px] font-black bg-white/10 px-2 py-0.5 rounded-md text-slate-400 group-hover/block:text-white transition-colors uppercase tracking-widest">{block.type}</span>
                       </div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-3">{block.date}</p>
                       <p className="text-[11px] font-black text-clinicPrimary uppercase tracking-widest flex items-center gap-2">
                          <FaRegClock size={10} /> {block.time}
                       </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="secondary" className="w-full mt-10 h-14 bg-white/5 border-white/5 text-white hover:bg-white/10 rounded-2xl font-black uppercase tracking-widest text-[10px] relative z-10" onClick={() => setIsBlockModalOpen(true)}>Manage All Blocks</Button>
           </Card>

           <Card className="p-10 bg-white border-none shadow-premium flex flex-col items-center text-center group hover:-translate-y-2 transition-all rounded-[40px] cursor-pointer" onClick={syncCalendars}>
              <div className="w-20 h-20 rounded-[32px] bg-blue-50 flex items-center justify-center text-clinicPrimary font-black text-3xl border border-blue-50 shadow-soft group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700 mb-8 overflow-hidden relative">
                 <FaGlobe size={32} className="relative z-10"/>
                 <div className="absolute inset-0 bg-clinicPrimary/10 animate-pulse"></div>
              </div>
              <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-4">Public Sync Hub</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-relaxed opacity-60">Google & Outlook Calendars are currently synchronized with Clinical Logic.</p>
              <div className="mt-8 flex items-center gap-2 text-emerald-500 font-black text-[10px] uppercase tracking-widest bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 shadow-soft">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                 Protocols Live
              </div>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isBlockModalOpen} 
        onClose={() => setIsBlockModalOpen(false)}
        title="Register Temporal Blockout"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsBlockModalOpen(false)}>Abort Registration</Button>
            <Button variant="accent" onClick={() => { setIsBlockModalOpen(false); alert('Logic: Blockout Node successfully integrated into clinical schedule partition.'); }} leftIcon={<FaShieldAlt />}>Authorize Block</Button>
          </div>
        }
      >
        <div className="space-y-8 p-4 text-left font-sans">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Internal Block Description</label>
              <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. Annual Surgical Audit" />
           </div>
           <div className="grid grid-cols-2 gap-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Temporal Scope</label>
                 <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all cursor-pointer">
                    <option>Single Instance</option>
                    <option>Daily Recursion</option>
                    <option>Weekly Logic</option>
                    <option>Monthly Partition</option>
                 </select>
              </div>
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Block Logic</label>
                 <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all cursor-pointer">
                    <option>Hard Block (No Override)</option>
                    <option>Soft Block (Warning Only)</option>
                    <option>Institutional Event</option>
                 </select>
              </div>
           </div>
            <div className="p-8 bg-slate-900 rounded-[32px] border border-white/5 relative overflow-hidden group">
               <div className="relative z-10 flex justify-between items-center">
                  <div>
                     <p className="text-[13px] font-black text-white uppercase tracking-tighter mb-1 leading-none flex items-center gap-3"><FaShieldAlt className="text-clinicPrimary" /> Schedule Hardening</p>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Institutional Verification Required</p>
                  </div>
               </div>
            </div>
        </div>
      </Modal>
    </div>
  );
};

export default Availability;
