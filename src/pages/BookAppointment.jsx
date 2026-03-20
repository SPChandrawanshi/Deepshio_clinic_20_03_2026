import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaUser, FaStethoscope, FaChevronRight, FaSave, FaTimes, FaUserMd, FaPlus, FaSearch, FaHistory, FaCheckCircle, FaUserInjured, FaMicroscope, FaCreditCard, FaShieldAlt } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientId: '',
    serviceId: '',
    practitionerId: '',
    date: '2026-03-18',
    time: '',
    notes: ''
  });

  const services = [
    { id: 'SRV-01', name: 'Clinical Physiotherapy Intake', duration: '45 min', price: '$85', icon: <FaStethoscope /> },
    { id: 'SRV-02', name: 'Sports Biomechanics Analysis', duration: '60 min', price: '$120', icon: <FaMicroscope /> },
    { id: 'SRV-03', name: 'Neurological Assessment', duration: '30 min', price: '$75', icon: <FaShieldAlt /> },
    { id: 'SRV-04', name: 'Post-Op Rehab Protocol', duration: '45 min', price: '$80', icon: <FaUserInjured /> },
  ];

  const practitioners = [
    { id: 'DR-01', name: 'Dr. Sarah Wilson', role: 'Senior Physiotherapist', avatar: 'SW' },
    { id: 'DR-02', name: 'Dr. Michael Chen', role: 'Orthopedic Specialist', avatar: 'MC' },
    { id: 'DR-03', name: 'Dr. Emily Brown', role: 'Rehabilitation Expert', avatar: 'EB' },
  ];

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];

  const handleSave = () => {
    alert(`Clinical Registry: Booking node for Subject ${formData.patientId || 'New'} has been synchronized with the master ledger.`);
    navigate('/appointments');
  };

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Initialize Booking Node</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Synchronize new patient encounter parameters with the clinical scheduler grid.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
          <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] min-h-[3rem] h-auto py-3 md:h-14 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaHistory />}>Audit View</Button>
          <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] min-h-[3rem] h-auto py-3 md:h-14 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaPlus />}>Initialize Slot</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <Card className="p-10 border-none shadow-premium bg-white rounded-[40px] space-y-10 group relative overflow-hidden">
            <div className="flex items-center gap-6 mb-2">
               <div className="w-12 h-12 rounded-2xl bg-clinicPrimary/10 text-clinicPrimary flex items-center justify-center font-black text-lg shadow-inner-soft group-hover:rotate-6 transition-transform">1</div>
               <h3 className="text-[13px] font-black uppercase tracking-[0.3em] text-slate-900">Encounter Identity & Protocol</h3>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject Identity node</label>
                <div className="relative group/search">
                  <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={14}/>
                  <input 
                    type="text" 
                    placeholder="Query registered subjects by name or biometric ID..."
                    className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[28px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200"
                    onChange={(e) => setFormData({...formData, patientId: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {services.map(service => (
                  <div 
                    key={service.id}
                    onClick={() => setFormData({...formData, serviceId: service.id})}
                    className={`p-8 rounded-[32px] border-2 cursor-pointer transition-all group/card relative overflow-hidden hover:shadow-google ${formData.serviceId === service.id ? 'border-clinicPrimary bg-white shadow-premium' : 'border-slate-50 bg-slate-50/50 hover:bg-white hover:border-clinicPrimary/20'}`}
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-soft transform group-hover/card:scale-110 transition-transform ${formData.serviceId === service.id ? 'bg-clinicPrimary text-white' : 'bg-white text-clinicPrimary border border-slate-50'}`}>
                        {service.icon}
                      </div>
                      <span className={`text-[12px] font-black tracking-tighter ${formData.serviceId === service.id ? 'text-clinicPrimary' : 'text-slate-900'}`}>{service.price}</span>
                    </div>
                    <h4 className="text-[15px] font-black text-slate-900 leading-tight mb-2 uppercase tracking-tight">{service.name}</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{service.duration} protocol duration</p>
                    {formData.serviceId === service.id && (
                       <div className="absolute top-0 right-0 p-3">
                          <FaCheckCircle className="text-clinicPrimary" size={16}/>
                       </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] pointer-events-none"></div>
          </Card>

          <Card className="p-10 border-none shadow-premium bg-white rounded-[40px] space-y-10 group relative overflow-hidden">
            <div className="flex items-center gap-6 mb-2">
               <div className="w-12 h-12 rounded-2xl bg-clinicPrimary/10 text-clinicPrimary flex items-center justify-center font-black text-lg shadow-inner-soft group-hover:rotate-6 transition-transform">2</div>
               <h3 className="text-[13px] font-black uppercase tracking-[0.3em] text-slate-900">temporal Node Synchronous</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select temporal Node</label>
                <input type="date" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[28px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 shadow-inner-soft transition-all uppercase cursor-pointer" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sync Availability Hub</label>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map(time => (
                    <button 
                      key={time}
                      onClick={() => setFormData({...formData, time})}
                      className={`py-3.5 rounded-2xl text-[11px] font-black transition-all border shadow-soft active:scale-95 uppercase tracking-tighter ${formData.time === time ? 'bg-clinicPrimary text-white border-clinicPrimary shadow-google' : 'bg-white text-slate-400 border-slate-50 hover:border-clinicPrimary hover:text-clinicPrimary'}`}
                    >
                      {time.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] pointer-events-none"></div>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <Card className="p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[40px]">
            <FaHistory className="absolute -right-16 -bottom-16 text-white/5 text-[280px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
            <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-12 relative z-10 flex items-center gap-4">
               <FaCheckCircle /> Protocol Shard Summary
            </h3>
            
            <div className="space-y-8 relative z-10">
              <div className="pb-8 border-b border-white/5">
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 leading-none italic">Assigned Clinical Protocol</p>
                <p className="text-[18px] font-black text-white leading-tight uppercase tracking-tight">{services.find(s => s.id === formData.serviceId)?.name || 'Awating Protocol Selection'}</p>
              </div>
              
              <div className="pb-8 border-b border-white/5 grid grid-cols-2 gap-6">
                <div>
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 leading-none italic">Temporal Sync</p>
                   <div className="flex items-center gap-3">
                      <FaCalendarAlt className="text-clinicPrimary" size={10}/>
                      <span className="text-[12px] font-black text-white uppercase tracking-tighter">{formData.date || 'Undetermined'}</span>
                   </div>
                </div>
                <div>
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 leading-none italic">Temporal Slot</p>
                   <div className="flex items-center gap-3">
                      <FaClock className="text-clinicPrimary" size={10}/>
                      <span className="text-[12px] font-black text-white uppercase tracking-tighter">{formData.time || '--:--'}</span>
                   </div>
                </div>
              </div>

              <div className="pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Calculated Yield Node</span>
                  <span className="text-2xl font-black text-clinicPrimary tracking-tighter">{services.find(s => s.id === formData.serviceId)?.price || '$0.00'}</span>
                </div>
                <div className="p-5 bg-white/5 rounded-2xl border border-white/5 shadow-glass">
                   <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest leading-relaxed opacity-60">System Synchronized: 10% facility overhead node included in master ledger.</p>
                </div>
              </div>
            </div>
            <Button variant="accent" className="w-full mt-12 h-16 rounded-[24px] shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest relative z-10 hover:shadow-[0_0_25px_rgba(46,167,184,0.4)]" onClick={handleSave}>Finalize Registry</Button>
          </Card>

          <Card className="p-10 border-none shadow-premium bg-white rounded-[40px] group relative overflow-hidden">
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] mb-10 text-slate-900 flex items-center gap-4">
               <FaUserMd className="text-clinicPrimary" /> Practitioner Node
            </h3>
            <div className="space-y-4">
              {practitioners.map(p => (
                <div 
                  key={p.id}
                  onClick={() => setFormData({...formData, practitionerId: p.id})}
                  className={`p-6 rounded-[28px] border-2 flex items-center gap-6 cursor-pointer transition-all group/p hover:shadow-google ${formData.practitionerId === p.id ? 'border-clinicPrimary bg-white shadow-premium' : 'border-slate-50 bg-slate-50/50 hover:bg-white hover:border-clinicPrimary/20'}`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm border-2 shadow-soft group-hover/p:rotate-6 transition-all duration-500 ${formData.practitionerId === p.id ? 'bg-clinicPrimary text-white border-white/20' : 'bg-white text-slate-300 border-slate-50'}`}>{p.avatar}</div>
                  <div className="flex-1 overflow-hidden">
                    <p className={`text-[14px] font-black leading-none uppercase tracking-tight truncate ${formData.practitionerId === p.id ? 'text-slate-900' : 'text-slate-400 group-hover/p:text-slate-600'}`}>{p.name}</p>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] pointer-events-none"></div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
