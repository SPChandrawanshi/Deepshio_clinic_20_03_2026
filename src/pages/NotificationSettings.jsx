import React, { useState } from 'react';
import { FaBell, FaSms, FaEnvelope, FaRobot, FaCalendarCheck, FaMoneyBillWave, FaShieldAlt, FaSave, FaSyncAlt, FaMicroscope, FaBrain, FaLayerGroup, FaBolt, FaHistory, FaCheckCircle, FaChevronRight, FaMoon } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const NotificationSettings = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [activeChannels, setActiveChannels] = useState({});

  const sections = [
    { title: 'Clinic Operations', icon: <FaCalendarCheck />, items: ['New Appointment Booking', 'Waitlist Availability', 'Schedule Changes'], color: 'text-blue-500' },
    { title: 'Patient Communication', icon: <FaEnvelope />, items: ['Incoming SMS/Emails', 'Recall Alerts', 'Post-Op Reminders'], color: 'text-emerald-500' },
    { title: 'Billing & Payments', icon: <FaMoneyBillWave />, items: ['Online Payment Success', 'Insurance Claim Updates', 'Overdue Deposit Alerts'], color: 'text-amber-500' },
    { title: 'System & Security', icon: <FaShieldAlt />, items: ['New Login Detected', 'Data Backup Status', 'Role Change Alerts'], color: 'text-rose-500' },
  ];

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Communication Protocols Synchronized: Global notification nodes have been balanced across the clinical grid.');
    }, 2000);
  };

  const handleAction = (action) => {
    alert(`Logic Dispatch: Initiating "${action}" for Notification Vectors. Protocol verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Institutional Alert Matrix</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Calibrate communication vectors and system-wide notification nodes for real-time institutional intelligence.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => handleAction('Review Alert History')} leftIcon={<FaHistory />}>History</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={handleSave} disabled={isSaving} leftIcon={isSaving ? null : <FaSave />}>
             {isSaving ? 'Synchronizing...' : 'Commit Matrix'}
           </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {sections.map(section => (
          <Card key={section.title} className="p-10 bg-white border-none shadow-premium rounded-[40px] group hover:shadow-google transition-all">
             <div className="flex items-center gap-6 mb-10 border-b border-slate-50 pb-8">
                <div className={`w-14 h-14 rounded-2xl bg-slate-50 ${section.color} flex items-center justify-center shadow-soft group-hover:rotate-12 transition-transform duration-500`}>
                   {React.cloneElement(section.icon, { size: 24 })}
                </div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter leading-none">{section.title}</h3>
             </div>

             <div className="space-y-8">
                {section.items.map(item => (
                   <div key={item} className="p-8 bg-slate-50/50 rounded-[30px] border border-slate-50 group/row hover:bg-white hover:shadow-soft transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                         <div className="flex flex-col gap-2">
                            <span className="text-[15px] font-black text-slate-900 uppercase tracking-tight group-hover/row:text-clinicPrimary transition-colors leading-none">{item}</span>
                            <span className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">Cross-Channel Verification Active</span>
                         </div>
                         <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 px-6 py-2.5 bg-white rounded-2xl shadow-soft border border-slate-100">
                               <button className="text-slate-200 hover:text-blue-500 transition-colors active:scale-90" onClick={() => handleAction(`Toggle Email for ${item}`)}><FaEnvelope size={12}/></button>
                               <button className="text-clinicPrimary active:scale-90" onClick={() => handleAction(`Toggle SMS for ${item}`)}><FaSms size={12}/></button>
                               <button className="text-slate-200 hover:text-rose-500 transition-colors active:scale-90" onClick={() => handleAction(`Toggle Push for ${item}`)}><FaBell size={12}/></button>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer active:scale-95 transition-transform">
                               <input type="checkbox" className="sr-only peer" defaultChecked />
                               <div className="w-12 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-clinicPrimary shadow-inner-soft"></div>
                            </label>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </Card>
        ))}
      </div>

      <Card className="p-10 bg-slate-900 border-none shadow-premium rounded-[40px] relative overflow-hidden group">
         <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
               <div className="w-20 h-20 rounded-[32px] bg-white/5 border border-white/5 text-clinicPrimary flex items-center justify-center shadow-glass group-hover:rotate-12 transition-transform duration-500">
                  <FaMoon size={32} className="animate-pulse shadow-[0_0_15px_rgba(46,167,184,0.3)]"/>
               </div>
               <div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-3 leading-none italic">Global Quiet Temporal Blocks</h4>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed opacity-80 italic max-w-lg">
                    Suppress automated outbound vectors during non-clinical hours (22:00 - 06:00) to ensure regulatory compliance.
                  </p>
               </div>
            </div>
            <Button variant="secondary" className="bg-white/5 border-none text-white hover:bg-clinicPrimary h-14 px-10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-glass" onClick={() => handleAction('Configure Temporal Exclusion')}>Audit Schedule</Button>
         </div>
         <FaLayerGroup className="absolute right-[-40px] bottom-[-40px] text-white/5 text-[220px] rotate-12 opacity-50 pointer-events-none" />
      </Card>
    </div>
  );
};

export default NotificationSettings;
