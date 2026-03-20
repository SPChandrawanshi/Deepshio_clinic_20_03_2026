import React, { useState, useRef } from 'react';
import { FaFileMedical, FaUser, FaSave, FaMagic, FaPrint, FaShareAlt, FaPlus, FaTimes, FaBold, FaItalic, FaListUl, FaBrain, FaChevronRight, FaStethoscope, FaHistory, FaCheckCircle, FaShieldAlt, FaTerminal } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const NewNote = () => {
  const [activeTemplate, setActiveTemplate] = useState(1);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [isAiProcessing, setIsAiProcessing] = useState(false);

  const templates = [
    { id: 1, name: 'Initial SOAP Node', desc: 'Subjective, Objective, Assessment, Plan' },
    { id: 2, name: 'Evolution Follow-up', desc: 'Active treatment session summary' },
    { id: 3, name: 'Discharge Audit', desc: 'Final biometric assessment & outcome' },
    { id: 4, name: 'Institutional Referral', desc: 'Certified report for GP/Specialist' },
  ];

  const handleFinalize = () => {
    setIsFinalizing(true);
    setTimeout(() => {
      setIsFinalizing(false);
      alert('Node Finalized: Clinical observation has been sharded, encrypted, and integrated into the blockchain patient ledger.');
    }, 2000);
  };

  const runAiAssist = () => {
    setIsAiProcessing(true);
    setTimeout(() => {
      setIsAiProcessing(false);
      alert('A.I. Analysis Complete: Clinical terminology optimized. Suggested ICD-10 codes: M54.5, S13.4.');
    }, 1500);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-8 animate-fade-in custom-scrollbar font-sans">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-8 pb-6 md:pb-10 border-b border-slate-50">
        <div className="text-center lg:text-left">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Observation Registry</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80">Capture high-fidelity clinical findings.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full lg:w-auto">
          <Button variant="secondary" size="lg" className="rounded-xl md:rounded-[20px] h-12 md:h-14 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" leftIcon={<FaShareAlt size={12}/>}>Share</Button>
          <Button variant="accent" size="lg" className="rounded-xl md:rounded-[20px] h-12 md:h-14 px-8 md:px-10 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest" onClick={handleFinalize} disabled={isFinalizing} leftIcon={isFinalizing ? null : <FaSave size={12}/>}>
            {isFinalizing ? 'Encrypting...' : 'Finalize Note'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 space-y-8">
          <Card className="p-6 md:p-8 border-none shadow-premium bg-white rounded-2xl md:rounded-[32px] group relative overflow-hidden">
            <h3 className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.25em] mb-6 md:mb-8 text-clinicPrimary flex items-center gap-3">
               <div className="w-1 md:w-1.5 h-4 md:h-5 bg-clinicPrimary rounded-full"></div> Context
            </h3>
            <div className="p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-[24px] border border-slate-100 shadow-inner-soft mb-6 md:mb-8 group-hover:bg-white group-hover:shadow-google transition-all duration-500">
              <div className="flex items-center gap-3 md:gap-4">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg md:rounded-[18px] bg-slate-900 text-clinicPrimary flex items-center justify-center font-black text-lg md:text-xl shadow-lg relative overflow-hidden">
                   AJ
                   <div className="absolute top-0 right-0 w-3 h-3 md:w-4 md:h-4 bg-emerald-500 border-2 border-white rounded-full translate-x-1 -translate-y-1"></div>
                </div>
                <div>
                  <p className="text-[14px] md:text-[15px] font-black text-slate-900 leading-none uppercase tracking-tight">Alice Johnson</p>
                  <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1.5 md:mt-2">#DP-2026-084</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-300">
                <span>Blueprint Nodes</span>
                <FaBrain className="text-clinicPrimary/40" />
              </div>
              <div className="space-y-2 md:space-y-3">
                {templates.map(t => (
                  <button 
                    key={t.id}
                    onClick={() => setActiveTemplate(t.id)}
                    className={`w-full text-left p-4 md:p-5 rounded-xl md:rounded-[22px] border transition-all duration-500 group/item ${activeTemplate === t.id ? 'border-clinicPrimary bg-clinicPrimary/5 text-clinicPrimary shadow-soft ring-4 ring-clinicPrimary/5' : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                  >
                    <p className={`text-[12px] md:text-[13px] font-black leading-none mb-1.5 md:mb-2 uppercase tracking-tight ${activeTemplate === t.id ? 'text-clinicPrimary' : 'text-slate-700'}`}>{t.name}</p>
                    <p className="text-[8px] md:text-[9px] font-bold opacity-60 leading-tight uppercase tracking-widest truncate">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-clinicPrimary/5 rounded-full blur-[40px] pointer-events-none"></div>
          </Card>

          <Card className="p-8 bg-slate-900 border-none shadow-premium rounded-[32px] group overflow-hidden relative">
             <FaShieldAlt className="absolute -right-10 -bottom-10 text-white/5 text-[150px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
             <h4 className="text-[10px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-6 flex items-center gap-3 relative z-10"><FaShieldAlt size={12}/> Security Protocol</h4>
             <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed mb-6 relative z-10">This record node is protected by E2E Encryption and audited via the Clinical Ledger.</p>
             <div className="flex items-center gap-3 relative z-10 text-emerald-500">
                <FaCheckCircle size={12} className="animate-pulse" />
                <span className="text-[9px] font-black uppercase tracking-widest">Shard: Verified</span>
             </div>
          </Card>
        </div>

        <div className="lg:col-span-9 space-y-10">
          <Card className="p-0 overflow-hidden min-h-[500px] md:min-h-[750px] flex flex-col bg-white border-none shadow-premium rounded-3xl md:rounded-[48px] group/editor relative">
            {/* Toolbar */}
            <div className="border-b border-slate-50 p-4 md:p-6 flex flex-wrap items-center justify-between gap-4 md:gap-6 bg-slate-50/30">
              <div className="flex items-center gap-2 md:gap-3 bg-white/50 p-1.5 md:p-2 rounded-xl md:rounded-2xl shadow-inner-soft border border-slate-100 overflow-x-auto no-scrollbar">
                <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-white rounded-lg md:rounded-xl transition-all text-slate-400 hover:text-clinicPrimary hover:shadow-soft active:scale-90"><FaBold size={12} className="md:w-3.5 md:h-3.5"/></button>
                <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-white rounded-lg md:rounded-xl transition-all text-slate-400 hover:text-clinicPrimary hover:shadow-soft active:scale-90"><FaItalic size={12} className="md:w-3.5 md:h-3.5"/></button>
                <button className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-white rounded-lg md:rounded-xl transition-all text-slate-400 hover:text-clinicPrimary hover:shadow-soft active:scale-90"><FaListUl size={12} className="md:w-3.5 md:h-3.5"/></button>
                <div className="w-px h-5 md:h-6 bg-slate-200 mx-1 md:mx-2"></div>
                <button className="px-3 md:px-5 py-1.5 md:py-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-clinicPrimary hover:bg-white rounded-lg md:rounded-xl transition-all hover:shadow-soft shadow-inner-soft whitespace-nowrap">Heading</button>
                <button className="px-3 md:px-5 py-1.5 md:py-2 text-[8px] md:text-[10px] font-black uppercase tracking-widest text-slate-300 hover:bg-white rounded-lg md:rounded-xl transition-all hover:shadow-soft whitespace-nowrap">Body</button>
              </div>
              <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 md:gap-3 px-4 md:px-6 py-2.5 md:py-3 bg-slate-900 border border-white/5 rounded-xl md:rounded-2xl text-white text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] shadow-google hover:scale-105 transition-all group/ai" onClick={runAiAssist} disabled={isAiProcessing}>
                   <FaMagic size={12} className={`text-clinicPrimary md:w-3.5 md:h-3.5 ${isAiProcessing ? 'animate-spin' : 'group-hover/ai:rotate-45'}`}/> 
                   {isAiProcessing ? 'Ingestion...' : 'Neural Optimize'}
                </button>
                <button className="w-10 h-10 md:w-12 md:h-12 bg-white border border-slate-100 rounded-xl md:rounded-2xl flex items-center justify-center text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all active:scale-90 shadow-soft"><FaPrint size={14} className="md:w-4.5 md:h-4.5"/></button>
              </div>
            </div>

            {/* Note Editor Area */}
            <div className="flex-1 p-6 md:p-12 space-y-8 md:space-y-12 overflow-y-auto custom-scrollbar relative">
              <div className="relative group/section">
                <h4 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] md:tracking-[0.4em] mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                   <FaStethoscope size={12} className="opacity-40 group-hover/section:opacity-100 group-hover/section:scale-110 transition-all md:w-3.5 md:h-3.5" /> 
                   Subjective [S]
                </h4>
                <div className="relative">
                   <textarea 
                     className="w-full min-h-[120px] md:min-h-[140px] bg-transparent text-[15px] md:text-[16px] font-bold text-slate-800 leading-relaxed outline-none resize-none placeholder:text-slate-200 placeholder:italic transition-all border-l-2 border-transparent focus:border-clinicPrimary/30 pl-4 md:pl-6"
                     placeholder="Record complaints..."
                   ></textarea>
                </div>
              </div>
              
              <div className="pt-8 md:pt-12 border-t border-slate-50 relative group/section">
                <h4 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] md:tracking-[0.4em] mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                   <FaStethoscope size={12} className="opacity-40 group-hover/section:opacity-100 group-hover/section:scale-110 transition-all md:w-3.5 md:h-3.5" /> 
                   Objective [O]
                </h4>
                <div className="relative">
                   <textarea 
                     className="w-full min-h-[120px] md:min-h-[140px] bg-transparent text-[15px] md:text-[16px] font-bold text-slate-800 leading-relaxed outline-none resize-none placeholder:text-slate-200 placeholder:italic transition-all border-l-2 border-transparent focus:border-clinicPrimary/30 pl-4 md:pl-6"
                     placeholder="Metrics, metrics..."
                   ></textarea>
                </div>
              </div>

              <div className="pt-8 md:pt-12 border-t border-slate-50 relative group/section">
                <h4 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] md:tracking-[0.4em] mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                   <FaBrain size={12} className="opacity-40 group-hover/section:opacity-100 group-hover/section:scale-110 transition-all md:w-3.5 md:h-3.5" /> 
                   Analysis [A]
                </h4>
                <div className="relative">
                   <textarea 
                     className="w-full min-h-[120px] md:min-h-[140px] bg-transparent text-[15px] md:text-[16px] font-bold text-slate-800 leading-relaxed outline-none resize-none placeholder:text-slate-200 placeholder:italic transition-all border-l-2 border-transparent focus:border-clinicPrimary/30 pl-4 md:pl-6"
                     placeholder="Reasoning..."
                   ></textarea>
                </div>
              </div>
 
              <div className="pt-8 md:pt-12 border-t border-slate-50 relative group/section">
                <h4 className="text-[10px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] md:tracking-[0.4em] mb-4 md:mb-6 flex items-center gap-3 md:gap-4">
                   <FaHistory size={12} className="opacity-40 group-hover/section:opacity-100 group-hover/section:scale-110 transition-all md:w-3.5 md:h-3.5" /> 
                   Plan [P]
                </h4>
                <div className="relative">
                   <textarea 
                     className="w-full min-h-[120px] md:min-h-[140px] bg-transparent text-[15px] md:text-[16px] font-bold text-slate-800 leading-relaxed outline-none resize-none placeholder:text-slate-200 placeholder:italic transition-all border-l-2 border-transparent focus:border-clinicPrimary/30 pl-4 md:pl-6"
                     placeholder="Temporal blocks..."
                   ></textarea>
                </div>
              </div>
              
              <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-slate-50/10 to-transparent pointer-events-none transition-opacity opacity-0 group-hover/editor:opacity-100"></div>
            </div>

            <div className="absolute right-10 top-24 pointer-events-none opacity-5 animate-pulse">
               <FaStethoscope className="text-[300px] text-slate-900"/>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NewNote;
