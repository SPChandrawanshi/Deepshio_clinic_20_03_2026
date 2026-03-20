import React, { useState } from 'react';
import { FaPlus, FaSearch, FaDownload, FaFileInvoice, FaChevronRight, FaPrint, FaTrashAlt, FaWallet, FaChartLine, FaPercentage, FaReceipt, FaFileInvoiceDollar, FaRegClock } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const Billing = () => {
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const invoices = [
    { id: 'INV-2026-001', patient: 'James Wilson', date: '15 Mar 2026', amount: '£120.00', status: 'Paid', method: 'Premium Card' },
    { id: 'INV-2026-002', patient: 'Emily Brown', date: '14 Mar 2026', amount: '£85.00', status: 'Pending', method: 'N/A' },
    { id: 'INV-2026-003', patient: 'Robert Davis', date: '13 Mar 2026', amount: '£210.00', status: 'Overdue', method: 'Insurance Direct' },
    { id: 'INV-2026-004', patient: 'Sophie Taylor', date: '12 Mar 2026', amount: '£60.00', status: 'Paid', method: 'Cash Node' },
    { id: 'INV-2026-005', patient: 'Michael Smith', date: '11 Mar 2026', amount: '£150.00', status: 'Paid', method: 'Digital Sync' },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Paid': return 'bg-emerald-50 text-emerald-600 border-emerald-100 shadow-emerald-500/10';
      case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100 shadow-amber-500/10';
      case 'Overdue': return 'bg-rose-50 text-rose-600 border-rose-100 shadow-rose-500/10';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-8 animate-fade-in custom-scrollbar">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[40px]">
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Financial Ledger</h1>
          <p className="text-slate-500 font-medium mt-2 text-sm md:text-base">Professional invoices and clinic revenue streams.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-xl md:rounded-2xl min-h-[3.5rem] h-auto py-4 px-6 md:px-8 border-none shadow-premium hover:shadow-glass transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaDownload size={12}/>}>Statement</Button>
           <Button 
            variant="accent" 
            size="lg"
            className="w-full sm:w-auto lg:flex-none rounded-xl md:rounded-2xl min-h-[3.5rem] h-auto py-4 px-6 md:px-8 shadow-lg text-[11px] font-black uppercase tracking-widest whitespace-normal text-center"
            onClick={() => setIsInvoiceModalOpen(true)}
            leftIcon={<FaFileInvoiceDollar size={14} className="animate-pulse" />}
          >
            New Invoice
          </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <Modal 
        isOpen={isInvoiceModalOpen} 
        onClose={() => setIsInvoiceModalOpen(false)}
        title="Revenue Documentation"
        footer={
          <div className="flex gap-3 justify-end w-full">
            <Button variant="secondary" onClick={() => setIsInvoiceModalOpen(false)}>Discard Draft</Button>
            <Button variant="accent" onClick={() => setIsInvoiceModalOpen(false)} leftIcon={<FaReceipt />}>Finalize Invoice</Button>
          </div>
        }
      >
        <div className="space-y-8 p-2">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Account Subject</label>
            <select className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/10 focus:border-clinicPrimary transition-all cursor-pointer">
              <option>James Wilson (PID-102)</option>
              <option>Emily Brown (PID-205)</option>
              <option>Corporate Client: TechHub UK</option>
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Asset Valuation (£)</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">£</span>
                <input type="number" className="w-full pl-10 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/10 transition-all" placeholder="0.00" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Temporal Deadline</label>
              <input type="date" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/10 transition-all" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] ml-1">Service Breakdown</label>
            <textarea className="w-full p-5 bg-slate-50 border border-slate-200 rounded-3xl text-[13px] font-medium text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/10 focus:border-clinicPrimary transition-all h-28 custom-scrollbar placeholder:text-slate-300" placeholder="Describe the therapeutic services or medical supplies provided..."></textarea>
          </div>
        </div>
      </Modal>
 
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
        <Card className="bg-slate-900 border-none p-8 md:p-10 relative overflow-hidden group shadow-2xl rounded-3xl md:rounded-[40px]">
          <div className="relative z-10">
             <p className="text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[.2em] mb-3 md:mb-4 flex items-center gap-3">
                <FaWallet className="text-clinicPrimary" /> Outstanding
             </p>
             <div className="flex items-baseline gap-3 md:gap-4">
                <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tighter">£4,250.60</h3>
                <span className="text-rose-400 text-[8px] md:text-[10px] font-bold uppercase tracking-widest bg-rose-400/10 px-2 md:px-3 py-1 rounded-lg border border-rose-400/20 shadow-lg  transition-transform group-hover:scale-110">+12%</span>
             </div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-clinicPrimary/10 rounded-full blur-[50px] group-hover:bg-clinicPrimary/20 transition-all duration-1000"></div>
        </Card>
 
        <Card className="p-8 md:p-10 border-none shadow-premium bg-white group hover:shadow-glass transition-all rounded-3xl md:rounded-[40px]">
          <p className="text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[.2em] mb-3 md:mb-4 flex items-center gap-3">
             <FaChartLine className="text-emerald-500" /> Monthly MTD
          </p>
          <div className="flex items-baseline gap-3 md:gap-4">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tighter">£18,500.00</h3>
            <span className="text-emerald-600 text-[8px] md:text-[10px] font-bold uppercase tracking-widest bg-emerald-50 px-2 md:px-3 py-1 rounded-lg border border-emerald-100 transition-transform group-hover:scale-110">+8.2%</span>
          </div>
          <div className="mt-5 md:mt-6 flex gap-1 h-1 bg-slate-50 rounded-full overflow-hidden">
             <div className="bg-emerald-500 w-3/4 rounded-full"></div>
             <div className="bg-emerald-200 w-1/4 rounded-full"></div>
          </div>
        </Card>
 
        <Card className="p-8 md:p-10 border-none shadow-premium bg-white group hover:shadow-glass transition-all rounded-3xl md:rounded-[40px]">
          <p className="text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[.2em] mb-3 md:mb-4 flex items-center gap-3">
             <FaPercentage className="text-blue-500" /> Efficiency
          </p>
          <div className="flex items-baseline gap-3 md:gap-4">
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tighter">94.8%</h3>
            <span className="text-blue-600 text-[8px] md:text-[10px] font-bold uppercase tracking-widest bg-blue-50 px-2 md:px-3 py-1 rounded-lg border border-blue-100 transition-transform group-hover:scale-110">Optimum</span>
          </div>
          <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity hidden md:block">
             <FaPercentage size={40} className="text-slate-400" />
          </div>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden border-none shadow-premium bg-white rounded-3xl md:rounded-[40px]">
        <div className="p-6 md:p-8 border-b border-slate-50 flex flex-col lg:flex-row lg:items-center justify-between bg-white relative overflow-hidden group transition-all">
          <div>
             <h3 className="text-[12px] md:text-sm font-bold text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                <FaReceipt size={12} className="text-clinicPrimary" /> Financial Ledger
             </h3>
             <p className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-60">Synchronized Real-time Tracking</p>
          </div>
          <div className="flex items-center gap-3 md:gap-4 mt-6 lg:mt-0 relative z-10 w-full lg:w-auto">
            <div className="relative group/search flex-1 lg:min-w-[300px]">
              <span className="absolute inset-y-0 left-4 md:left-5 flex items-center text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors">
                <FaSearch size={12}/>
              </span>
              <input
                type="text"
                placeholder="Filter..."
                className="block w-full pl-11 md:pl-14 pr-5 md:pr-6 py-3 md:py-3.5 bg-slate-50 border-none rounded-xl md:rounded-2xl text-[12px] md:text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/10 transition-all shadow-inner-soft placeholder:text-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="secondary" size="icon" className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-white border border-slate-50 shadow-premium hover:shadow-glass shrink-0">
              <FaDownload size={12}/>
            </Button>
          </div>
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] pointer-events-none"></div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em] border-b border-slate-50">
                <th className="px-10 py-6">Transaction ID</th>
                <th className="px-10 py-6">Account Subject</th>
                <th className="px-10 py-6">Temporal Node</th>
                <th className="px-10 py-6">Audit Amount</th>
                <th className="px-10 py-6">Satus Node</th>
                <th className="px-10 py-6 text-right">Audit Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50/50 transition-all duration-300 group cursor-pointer border-l-4 border-transparent hover:border-clinicPrimary">
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white shadow-premium text-clinicPrimary flex items-center justify-center border border-slate-50 transform group-hover:scale-110 md:group-hover:rotate-3 transition-all duration-500">
                        <FaFileInvoice size={16} className="md:w-5 md:h-5" />
                      </div>
                      <div>
                         <span className="text-[13px] md:text-[14px] font-bold text-slate-900 tracking-tight group-hover:text-clinicPrimary transition-colors">{inv.id}</span>
                         <p className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 md:mt-1 opacity-60 flex items-center gap-2">
                           {inv.method}
                         </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                     <p className="text-[14px] md:text-[15px] font-bold text-slate-800 tracking-tight group-hover:text-slate-900 transition-colors">{inv.patient}</p>
                     <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 md:mt-1">Verified Client</p>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                     <div className="flex items-center gap-2 md:gap-3">
                        <FaRegClock size={10} className="text-slate-300 md:w-3 md:h-3" />
                        <span className="text-[12px] md:text-[13px] font-bold text-slate-500 uppercase tracking-widest">{inv.date}</span>
                     </div>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                     <span className="text-base md:text-[18px] font-bold text-slate-900 tracking-tighter">{inv.amount}</span>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8">
                    <span className={`px-3 md:px-4 py-1.5 rounded-lg md:rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] border transition-all duration-300 shadow-sm ${getStatusStyle(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 md:px-10 py-6 md:py-8 text-right">
                    <div className="flex items-center justify-end gap-2 md:gap-3">
                      <Button onClick={(e) => { e.stopPropagation(); window.print(); }} variant="secondary" size="icon" className="h-9 w-9 md:h-11 md:w-11 rounded-lg md:rounded-xl bg-white border border-slate-50 shadow-premium hover:shadow-glass transform hover:scale-110">
                        <FaPrint size={12}/>
                      </Button>
                      <Button onClick={(e) => { e.stopPropagation(); setIsInvoiceModalOpen(true); }} variant="secondary" size="icon" className="h-9 w-9 md:h-11 md:w-11 rounded-lg md:rounded-xl bg-white border border-slate-50 shadow-premium hover:shadow-glass transform hover:scale-110">
                         <FaChevronRight size={12}/>
                      </Button>
                      <Button onClick={(e) => { e.stopPropagation(); if(confirm('Are you sure?')) {} }} variant="secondary" size="icon" className="h-9 w-9 md:h-11 md:w-11 rounded-lg md:rounded-xl bg-white border border-rose-50 text-rose-300 hover:text-rose-500 hover:bg-rose-50 hover:border-rose-200 transition-all transform hover:scale-110">
                        <FaTrashAlt size={12}/>
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-6 md:p-10 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6 bg-white group transition-all">
          <p className="text-[9px] md:text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.3em] opacity-60 text-center md:text-left">Archive: 840 Ledger Nodes Validated</p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full md:w-auto">
            <Button variant="secondary" className="text-[9px] md:text-[10px] font-bold h-10 md:h-11 px-6 md:px-8 rounded-xl border-none shadow-premium hover:shadow-soft w-full md:w-auto">Previous</Button>
            <Button variant="accent" className="text-[9px] md:text-[10px] font-bold h-10 md:h-11 px-6 md:px-8 rounded-xl shadow-lg w-full md:w-auto">Next Audit</Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Billing;
