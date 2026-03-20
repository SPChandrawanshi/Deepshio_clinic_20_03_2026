import React, { useState } from 'react';
import { FaCalendarPlus, FaFilter, FaChevronLeft, FaChevronRight, FaClock, FaCheckCircle, FaUserMd, FaPlus, FaSearch, FaHistory, FaUserInjured, FaStethoscope, FaChartLine, FaShieldAlt, FaDatabase, FaVideo } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { useNavigate } from 'react-router-dom';

const Appointments = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date('2026-03-18'));
  const [selectedPractitioner, setSelectedPractitioner] = useState('All Practitioners');
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const practitioners = [
    { id: 1, name: 'Dr. Sarah Wilson', role: 'Senior Physiotherapist', color: 'bg-emerald-500', avatar: 'SW' },
    { id: 2, name: 'Dr. Michael Chen', role: 'Orthopedic Specialist', color: 'bg-blue-500', avatar: 'MC' },
    { id: 3, name: 'Dr. Emily Brown', role: 'Rehabilitation Expert', color: 'bg-indigo-500', avatar: 'EB' }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const initialAppointments = [
    { id: 'BK-101', patient: 'James Wilson', time: '09:00 AM', type: 'Clinical Intake', practitioner: 'Dr. Sarah Wilson', status: 'Confirmed Node', risk: 'Low' },
    { id: 'BK-102', patient: 'Alice Johnson', time: '11:00 AM', type: 'Initial Bio-Audit', practitioner: 'Dr. Michael Chen', status: 'Arrived Node', risk: 'Standard' },
    { id: 'BK-103', patient: 'Robert Fox', time: '02:00 PM', type: 'Review Protocol', practitioner: 'Dr. Sarah Wilson', status: 'Pending Sync', risk: 'Moderate' }
  ];

  const handleAction = (action, item) => {
    alert(`Clinical Scheduler: Initiating "${action}" for Booking Node ${item ? item.id : 'Cluster'}. Synchronization verified.`);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[32px] md:rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none text-center lg:text-left">Clinical Grid Hub</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80 text-center lg:text-left">Orchestrate patient sessions and behandlingsnode synchronization.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 relative z-10 w-full lg:w-auto">
          <div className="flex bg-slate-50 p-1 md:p-1.5 rounded-2xl md:rounded-[24px] border border-slate-100 shadow-inner-soft overflow-x-auto no-scrollbar">
             <button className="flex-1 sm:flex-none px-4 md:px-6 py-2.5 md:py-3 bg-white shadow-premium rounded-xl text-[10px] md:text-[11px] font-black uppercase tracking-widest text-clinicPrimary transition-all whitespace-nowrap">Day</button>
             <button className="flex-1 sm:flex-none px-4 md:px-6 py-2.5 md:py-3 text-slate-400 text-[10px] md:text-[11px] font-black uppercase tracking-widest hover:text-slate-600 transition-all whitespace-nowrap" onClick={() => handleAction('Timeline Transformation (Week)')}>Week</button>
             <button className="flex-1 sm:flex-none px-4 md:px-6 py-2.5 md:py-3 text-slate-400 text-[10px] md:text-[11px] font-black uppercase tracking-widest hover:text-slate-600 transition-all whitespace-nowrap" onClick={() => handleAction('Matrix Transformation (Month)')}>Month</button>
          </div>
          <Button 
            variant="accent" 
            size="lg"
            className="flex-1 lg:flex-none rounded-2xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest"
            onClick={() => navigate('/appointments/book')}
            leftIcon={<FaCalendarPlus size={12} className="md:w-3.5 md:h-3.5"/>}
          >
            New Booking
          </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        <div className="lg:col-span-3 space-y-6 md:order-last lg:order-none">
           <Card className="p-6 md:p-8 border-none shadow-premium bg-white relative overflow-hidden rounded-[24px] md:rounded-[32px] group">
             <h3 className="text-[10px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] mb-6 md:mb-10 flex items-center gap-4">
                <FaStethoscope size={12} className="text-clinicPrimary" /> Professional Matrix
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-4 relative z-10">
               <button 
                onClick={() => setSelectedPractitioner('All Practitioners')}
                className={`w-full text-left p-4 md:p-5 rounded-2xl md:rounded-[24px] border transition-all flex items-center justify-between group/btn active:scale-95 ${selectedPractitioner === 'All Practitioners' ? 'bg-clinicPrimary text-white border-clinicPrimary shadow-google' : 'bg-slate-50 border-slate-50 text-slate-400 hover:bg-white hover:border-clinicPrimary hover:text-slate-900'}`}
               >
                 <span className="text-[11px] md:text-[12px] font-black uppercase tracking-tight">Global Directory</span>
                 <FaUserMd size={12} className={selectedPractitioner === 'All Practitioners' ? 'text-white' : 'text-slate-300'}/>
               </button>
               {practitioners.map(dr => (
                 <button 
                  key={dr.id}
                  onClick={() => setSelectedPractitioner(dr.name)}
                  className={`w-full text-left p-4 md:p-5 rounded-2xl md:rounded-[24px] border transition-all group/dr active:scale-95 ${selectedPractitioner === dr.name ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-slate-50 border-slate-50 text-slate-400 hover:bg-white hover:border-clinicPrimary hover:text-slate-900'}`}
                 >
                   <div className="flex items-center gap-3 md:gap-4">
                     <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl ${dr.color} shadow-lg flex items-center justify-center text-white font-black transform group-hover/dr:rotate-6 transition-transform border-2 border-white/20 text-xs md:text-sm`}>
                        {dr.avatar}
                     </div>
                     <div className="flex-1 overflow-hidden">
                        <p className={`text-[12px] md:text-[13px] font-black leading-none truncate ${selectedPractitioner === dr.name ? 'text-white' : 'text-slate-700'}`}>{dr.name}</p>
                        <p className={`text-[8px] md:text-[9px] mt-1.5 md:mt-2 font-black uppercase tracking-widest opacity-60`}>{dr.role}</p>
                     </div>
                   </div>
                 </button>
               ))}
             </div>
             <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-clinicPrimary/5 rounded-full blur-3xl group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
           </Card>

           <Card className="p-6 md:p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[24px] md:rounded-[32px]">
              <FaHistory className="absolute -right-12 -bottom-12 text-white/5 text-[150px] md:text-[200px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <h3 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-6 md:mb-10 relative z-10">Queue Analytics</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 md:gap-5 relative z-10">
                 {[
                   { label: 'Arrived', count: 12, color: 'text-emerald-400' },
                   { label: 'Pending', count: 3, color: 'text-amber-400' },
                   { label: 'Next Room', count: 'Room 4', color: 'text-clinicPrimary' }
                 ].map((stat, i) => (
                   <div key={i} className="flex items-center justify-between p-4 md:p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group/stat shadow-glass">
                      <span className="text-[9px] md:text-[10px] font-black text-slate-500 group-hover/stat:text-white transition-colors uppercase tracking-tight">{stat.label}</span>
                      <span className={`text-[11px] md:text-[13px] font-black ${stat.color} uppercase tracking-tighter`}>{stat.count}</span>
                   </div>
                 ))}
              </div>
           </Card>
        </div>

        <div className="lg:col-span-9">
           <Card className="p-0 overflow-hidden border-none shadow-premium bg-white rounded-[24px] md:rounded-[40px]">
             <div className="p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between bg-slate-50/20 border-b border-slate-50 gap-6 md:gap-8">
                <div className="flex items-center justify-center gap-4 md:gap-8 order-2 md:order-1">
                   <button className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all active:scale-90 flex items-center justify-center group/nav" onClick={() => handleAction('Previous')}>
                      <FaChevronLeft size={12} className="group-hover/nav:-translate-x-1 transition-transform md:w-3.5 md:h-3.5"/>
                   </button>
                   <div className="text-center min-w-[150px] md:min-w-[200px]">
                      <h2 className="text-sm md:text-xl font-black text-slate-900 tracking-tighter uppercase leading-none">18 March 2026</h2>
                      <p className="text-[8px] md:text-[10px] font-black text-clinicPrimary uppercase tracking-[0.4em] mt-2 md:mt-3 whitespace-nowrap">Node Sync</p>
                   </div>
                   <button className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all active:scale-90 flex items-center justify-center group/nav" onClick={() => handleAction('Next')}>
                      <FaChevronRight size={12} className="group-hover/nav:translate-x-1 transition-transform md:w-3.5 md:h-3.5"/>
                   </button>
                </div>
                <div className="relative group/search w-full md:max-w-[350px] order-1 md:order-2">
                   <FaSearch className="absolute left-5 md:left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors md:w-3.5 md:h-3.5" size={12} />
                   <input 
                    type="text" 
                    placeholder="Search schedules..." 
                    className="w-full pl-12 md:pl-16 pr-5 md:pr-6 py-3.5 md:py-5 bg-white border border-slate-100 rounded-xl md:rounded-[28px] text-[11px] md:text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                   />
                </div>
             </div>

             <div className="relative custom-scrollbar overflow-y-auto max-h-[800px]">
                {timeSlots.map((slot, index) => {
                  const appointment = initialAppointments.find(a => a.time === slot && (selectedPractitioner === 'All Practitioners' || a.practitioner === selectedPractitioner));
                  return (
                    <div key={index} className="flex border-b border-slate-50 last:border-none group/slot hover:bg-slate-50/30 transition-colors">
                        <div className="w-16 md:w-32 p-4 md:p-10 border-r border-slate-50 bg-slate-50/10 flex flex-col items-center justify-center shrink-0">
                           <span className="text-xs md:text-[15px] font-black text-slate-900 group-hover/slot:text-clinicPrimary transition-colors tracking-tighter uppercase">{slot.split(' ')[0]}</span>
                           <span className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 md:mt-2">{slot.split(' ')[1]}</span>
                        </div>
                        <div className="flex-1 p-3 md:p-6 relative group/node overflow-hidden">
                           {appointment ? (
                              <div 
                               className={`p-4 md:p-8 rounded-[24px] md:rounded-[32px] border transition-all cursor-pointer hover:-translate-y-1 active:scale-95 group/booking relative overflow-hidden shadow-soft hover:shadow-google ${
                                 appointment.status === 'Confirmed Node' ? 'bg-white border-emerald-100 border-l-[6px] md:border-l-8 border-l-emerald-500' : 
                                 appointment.status === 'Arrived Node' ? 'bg-white border-blue-100 border-l-[6px] md:border-l-8 border-l-blue-500' : 
                                 'bg-white border-slate-100 border-l-[6px] md:border-l-8 border-l-clinicPrimary'
                               }`}
                               onClick={() => handleAction('Review', appointment)}
                              >
                                 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 md:gap-6 relative z-10">
                                    <div className="flex items-center gap-4 md:gap-6">
                                       <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-slate-50 flex items-center justify-center text-clinicPrimary font-black text-sm md:text-lg border border-slate-100 shadow-inner-soft group-hover/booking:scale-110 group-hover/booking:rotate-3 transition-all duration-500 shrink-0">
                                          {appointment.patient.split(' ').map(n=>n[0]).join('')}
                                       </div>
                                       <div className="min-w-0">
                                          <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-1 md:mb-2">
                                             <p className="text-sm md:text-[18px] font-black text-slate-900 uppercase tracking-tight truncate">{appointment.patient}</p>
                                             <span className={`px-2 py-1 md:px-4 md:py-1.5 rounded-lg md:rounded-xl text-[7px] md:text-[9px] font-black uppercase tracking-widest border shadow-soft ${
                                               appointment.status === 'Confirmed Node' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                               appointment.status === 'Arrived Node' ? 'bg-blue-50 text-blue-600 border-blue-100' : 
                                               'bg-slate-900 text-white border-slate-900 shadow-soft'
                                             }`}>
                                                {appointment.status.split(' ')[0]}
                                             </span>
                                          </div>
                                          <p className="text-[10px] md:text-[12px] font-black text-slate-400 flex items-center gap-2 md:gap-3 uppercase tracking-widest truncate">
                                             <FaStethoscope size={10} className="text-clinicPrimary opacity-60 md:w-3 md:h-3"/> {appointment.type.split(' ')[0]} • {appointment.practitioner.split(' ').pop()}
                                          </p>
                                       </div>
                                    </div>
                                    <div className="flex items-center gap-2 md:gap-4 md:opacity-0 group-hover/booking:opacity-100 transition-all md:translate-x-4 group-hover/booking:translate-x-0">
                                       <button className="flex-1 sm:flex-none h-10 md:w-12 md:h-12 rounded-xl md:rounded-[20px] bg-slate-50 border border-slate-100 text-slate-300 hover:text-blue-500 hover:bg-blue-50 hover:border-blue-100 shadow-soft transition-all active:scale-90 flex items-center justify-center text-[10px] font-black uppercase tracking-widest" onClick={(e) => { e.stopPropagation(); handleAction('Video', appointment); }}>
                                          <FaVideo size={14} className="md:w-4 md:h-4"/>
                                          <span className="ml-2 md:hidden">Video</span>
                                       </button>
                                       <button className="flex-1 sm:flex-none h-10 md:w-12 md:h-12 rounded-xl md:rounded-[20px] bg-clinicPrimary text-white shadow-google transition-all hover:scale-110 active:scale-90 flex items-center justify-center text-[10px] font-black uppercase tracking-widest" onClick={(e) => { e.stopPropagation(); handleAction('Arrive', appointment); }}>
                                          <FaCheckCircle size={14} className="md:w-4 md:h-4"/>
                                          <span className="ml-2 md:hidden">Arrive</span>
                                       </button>
                                    </div>
                                 </div>  <div className="absolute -top-10 -right-10 w-32 h-32 bg-clinicPrimary/5 rounded-full blur-2xl group-hover/booking:bg-clinicPrimary/10 transition-all"></div>
                             </div>
                          ) : (
                             <button 
                              className="w-full h-full min-h-[100px] rounded-[32px] border-4 border-dashed border-slate-50 hover:border-clinicPrimary/30 hover:bg-clinicPrimary/5 transition-all text-[11px] font-black text-slate-300 hover:text-clinicPrimary uppercase tracking-[0.3em] flex items-center justify-center group/add active:scale-[0.99] group/empty"
                              onClick={() => navigate('/appointments/book')}
                             >
                                <div className="p-4 rounded-2xl bg-white shadow-soft border border-slate-50 mr-6 group-hover/empty:scale-125 transition-all group-hover/empty:text-clinicPrimary group-hover/empty:rotate-90">
                                   <FaPlus size={14}/>
                                </div>
                                Initialize availability node
                             </button>
                          )}
                       </div>
                    </div>
                  );
                })}
             </div>
             
             <div className="p-6 md:p-10 bg-slate-50/30 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
                   <div className="flex items-center gap-2 md:gap-3">
                      <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
                      <span className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">Confirmed</span>
                   </div>
                   <div className="flex items-center gap-2 md:gap-3">
                      <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
                      <span className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">Arrived</span>
                   </div>
                   <div className="flex items-center gap-2 md:gap-3">
                      <span className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-clinicPrimary shadow-[0_0_10px_rgba(46,167,184,0.5)]"></span>
                      <span className="text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">Scheduled</span>
                   </div>
                </div>
                <p className="text-[8px] md:text-[11px] font-black text-slate-300 uppercase tracking-widest text-center">clinical v4.0.2 • secure partition</p>
             </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
