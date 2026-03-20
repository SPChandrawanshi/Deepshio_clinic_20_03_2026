import React, { useState } from 'react';
import { FaFileInvoiceDollar, FaCheckCircle, FaClock, FaExclamationCircle, FaSearch, FaFilter, FaDownload, FaPlus, FaArrowRight, FaCreditCard, FaExchangeAlt, FaShieldAlt, FaHistory, FaBuilding, FaPiggyBank, FaChartLine } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const Payments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [transactions, setTransactions] = useState([
    { id: 'INV-001', patient: 'Alice Johnson', date: 'Mar 17, 2026', amount: '$85.00', status: 'Settled Node', method: 'Visa Shard •• 4242' },
    { id: 'INV-002', patient: 'Bob Smith', date: 'Mar 16, 2026', amount: '$120.00', status: 'Audit Pending', method: 'Institutional Transfer' },
    { id: 'INV-003', patient: 'Charlie Brown', date: 'Mar 15, 2026', amount: '$65.00', status: 'Settled Node', method: 'Physical Currency' },
    { id: 'INV-004', patient: 'Diana Prince', date: 'Mar 14, 2026', amount: '$95.00', status: 'Execution Failure', method: 'Mastercard Shard •• 8888' },
  ]);

  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.patient.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAction = (action, item) => {
    alert(`Financial Node Sync: Initiating "${action}" for Transaction ${item ? item.id : 'Cluster'}. Compliance Verified.`);
  };

  const handleExportXL = () => {
    const csvRows = [
      ['Invoice ID', 'Patient', 'Date', 'Amount', 'Method', 'Status'],
      ...filteredTransactions.map(t => [t.id, t.patient, t.date, t.amount, t.method, t.status])
    ];
    const csvContent = "data:text/csv;charset=utf-8," + csvRows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `payment_ledger_sync_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Settled Node': return 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-soft';
      case 'Audit Pending': return 'bg-amber-50 text-amber-600 border-amber-100 shadow-soft';
      case 'Execution Failure': return 'bg-rose-50 text-rose-600 border-rose-100 shadow-soft';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[40px]">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Financial Ledger</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80">Orchestrate clinic revenue shards and invoicing protocols.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
          <Button 
            variant="secondary" 
            size="lg"
            onClick={handleExportXL}
            className="w-full sm:w-auto lg:flex-none rounded-xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center"
            leftIcon={<FaDownload size={12}/>}
          >
            Export
          </Button>
          <Button 
            variant="accent" 
            size="lg"
            onClick={() => handleAction('Initialize PCI Protocol')}
            className="w-full sm:w-auto lg:flex-none rounded-xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center"
            leftIcon={<FaPlus size={12}/>}
          >
            Record
          </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        <Card className="p-8 md:p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-3xl md:rounded-[32px]">
           <FaPiggyBank className="absolute -right-8 -top-8 text-white/5 text-[120px] md:text-[150px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
           <p className="text-[9px] md:text-[10px] font-black text-clinicPrimary uppercase tracking-[0.2em] mb-3 md:mb-4 relative z-10">Outstanding</p>
           <h2 className="text-3xl md:text-4xl font-black text-white leading-none tracking-tighter relative z-10">$4,240.50</h2>
           <div className="mt-6 md:mt-8 flex items-center gap-2 md:gap-3 relative z-10">
              <span className="flex h-1.5 md:h-2 w-1.5 md:w-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">12 Deviations</span>
           </div>
        </Card>
        
        {[
          { label: 'Yield (MTD)', value: '$18,850.00', delta: '↑ 12.4%', icon: <FaChartLine />, color: 'emerald' },
          { label: 'Settlement Node', count: '98.2%', delta: 'Optimal', icon: <FaShieldAlt />, color: 'indigo' },
          { label: 'Active Invoices', count: '142', delta: 'Sync', icon: <FaFileInvoiceDollar />, color: 'blue' }
        ].map((stat, i) => (
          <Card key={i} className="p-6 md:p-8 border-none shadow-premium bg-white group hover:-translate-y-1 transition-all rounded-3xl md:rounded-[32px]">
             <div className="flex justify-between items-start mb-4 md:mb-6">
                <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-${stat.color === 'emerald' ? 'emerald' : stat.color === 'indigo' ? 'indigo' : 'blue'}-50 text-${stat.color === 'emerald' ? 'emerald' : stat.color === 'indigo' ? 'indigo' : 'blue'}-600 flex items-center justify-center shadow-soft group-hover:scale-110 transition-transform font-black`}>
                   {stat.icon ? React.cloneElement(stat.icon, { size: 20 }) : stat.value[0]}
                </div>
                <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-300 group-hover:text-slate-500 transition-colors">{stat.delta}</span>
             </div>
             <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 opacity-60">{stat.label}</p>
             <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase">{stat.value || stat.count}</h3>
          </Card>
        ))}
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-premium bg-white rounded-3xl md:rounded-[40px]">
        <div className="p-6 md:p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 bg-slate-50/20 transition-all">
          <h3 className="text-[10px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] md:tracking-[0.25em] flex items-center gap-3 md:gap-4">
             <FaExchangeAlt size={12} className="text-clinicPrimary" /> ledger sync
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 w-full md:w-auto">
             <div className="relative group/search flex-1 lg:min-w-[350px] w-full md:w-auto">
               <FaSearch className="absolute left-5 md:left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={12}/>
               <input 
                 type="text" 
                 placeholder="Search entries..." 
                 className="block w-full pl-12 md:pl-16 pr-5 md:pr-6 py-4 md:py-5 bg-white border border-slate-100 rounded-2xl md:rounded-[28px] text-[12px] md:text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-200" 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
             </div>
             <select 
               className="w-full md:w-auto px-6 md:px-8 py-4 md:py-5 bg-white border border-slate-100 rounded-xl md:rounded-[24px] text-[10px] md:text-[11px] font-black text-slate-500 hover:text-clinicPrimary hover:shadow-google transition-all shadow-soft uppercase tracking-[0.1em] outline-none cursor-pointer active:scale-95"
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
             >
               <option value="All">All Transactions</option>
               <option value="Settled Node">Settled Node</option>
               <option value="Audit Pending">Audit Pending</option>
               <option value="Execution Failure">Execution Failure</option>
             </select>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left min-w-[1000px]">
            <thead className="bg-slate-50/50 text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.25em] border-b border-slate-50 transition-all">
              <tr>
                <th className="px-6 md:px-10 py-5 md:py-6">Protocol ID</th>
                <th className="px-6 md:px-10 py-5 md:py-6">Subject Entity</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Temporal sync</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Valuation</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-center">Status</th>
                <th className="px-6 md:px-10 py-5 md:py-6 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredTransactions.length > 0 ? filteredTransactions.map(t => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer border-l-4 border-transparent hover:border-clinicPrimary" onClick={() => handleAction('Deep Audit Protocol', t)}>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                     <span className="text-[12px] md:text-[13px] font-black text-clinicPrimary group-hover:scale-110 inline-block transition-transform">{t.id}</span>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className="flex items-center gap-4 md:gap-6">
                       <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-slate-50 text-slate-300 border border-slate-100 flex items-center justify-center font-black group-hover:bg-clinicPrimary group-hover:text-white md:group-hover:rotate-6 transition-all duration-500 shrink-0">
                          {t.patient[0]}
                       </div>
                       <div className="min-w-0">
                          <p className="text-[14px] md:text-[15px] font-black text-slate-900 truncate tracking-tight">{t.patient}</p>
                          <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mt-1 truncate">{t.method}</p>
                       </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-center text-[11px] md:text-[12px] font-black text-slate-500 uppercase tracking-widest">{t.date}</td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-center text-base md:text-[18px] font-black text-slate-900 tracking-tighter uppercase">{t.amount}</td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className={`mx-auto flex items-center justify-center gap-2 md:gap-3 px-4 md:px-5 py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-widest border transition-all shadow-soft ${getStatusStyle(t.status)}`}>
                       <span className={`w-1 md:w-1.5 h-1 md:h-1.5 rounded-full ${t.status === 'Settled Node' ? 'bg-emerald-500' : t.status === 'Execution Failure' ? 'bg-rose-500' : 'bg-amber-500'}`}></span>
                       {t.status}
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-right">
                    <div className="flex items-center justify-end gap-2 md:gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                       <button className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-[20px] bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:bg-blue-50 hover:border-blue-100 hover:shadow-google transition-all flex items-center justify-center active:scale-95 shrink-0" onClick={(e) => { e.stopPropagation(); handleAction('Download Settlement Shard', t); }}>
                          <FaDownload size={14}/>
                       </button>
                       <button className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-[20px] bg-clinicPrimary text-white shadow-google flex items-center justify-center hover:scale-110 active:scale-95 transition-all shrink-0">
                          <FaArrowRight size={12}/>
                       </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                   <td colSpan="6" className="px-10 py-32 text-center">
                     <div className="flex flex-col items-center justify-center text-slate-200">
                        <FaFileInvoiceDollar size={48} className="mb-6 opacity-10"/>
                        <p className="text-[11px] font-black uppercase tracking-[0.3em]">Zero financial protocol shards detected in current query</p>
                     </div>
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
      
      <div className="flex flex-col lg:flex-row gap-6 md:gap-10">
         <Card className="flex-1 p-8 md:p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-3xl md:rounded-[40px] cursor-pointer" onClick={() => handleAction('Security Protocol Audit')}>
            <FaShieldAlt className="absolute -right-16 -bottom-16 text-white/5 text-[180px] md:text-[250px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
            <div className="flex items-center gap-6 md:gap-8 relative z-10 transition-all">
               <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl md:rounded-[24px] bg-white/5 flex items-center justify-center text-clinicPrimary shadow-glass border border-white/10 group-hover:rotate-6 transition-all duration-700 shrink-0">
                  <FaHistory size={20} className="md:w-6 md:h-6"/>
               </div>
               <div className="min-w-0">
                  <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tighter mb-1 md:mb-2 truncate">Audit Sync</h3>
                  <p className="text-[9px] md:text-[11px] font-bold text-slate-500 uppercase tracking-[0.1em] md:tracking-[0.2em] leading-relaxed opacity-80">Full PCI-DSS compliance audit trail verified.</p>
               </div>
            </div>
         </Card>
         <Card className="lg:w-1/3 p-8 md:p-10 border-none shadow-premium bg-white group hover:shadow-google transition-all rounded-3xl md:rounded-[40px] cursor-pointer" onClick={() => handleAction('Network Stability Scan')}>
            <div className="flex items-center justify-between mb-6 md:mb-8">
               <h4 className="text-[9px] md:text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] md:tracking-[0.25em] flex items-center gap-3 md:gap-4 leading-none">
                  <FaCreditCard size={12} className="text-clinicPrimary" /> Nexus Status
               </h4>
               <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
            </div>
            <p className="text-[12px] md:text-[13px] font-bold text-slate-500 uppercase tracking-tight leading-relaxed mb-5 md:mb-6">Master gateway state: <span className="text-emerald-500 font-black">OPERATIONAL</span>.</p>
            <div className="w-full bg-slate-50 h-1.5 rounded-full overflow-hidden border border-slate-50">
               <div className="bg-clinicPrimary h-full w-[96%] shadow-[0_0_10px_rgba(46,167,184,0.4)]"></div>
            </div>
         </Card>
      </div>
    </div>
  );
};

export default Payments;
