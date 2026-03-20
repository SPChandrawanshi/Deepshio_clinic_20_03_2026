import React, { useState } from 'react';
import { FaFileInvoiceDollar, FaCheckCircle, FaExclamationTriangle, FaSearch, FaFilter, FaPlus, FaCloudUploadAlt, FaHistory, FaShieldAlt, FaDatabase, FaMicroscope, FaCreditCard, FaExchangeAlt, FaFileDownload } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const InsuranceClaims = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [claims, setClaims] = useState([
    { id: 'CLM-001', patient: 'Alice Johnson', provider: 'Bupa Global', code: 'C-20093', date: 'Mar 15, 2026', amount: '$450.00', status: 'Submitted Node' },
    { id: 'CLM-002', patient: 'Bob Smith', provider: 'AXA PPP Grid', code: 'C-20094', date: 'Mar 14, 2026', amount: '$120.00', status: 'Approved Node' },
    { id: 'CLM-003', patient: 'Charlie Brown', provider: 'Vitality Sync', code: 'C-20095', date: 'Mar 12, 2026', amount: '$300.00', status: 'Rejected Node' },
    { id: 'CLM-004', patient: 'Diana Prince', provider: 'Bupa Global', code: 'C-20096', date: 'Mar 10, 2026', amount: '$85.00', status: 'Approved Node' },
  ]);

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          claim.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          claim.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || claim.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAction = (action, item) => {
    alert(`Financial Node Sync: Initiating "${action}" for Claim ${item ? item.code : 'Batch'}. Verification hash: AES-256 confirmed.`);
  };

  const handleExportXL = () => {
    const csvRows = [
      ['ID', 'Patient', 'Provider', 'Claim ID', 'Date', 'Amount', 'Status'],
      ...filteredClaims.map(c => [c.id, c.patient, c.provider, c.code, c.date, c.amount, c.status])
    ];
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "clinical_claims_matrix.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[40px]">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Claims Intelligence</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80">Track reimbursement claims and provider settlement nodes.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
          <Button 
            variant="secondary" 
            size="lg"
            onClick={handleExportXL}
            className="w-full sm:w-auto lg:flex-none rounded-xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center"
            leftIcon={<FaFileDownload size={12}/>}
          >
            Export
          </Button>
          <Button 
            variant="accent" 
            size="lg"
            onClick={() => handleAction('Batch Dispatch')}
            className="w-full sm:w-auto lg:flex-none rounded-xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center"
            leftIcon={<FaCloudUploadAlt size={14}/>}
          >
            Submit Batch
          </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {[
          { label: 'Submitted Nodes', count: '12', delta: 'Live', icon: <FaExchangeAlt />, color: 'blue' },
          { label: 'Approved Yield', count: '$8,420', delta: '+14%', icon: <FaCheckCircle />, color: 'emerald' },
          { label: 'Interruptions', count: '04', delta: 'High', icon: <FaExclamationTriangle />, color: 'rose' },
          { label: 'Institutional Sync', count: '99.2%', delta: 'Audited', icon: <FaShieldAlt />, color: 'indigo' }
        ].map((stat, i) => (
          <Card key={i} className="p-6 md:p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-3xl md:rounded-[32px]">
             <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-${stat.color}-50 text-${stat.color}-500 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform`}>
                   {React.cloneElement(stat.icon, { size: 20 })}
                </div>
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors uppercase">{stat.delta}</span>
             </div>
             <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 md:mb-2 opacity-60">{stat.label}</p>
             <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase">{stat.count}</h3>
          </Card>
        ))}
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-premium bg-white rounded-3xl md:rounded-[40px]">
        <div className="p-6 md:p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 bg-slate-50/20 transition-all">
          <h3 className="text-[10px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] md:tracking-[0.25em] flex items-center gap-3 md:gap-4 transition-all">
             <FaDatabase size={12} className="text-clinicPrimary" /> claims partition
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 w-full md:w-auto">
             <div className="relative group/search flex-1 lg:min-w-[350px] w-full md:w-auto">
               <FaSearch className="absolute left-5 md:left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={12}/>
               <input 
                 type="text" 
                 placeholder="Search claims..." 
                 className="block w-full pl-12 md:pl-16 pr-5 md:pr-6 py-4 md:py-5 bg-white border border-slate-100 rounded-2xl md:rounded-[28px] text-[12px] md:text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
             </div>
             <select 
               className="w-full md:w-auto px-6 md:px-8 py-4 md:py-5 bg-white border border-slate-100 rounded-xl md:rounded-[24px] text-[10px] md:text-[11px] font-black text-slate-500 hover:text-clinicPrimary hover:shadow-google transition-all shadow-soft uppercase tracking-[0.1em] outline-none cursor-pointer active:scale-95"
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
             >
               <option value="All">All statuses</option>
               <option value="Submitted Node">Submitted</option>
               <option value="Approved Node">Approved</option>
               <option value="Rejected Node">Rejected</option>
             </select>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[1000px]">
            <thead className="bg-slate-50/50 text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.25em] border-b border-slate-50 transition-all">
              <tr>
                <th className="px-6 md:px-10 py-5 md:py-6">Subject & Provider</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Hash</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Temporal</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Valuation</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Status</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredClaims.length > 0 ? filteredClaims.map(claim => (
                <tr key={claim.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer border-l-4 border-transparent hover:border-clinicPrimary" onClick={() => handleAction('Review Protocol Shard', claim)}>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className="flex items-center gap-4 md:gap-6">
                       <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white shadow-premium text-clinicPrimary flex items-center justify-center border border-slate-50 transform md:group-hover:rotate-6 md:group-hover:scale-110 transition-all duration-500 font-black text-[10px] md:text-xs shrink-0">
                          {claim.provider.substring(0,2).toUpperCase()}
                       </div>
                       <div className="min-w-0">
                          <p className="text-[14px] md:text-[15px] font-black text-slate-900 truncate tracking-tight">{claim.patient}</p>
                          <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mt-2 md:mt-3 truncate">{claim.provider} • ID {claim.id}</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-center text-[11px] md:text-[12px] font-black text-slate-500 uppercase tracking-widest">{claim.code}</td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-center text-[11px] md:text-[12px] font-black text-slate-500 uppercase tracking-widest">{claim.date}</td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-center text-[14px] md:text-[16px] font-black text-slate-900 tracking-tighter uppercase">{claim.amount}</td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className={`mx-auto flex items-center justify-center gap-2 md:gap-3 px-4 md:px-5 py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-widest border transition-all shadow-soft whitespace-nowrap ${
                      claim.status === 'Approved Node' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                      claim.status === 'Rejected Node' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                      'bg-blue-50 text-blue-600 border-blue-100'
                    }`}>
                       <span className={`w-1 md:w-1.5 h-1 md:h-1.5 rounded-full ${claim.status === 'Approved Node' ? 'bg-emerald-500' : claim.status === 'Rejected Node' ? 'bg-rose-500' : 'bg-blue-500'}`}></span>
                       {claim.status}
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-right">
                    <div className="flex items-center justify-end gap-2 md:gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                       <button className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:bg-blue-50 hover:border-blue-100 hover:shadow-google transition-all flex items-center justify-center active:scale-90 shrink-0" onClick={(e) => { e.stopPropagation(); handleAction('Download Receipt Shard', claim); }}>
                          <FaFileDownload size={14}/>
                       </button>
                       <button className="w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-clinicPrimary text-white shadow-google flex items-center justify-center hover:scale-110 active:scale-95 transition-all shrink-0">
                          <FaPlus size={12}/>
                       </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="px-10 py-32 text-center">
                     <div className="flex flex-col items-center justify-center text-slate-300">
                        <FaDatabase size={48} className="mb-6 opacity-20"/>
                        <p className="text-[11px] font-black uppercase tracking-[0.3em]">No matching protocol shards found in clinical ledger</p>
                     </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
         <Card className="p-8 md:p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-3xl md:rounded-[40px]">
            <FaShieldAlt className="absolute -right-16 -bottom-16 text-white/5 text-[200px] md:text-[280px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 relative z-10">
               <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-[32px] bg-white/5 flex items-center justify-center text-clinicPrimary shadow-glass border border-white/10 md:group-hover:scale-110 md:group-hover:rotate-6 transition-all duration-700 shrink-0">
                  <FaHistory size={24} className="md:w-9 md:h-9"/>
               </div>
               <div className="flex-1 text-center md:text-left transition-all">
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter mb-2 md:mb-4">Historical Projection</h3>
                  <p className="text-[11px] md:text-[13px] font-bold text-slate-500 uppercase tracking-[0.15em] md:tracking-[0.2em] leading-relaxed opacity-80">94.2% sync rate verified across the grid.</p>
               </div>
            </div>
         </Card>
         
         <Card className="p-8 md:p-10 border-none shadow-premium bg-white group hover:shadow-google transition-all rounded-3xl md:rounded-[40px] cursor-pointer" onClick={() => handleAction('Global Revenue Audit')}>
            <h4 className="text-[10px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] md:tracking-[0.25em] mb-8 md:mb-10 flex items-center gap-3 md:gap-4 leading-none transition-all">
               <FaMicroscope size={12} className="text-clinicPrimary md:w-4 md:h-4" /> <span className="uppercase">yield audit partition</span>
            </h4>
            <div className="space-y-6">
               <div className="flex items-center justify-between p-5 md:p-6 bg-slate-50 rounded-2xl md:rounded-[28px] border border-slate-100 group-hover:bg-white transition-all">
                  <div>
                     <p className="text-[18px] md:text-[20px] font-black text-slate-900 tracking-tighter uppercase">$124,500.00</p>
                     <p className="text-[8px] md:text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Synchronized Yield</p>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-soft shrink-0">
                     <FaCheckCircle size={18} className="md:w-5 md:h-5"/>
                  </div>
               </div>
            </div>
         </Card>
      </div>
    </div>
  );
};

export default InsuranceClaims;
