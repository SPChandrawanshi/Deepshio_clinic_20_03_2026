import React, { useState } from 'react';
import { FaUserPlus, FaSearch, FaFilter, FaDownload, FaEllipsisV, FaChevronLeft, FaChevronRight, FaPlus, FaPhoneAlt, FaEnvelope, FaCalendarAlt, FaHistory, FaUserShield, FaCheckCircle, FaExclamationCircle, FaUserInjured, FaRegFileAlt, FaLock, FaChartLine, FaDatabase } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import { useNavigate } from 'react-router-dom';

const Patients = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [patients, setPatients] = useState([
    { id: 'PID-101', name: 'Alice Johnson', age: 34, gender: 'Female', lastVisit: '2026-03-12', status: 'Active Node', phone: '+1 234-567-8901', email: 'alice.j@example.com', risk: 'Low' },
    { id: 'PID-102', name: 'James Wilson', age: 45, gender: 'Male', lastVisit: '2026-03-14', status: 'Active Node', phone: '+1 234-567-8902', email: 'j.wilson@example.com', risk: 'Low' },
    { id: 'PID-103', name: 'Emily Brown', age: 28, gender: 'Female', lastVisit: '2026-03-10', status: 'Deferred', phone: '+1 234-567-8903', email: 'emily.b@example.com', risk: 'Moderate' },
    { id: 'PID-104', name: 'Michael Chen', age: 52, gender: 'Male', lastVisit: '2026-03-08', status: 'Inactive', phone: '+1 234-567-8904', email: 'm.chen@example.com', risk: 'High' },
    { id: 'PID-105', name: 'Sarah Jenkins', age: 39, gender: 'Female', lastVisit: '2026-03-15', status: 'Active Node', phone: '+1 234-567-8905', email: 's.jenkins@example.com', risk: 'Low' },
    { id: 'PID-106', name: 'David Miller', age: 41, gender: 'Male', lastVisit: '2026-03-05', status: 'Inactive', phone: '+1 234-567-8906', email: 'd.miller@example.com', risk: 'Standard' },
    { id: 'PID-107', name: 'Robert Fox', age: 56, gender: 'Male', lastVisit: '2026-03-16', status: 'Active Node', phone: '+1 234-567-8907', email: 'r.fox@example.com', risk: 'Low' },
    { id: 'PID-108', name: 'Jenny Wilson', age: 24, gender: 'Female', lastVisit: '2026-03-17', status: 'Active Node', phone: '+1 234-567-8908', email: 'j.wilson2@example.com', risk: 'Low' },
  ]);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPatients.length / itemsPerPage);
  const currentPatients = filteredPatients.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleAction = (action, p) => {
    alert(`Clinical Registry: Initiating "${action}" for Subject ${p ? p.id : 'Cluster'}. Authentication verified.`);
  };

  const handleExportXL = () => {
    const csvRows = [
      ['Patient ID', 'Full Name', 'Age', 'Gender', 'Last Visit', 'Status', 'Phone', 'Email'],
      ...filteredPatients.map(p => [p.id, p.name, p.age, p.gender, p.lastVisit, p.status, p.phone, p.email])
    ];
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `subject_directory_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[32px] md:rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none text-center lg:text-left">Subject Registry</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80 text-center lg:text-left">Administrate demographics and patient history trajectories.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="flex-1 lg:flex-none rounded-2xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" leftIcon={<FaDownload size={12} className="md:w-3.5 md:h-3.5"/>} onClick={handleExportXL}>Export</Button>
           <Button variant="accent" size="lg" className="flex-1 lg:flex-none rounded-2xl md:rounded-[24px] h-12 md:h-14 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" onClick={() => navigate('/patients/add')} leftIcon={<FaPlus size={12} className="md:w-3.5 md:h-3.5"/>}>Register</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {[
          { label: 'Active Subjects', count: '1,420', status: 'Verified', icon: <FaUserInjured />, color: 'clinicPrimary' },
          { label: 'Inflow Yield', count: '+12.4%', status: '30D Delta', icon: <FaChartLine />, color: 'emerald' },
          { label: 'Compliance Index', count: '99.8%', status: 'Audited', icon: <FaUserShield />, color: 'indigo' },
          { label: 'Global Capacity', count: 'Standard', status: 'Scale Active', icon: <FaDatabase />, color: 'slate' }
        ].map((stat, i) => (
          <Card key={i} className="p-6 md:p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-[24px] md:rounded-[32px]">
             <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-${stat.color === 'clinicPrimary' ? 'blue' : stat.color}-50 text-${stat.color === 'clinicPrimary' ? 'blue' : stat.color}-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}>
                   {React.cloneElement(stat.icon, { size: 18, className: "md:w-6 md:h-6" })}
                </div>
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors">{stat.status}</span>
             </div>
             <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 md:mb-2 opacity-60">{stat.label}</p>
             <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase whitespace-nowrap">{stat.count}</h3>
          </Card>
        ))}
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-premium bg-white rounded-[24px] md:rounded-[40px]">
        <div className="p-6 md:p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 bg-slate-50/20">
          <h3 className="text-[10px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] flex items-center gap-4">
             <FaUserInjured size={14} className="text-clinicPrimary md:w-4 md:h-4" /> directory partition
          </h3>
          <div className="relative group/search w-full md:max-w-[350px]">
            <FaSearch className="absolute left-5 md:left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors md:w-3.5 md:h-3.5" size={12} />
            <input 
              type="text" 
              placeholder="Search subjects..." 
              className="block w-full pl-12 md:pl-16 pr-5 md:pr-6 py-3.5 md:py-5 bg-white border border-slate-100 rounded-xl md:rounded-[28px] text-[11px] md:text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200" 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[700px] md:min-w-[1100px]">
            <thead className="bg-slate-50/50 text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] border-b border-slate-50">
              <tr>
                <th className="px-6 md:px-10 py-4 md:py-6">Subject</th>
                <th className="px-6 md:px-10 py-4 md:py-6 hidden sm:table-cell">Bio Parameters</th>
                <th className="px-6 md:px-10 py-4 md:py-6 text-center hidden md:table-cell">Last Visit</th>
                <th className="px-6 md:px-10 py-4 md:py-6 text-center">Status</th>
                <th className="px-6 md:px-10 py-4 md:py-6 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentPatients.length > 0 ? currentPatients.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer" onClick={() => navigate('/patients/profile')}>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white border border-slate-100 text-slate-300 group-hover:text-clinicPrimary group-hover:border-clinicPrimary/20 flex items-center justify-center font-black text-sm md:text-lg shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                        {p.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm md:text-[15px] font-black text-slate-900 group-hover:text-clinicPrimary transition-colors leading-none uppercase tracking-tight">{p.name}</p>
                        <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mt-2 md:mt-3">{p.id} <span className="hidden sm:inline">• {p.risk}</span></p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 hidden sm:table-cell">
                     <div className="flex flex-col gap-2 md:gap-3">
                       <p className="text-[11px] md:text-[13px] font-black text-slate-800 uppercase tracking-tight leading-none">{p.age} Y • {p.gender}</p>
                       <div className="flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                          <FaPhoneAlt size={8} className="text-clinicPrimary md:w-2.5 md:h-2.5"/>
                          <span className="text-[10px] md:text-[11px] font-bold text-slate-500">{p.phone}</span>
                       </div>
                     </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-center hidden md:table-cell">
                    <div className="flex flex-col items-center">
                       <p className="text-xs md:text-[13px] font-black text-slate-800 uppercase tracking-tight">{p.lastVisit}</p>
                       <span className="text-[8px] md:text-[9px] font-black text-slate-300 uppercase tracking-widest mt-2 flex items-center gap-2">
                          <FaCheckCircle className="text-emerald-500" size={8} /> Validated
                       </span>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className={`mx-auto w-fit px-4 md:px-6 py-1.5 md:py-2 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-widest border shadow-soft transition-all duration-500 ${
                      p.status === 'Active Node' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                      p.status === 'Deferred' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                      'bg-slate-50 text-slate-300 border-slate-100'
                    }`}>
                      {p.status.split(' ')[0]}
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-right">
                    <div className="flex items-center justify-end gap-2 md:gap-3 md:opacity-0 group-hover:opacity-100 transition-all transform md:translate-x-4 group-hover:translate-x-0">
                      <button className="hidden sm:flex w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:bg-blue-50 hover:border-blue-100 transition-all items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Email', p); }}>
                        <FaEnvelope size={12} className="md:w-3.5 md:h-3.5"/>
                      </button>
                      <button className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-clinicPrimary text-white shadow-google flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
                        <FaChevronRight size={10} className="md:w-3 md:h-3"/>
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="px-10 py-32 text-center text-slate-300 font-black uppercase tracking-[0.3em] opacity-40">Zero subject entities detected in partition</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-10 bg-slate-50/30 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-8">
           <div className="flex gap-4">
             <Button 
               variant="secondary" 
               size="icon" 
               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
               disabled={currentPage === 1}
               className="rounded-2xl border border-slate-100 bg-white shadow-premium h-14 w-14 active:scale-95 transition-all"
             >
               <FaChevronLeft size={12} />
             </Button>
             <Button 
               variant="secondary" 
               size="icon" 
               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
               disabled={currentPage === totalPages}
               className="rounded-2xl border border-slate-100 bg-white shadow-premium h-14 w-14 active:scale-95 transition-all"
             >
               <FaChevronRight size={12} />
             </Button>
           </div>
           <div className="flex items-center gap-6">
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Listing shard {currentPage} of {totalPages || 1}</p>
              <div className="hidden sm:flex h-10 w-px bg-slate-100 mx-2"></div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Total Registry: {filteredPatients.length}</p>
           </div>
        </div>
      </Card>
      
      <Card className="p-6 md:p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[32px] md:rounded-[40px] cursor-pointer" onClick={() => handleAction('Security Audit Profile')}>
         <FaLock className="absolute -right-20 -bottom-20 text-white/5 text-[200px] md:text-[300px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
         <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 relative z-10">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-[32px] bg-clinicPrimary flex items-center justify-center text-white shadow-google group-hover:scale-110 group-hover:rotate-6 transition-all duration-700">
               <FaUserShield size={24} className="md:w-9 md:h-9"/>
            </div>
            <div className="flex-1 text-center md:text-left">
               <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-2 md:mb-4">Privacy Protocol</h3>
               <p className="text-[11px] md:text-[13px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-relaxed max-w-2xl opacity-80">All subject data is sharded and encrypted via AES-256. Access restricted to authorized personnel.</p>
            </div>
            <div className="flex items-center gap-3 md:gap-4 bg-white/5 px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl border border-white/10 group-hover:bg-white/10 transition-all">
               <FaCheckCircle className="text-emerald-500 animate-pulse w-3.5 h-3.5 md:w-4 md:h-4" />
               <span className="text-[9px] md:text-[11px] font-black text-white uppercase tracking-widest">Active Guard</span>
            </div>
         </div>
      </Card>
    </div>
  );
};

export default Patients;
