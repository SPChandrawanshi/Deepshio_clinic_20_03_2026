import React, { useState } from 'react';
import { FaMagic, FaCopy, FaEdit, FaTrash, FaPlus, FaSearch, FaFileMedical, FaStethoscope, FaClipboardCheck, FaFileAlt, FaMicroscope, FaBrain, FaChevronRight, FaRegFileAlt } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const NoteTemplates = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const templates = [
    { id: 1, name: 'Standard SOAP Protocol', category: 'Physiotherapy', description: 'Subjective, Objective, Assessment, Plan (SOAP) logic partition.', usage: '1.2k Uses' },
    { id: 2, name: 'Initial Intake Audit', category: 'Clinical', description: 'Comprehensive first-visit biometric and history record.', usage: '840 Uses' },
    { id: 3, name: 'Post-Op Rehab Node', category: 'Recovery', description: 'Specialized for post-surgical progress and kinematic monitoring.', usage: '420 Uses' },
    { id: 4, name: 'Bio-Static Wellness', category: 'Prevention', description: 'General preventative health and structural maintenance record.', usage: '310 Uses' },
    { id: 5, name: 'Musculature Analytics', category: 'Manual Therapy', description: 'Focus on myofascial findings and targeted treatment logic.', usage: '215 Uses' },
    { id: 6, name: 'Institutional Discharge', category: 'Final', description: 'Conclusive clinical report sharded for GP and Patient subjects.', usage: '180 Uses' },
  ];

  const handleAction = (action, item) => {
    alert(`Protocol Registry: Initiating "${action}" for Template Node ${item ? item.id : 'Cluster'}. Authentication verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Protocol Blueprints</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Standardize your clinical documentation nodes for optimal diagnostic consistency.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaBrain />}>AI Insights</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => setIsModalOpen(true)} leftIcon={<FaPlus />}>Register Template</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="card-clinic p-0 overflow-hidden border-none shadow-premium bg-white rounded-[40px]">
         <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-50/20">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-4">
               <FaRegFileAlt className="text-clinicPrimary" /> Blueprint Library
            </h3>
            <div className="relative group/search min-w-[350px] w-full md:w-auto">
               <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={14}/>
               <input 
                 type="text" 
                 placeholder="Search benchmarks by name or class..." 
                 className="block w-full pl-16 pr-6 py-5 bg-white border border-slate-100 rounded-[28px] text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-300"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-y divide-slate-50">
            {templates.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase())).map(template => (
               <div key={template.id} className="p-10 hover:bg-slate-50 transition-all duration-500 group border-slate-100 cursor-pointer" onClick={() => handleAction('Preview Protocol', template)}>
                  <div className="flex justify-between items-start mb-8">
                     <span className="px-4 py-1.5 bg-white border border-slate-100 rounded-xl text-[9px] font-black text-slate-400 uppercase tracking-widest shadow-soft group-hover:text-clinicPrimary group-hover:border-clinicPrimary/20 transition-all">{template.category}</span>
                     <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                        <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Edit Blueprint', template); }}><FaEdit size={14}/></button>
                        <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-indigo-500 hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Clone Blueprint', template); }}><FaCopy size={14}/></button>
                     </div>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tighter mb-3 uppercase group-hover:text-clinicPrimary transition-colors">{template.name}</h3>
                  <p className="text-[12px] font-bold text-slate-400 leading-relaxed uppercase tracking-tight mb-8 opacity-80 line-clamp-2">{template.description}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                     <div className="flex items-center gap-3">
                        <FaClipboardCheck className="text-emerald-500 opacity-40" size={14} />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{template.usage}</span>
                     </div>
                     <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-clinicPrimary transition-colors flex items-center gap-2">
                        Execute <FaChevronRight size={10} className="group-hover:translate-x-1 transition-transform"/>
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>

      <Card className="p-10 bg-slate-900 border-none shadow-premium relative overflow-hidden group rounded-[40px]">
         <FaBrain className="absolute -right-16 -bottom-16 text-white/5 text-[260px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
         <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className="w-24 h-24 rounded-[32px] bg-clinicPrimary flex items-center justify-center text-white shadow-google group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 relative overflow-hidden">
               <FaMagic size={36} className="relative z-10"/>
               <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </div>
            <div className="flex-1 text-center md:text-left">
               <h3 className="text-xl font-black text-white uppercase tracking-tighter mb-3">Neural Blueprint Suggester</h3>
               <p className="text-[13px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed max-w-xl opacity-80">Our diagnostic engine analyzes clinical consultation patterns and deploys the optimal blueprint for each specific treatment node.</p>
            </div>
            <Button variant="accent" className="px-10 h-16 rounded-[24px] font-black uppercase tracking-[0.2em] shadow-google hover:scale-105 transition-all text-[11px] min-w-[200px]">Unlock Smart Logic</Button>
         </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Initialize New Blueprint Node"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Abort Registration</Button>
            <Button variant="accent" onClick={() => { setIsModalOpen(false); handleAction('Blueprint Deployment'); }} leftIcon={<FaPlus />}>Register Blueprint</Button>
          </div>
        }
      >
        <div className="space-y-8 p-6 text-left font-sans">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Blueprint Title</label>
                 <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all placeholder:text-slate-200" placeholder="e.g. Cranial Nerve Audit" />
              </div>
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Classification Cluster</label>
                 <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all cursor-pointer">
                    <option>Physiotherapy Node</option>
                    <option>Neuro-Analytics</option>
                    <option>Orthopedic Partition</option>
                    <option>Institutional Audit</option>
                 </select>
              </div>
           </div>
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Functional Description</label>
              <textarea className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[28px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all h-32 placeholder:text-slate-200" placeholder="Describe the clinical logic sharded within this blueprint..."></textarea>
           </div>
           <div className="p-8 bg-blue-50 rounded-[32px] border border-blue-100 flex items-center gap-6">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-clinicPrimary shadow-soft"><FaMicroscope size={18} /></div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-relaxed">System Note: All blueprints are version-controlled and cryptographically signed during deployment.</p>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default NoteTemplates;
