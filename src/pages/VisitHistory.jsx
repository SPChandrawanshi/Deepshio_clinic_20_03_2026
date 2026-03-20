import React, { useState } from 'react';
import { FaHistory, FaCalendarAlt, FaUserMd, FaFileAlt, FaChevronRight, FaFilter, FaSearch, FaDownload, FaClinicMedical, FaClock, FaCheckCircle, FaTimesCircle, FaEllipsisV, FaSync, FaMicroscope, FaBrain, FaLayerGroup } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const VisitHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExporting, setIsExporting] = useState(false);
  
  const visits = [
    { id: 'VH-901', date: '15 Mar 2026', time: '10:30 AM', practitioner: 'Dr. Sarah Wilson', service: 'Physio Evolution', clinic: 'Main Clinic Node', status: 'Verified' },
    { id: 'VH-842', date: '28 Feb 2026', time: '02:00 PM', practitioner: 'Dr. Michael Chen', service: 'Bio-Metric Massage', clinic: 'Main Clinic Node', status: 'Verified' },
    { id: 'VH-711', date: '10 Feb 2026', time: '11:15 AM', practitioner: 'Dr. Sarah Wilson', service: 'Initial Assessment', clinic: 'North Partition', status: 'Verified' },
    { id: 'VH-605', date: '20 Jan 2026', time: '09:00 AM', practitioner: 'Dr. John Miller', service: 'ACL Rehabilitation', clinic: 'West Branch Node', status: 'Revoked' },
  ];

  const filteredVisits = visits.filter(v => 
    v.practitioner.toLowerCase().includes(searchTerm.toLowerCase()) || 
    v.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Chronology Export: Generating encrypted medical history ledger (CSV). Handshake verified.');
    }, 1500);
  };

  const handleAction = (action, id) => {
    alert(`Chronology Logic: Initiating "${action}" for Temporal Node ${id ? id : 'Cluster'}. Authentication verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Global Visit Chronology</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Log of longitudinal patient consultations, treatment nodes, and sharded medical history.</p>
        </div>
        <div className="flex gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="flex-1 lg:flex-none rounded-[24px] h-14 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest" onClick={() => handleAction('Review Full Audit Ledger')} leftIcon={<FaHistory />}>Audit Ledger</Button>
           <Button variant="accent" size="lg" className="flex-1 lg:flex-none rounded-[24px] h-14 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest" onClick={handleExport} disabled={isExporting} leftIcon={isExporting ? null : <FaDownload />}>
             {isExporting ? 'Compiling XL...' : 'Export History'}
           </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="bg-white rounded-[48px] shadow-premium overflow-hidden border border-slate-50 relative group">
        <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-10 bg-slate-50/20">
          <div className="relative flex-1 group w-full max-w-2xl">
            <FaSearch className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-clinicPrimary transition-colors" size={16}/>
            <input 
              type="text" 
              placeholder="Search chronology by practitioner, ID or clinical service..." 
              className="w-full pl-20 pr-8 py-6 bg-white border border-slate-100 rounded-[32px] text-[14px] font-bold text-slate-600 outline-none focus:ring-8 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-4">
             <button className="w-16 h-16 border border-slate-100 rounded-[24px] text-slate-400 hover:text-clinicPrimary hover:shadow-google hover:bg-white transition-all bg-slate-50 shadow-soft active:scale-90 flex items-center justify-center" onClick={() => handleAction('Toggle Advanced Filters')}>
               <FaFilter size={18}/>
             </button>
             <button className="w-16 h-16 border border-slate-100 rounded-[24px] text-slate-400 hover:text-clinicPrimary hover:shadow-google hover:bg-white transition-all bg-slate-50 shadow-soft active:scale-90 flex items-center justify-center font-black" onClick={() => handleAction('Synchronize Registry')}>
               <FaSync size={18}/>
             </button>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left min-w-[1100px]">
            <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] border-b border-slate-50">
              <tr>
                <th className="px-12 py-8">Temporal Node</th>
                <th className="px-12 py-8">Practitioner</th>
                <th className="px-12 py-8">Clinical Protocol</th>
                <th className="px-12 py-8">Clinic Hub</th>
                <th className="px-12 py-8 text-center">Integrity</th>
                <th className="px-12 py-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredVisits.length > 0 ? filteredVisits.map(visit => (
                <tr key={visit.id} className="hover:bg-slate-50/80 transition-all group/tr cursor-pointer" onClick={() => handleAction('View Medical Memo', visit.id)}>
                  <td className="px-12 py-10">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-white rounded-[24px] shadow-premium border border-slate-100 flex items-center justify-center text-clinicPrimary group-hover/tr:scale-110 group-hover/tr:rotate-6 group-hover/tr:bg-clinicPrimary group-hover/tr:text-white transition-all duration-700">
                        <FaCalendarAlt size={20}/>
                      </div>
                      <div>
                        <p className="text-[16px] font-black text-slate-900 group-hover/tr:text-clinicPrimary transition-colors leading-none mb-3 uppercase tracking-tight">{visit.date}</p>
                        <div className="flex items-center gap-2">
                           <div className="px-2 py-0.5 bg-slate-50 rounded-md border border-slate-100">
                              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{visit.time}</span>
                           </div>
                           <span className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">{visit.id}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-12 py-10">
                     <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                           <FaUserMd size={14} />
                        </div>
                        <p className="text-[14px] font-black text-slate-700 uppercase tracking-tight group-hover/tr:text-slate-900 transition-colors italic">{visit.practitioner}</p>
                     </div>
                  </td>
                  <td className="px-12 py-10">
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.1em] px-4 py-2 bg-slate-50 rounded-xl group-hover/tr:bg-clinicPrimary/5 group-hover/tr:text-clinicPrimary transition-all border border-transparent group-hover/tr:border-clinicPrimary/10">{visit.service}</span>
                  </td>
                  <td className="px-12 py-10">
                    <div className="flex items-center gap-3">
                       <FaClinicMedical size={12} className="text-slate-200" />
                       <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic">{visit.clinic}</p>
                    </div>
                  </td>
                  <td className="px-12 py-10">
                    <div className={`mx-auto w-fit px-5 py-2 rounded-2xl text-[9px] font-black uppercase tracking-[0.2em] border shadow-soft flex items-center gap-3 ${
                      visit.status === 'Verified' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-500 border-rose-100'
                    }`}>
                      {visit.status === 'Verified' ? <FaCheckCircle size={10} className="animate-pulse"/> : <FaTimesCircle size={10}/>}
                      {visit.status}
                    </div>
                  </td>
                  <td className="px-12 py-10 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-0 group-hover/tr:opacity-100 transition-all transform translate-x-4 group-hover/tr:translate-x-0">
                       <button className="w-12 h-12 rounded-[20px] bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('View Medical Memo', visit.id); }}>
                          <FaFileAlt size={16}/>
                       </button>
                       <button className="w-12 h-12 rounded-[20px] bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Clone Temporal Node', visit.id); }}>
                          <FaHistory size={16}/>
                       </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                   <td colSpan="6" className="px-10 py-40 text-center">
                      <div className="flex flex-col items-center justify-center">
                         <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center mb-8 shadow-inner-soft text-slate-200 group-hover:scale-110 transition-transform duration-1000">
                            <FaHistory size={40} className="animate-spin-slow" />
                         </div>
                         <h3 className="text-lg font-black text-slate-300 uppercase tracking-[0.4em]">No Temporal Nodes Found</h3>
                         <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-4 italic opacity-60">System was unable to locate matching chronology in this clinical partition.</p>
                      </div>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="p-10 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50/10">
            <div className="flex items-center gap-6">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Temporal Registry Page 1 of 1</p>
                <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                   <div className="bg-clinicPrimary h-full rounded-full" style={{ width: '100%' }}></div>
                </div>
            </div>
            <div className="flex gap-4">
               <Button variant="secondary" className="h-12 rounded-xl text-[9px] font-black uppercase tracking-widest px-6" disabled>Previous Cycle</Button>
               <Button variant="secondary" className="h-12 rounded-xl text-[9px] font-black uppercase tracking-widest px-6" disabled>Next Cycle</Button>
            </div>
        </div>
        <div className="absolute right-0 top-0 w-32 h-32 bg-clinicPrimary/5 rounded-bl-[100px] pointer-events-none group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
         <Card className="p-10 bg-slate-900 text-white rounded-[40px] border-none shadow-premium relative overflow-hidden group hover:shadow-google transition-all cursor-pointer" onClick={() => handleAction('Review Retention Logic')}>
            <FaBrain className="absolute -right-8 -bottom-8 text-white/5 text-[150px] rotate-12 transition-transform group-hover:rotate-0 duration-1000"/>
            <div className="flex items-center gap-6 mb-8 relative z-10">
               <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center text-clinicPrimary">
                  <FaBrain size={24}/>
               </div>
               <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-white">Neural Compliance</h4>
            </div>
            <p className="text-2xl font-black text-white tracking-tighter uppercase mb-4 relative z-10">94.2% Stability</p>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed opacity-80 italic relative z-10">Clinical follow-up loyalty index synchronized across all nodes.</p>
         </Card>

         <Card className="p-10 bg-white rounded-[40px] border-none shadow-premium relative overflow-hidden group hover:shadow-google transition-all cursor-pointer" onClick={() => handleAction('Audit Clinical Depth')}>
            <div className="flex items-center gap-6 mb-8 relative z-10">
               <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-clinicPrimary shadow-soft">
                  <FaMicroscope size={24}/>
               </div>
               <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Protocol Depth</h4>
            </div>
            <p className="text-2xl font-black text-slate-500 tracking-tighter uppercase mb-4 relative z-10">142 Care Cycles</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-60 italic relative z-10">Aggregated clinical touchpoints verified for Q1 period.</p>
         </Card>

         <Card className="p-10 bg-white rounded-[40px] border-none shadow-premium relative overflow-hidden group hover:shadow-google transition-all cursor-pointer" onClick={() => handleAction('Run Predictive Forecasting')}>
            <div className="flex items-center gap-6 mb-8 relative z-10">
               <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-clinicPrimary shadow-soft">
                  <FaLayerGroup size={24}/>
               </div>
               <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Expansion Modeling</h4>
            </div>
            <p className="text-2xl font-black text-clinicPrimary tracking-tighter uppercase mb-4 relative z-10">Target +18% Δ</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-60 italic relative z-10">Modeling operational load nodes based on current chronology velocity.</p>
         </Card>
      </div>
    </div>
  );
};

export default VisitHistory;
