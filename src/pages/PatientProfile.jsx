import React, { useState } from 'react';
import { 
  FaUser, FaNotesMedical, FaCalendarAlt, FaFileInvoiceDollar, FaWpforms, 
  FaFolderOpen, FaArrowLeft, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt,
  FaPlus, FaEdit, FaPrint, FaTrash, FaCheckCircle, FaBriefcaseMedical, FaClock, FaHistory, FaDownload, FaEllipsisV, FaSync, FaShieldAlt, FaUserMd, FaChevronRight, FaBrain, FaLock
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const PatientProfile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const patientData = {
    id: 'DP-001-NW',
    name: 'James Wilson',
    age: 34,
    gender: 'Male',
    contact: '+44 7700 900077',
    email: 'james.w@medical-node.com',
    address: '123 Baker Street, London, NW1 6XE',
    nextAppt: '18 Mar 2026',
    status: 'Active Node',
    balance: '£120.00',
    bloodGroup: 'A+',
    allergies: 'Penicillin (Critical)'
  };

  const tabs = [
    { name: 'Overview', icon: <FaUser /> },
    { name: 'Clinical Records', icon: <FaNotesMedical /> },
    { name: 'Temporal Logic', icon: <FaCalendarAlt /> },
    { name: 'Ledger Audit', icon: <FaFileInvoiceDollar /> },
    { name: 'Form Nodes', icon: <FaWpforms /> },
    { name: 'Sharded Docs', icon: <FaFolderOpen /> }
  ];

  const handleAction = (action) => {
    alert(`Bio-Logic Node: Initiating "${action}" protocol for subject ${patientData.name}. Authentication verified.`);
  };

  const syncProfile = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('Node Synchronization Complete: Patient bio-identity updated across all clinical partition clusters.');
    }, 1500);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="space-y-10 animate-fade-in font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
              <Card className="p-6 md:p-10 border-none shadow-premium bg-white group hover:shadow-google transition-all relative overflow-hidden rounded-[32px] md:rounded-[48px]">
                <h4 className="text-[10px] md:text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 md:mb-10 flex items-center gap-4">
                  <div className="w-1 md:w-1.5 h-4 md:h-6 bg-clinicPrimary rounded-full shadow-[0_0_10px_rgba(46,167,184,0.5)]"></div>
                  Bio-Metric Identity
                </h4>
                <div className="space-y-4 md:space-y-6 relative z-10">
                  {[
                    { label: 'Cluster ID', value: patientData.id },
                    { label: 'Biological Age', value: `${patientData.age} Units` },
                    { label: 'Gender Partition', value: patientData.gender },
                    { label: 'Blood Index', value: patientData.bloodGroup, highlight: true }
                  ].map((item, i) => (
                    <div key={i} className="flex justify-between items-center p-4 md:p-5 bg-slate-50 border border-slate-100/50 rounded-2xl md:rounded-[24px] shadow-inner-soft hover:bg-white hover:shadow-premium transition-all">
                      <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">{item.label}</span>
                      <span className={`text-[12px] md:text-[13px] font-black tracking-tight uppercase ${item.highlight ? 'text-rose-500' : 'text-slate-900'}`}>{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[60px]"></div>
              </Card>

              <Card className="p-6 md:p-10 border-none shadow-premium bg-white group hover:shadow-google transition-all rounded-[32px] md:rounded-[48px] relative overflow-hidden">
                <h4 className="text-[10px] md:text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 md:mb-10 flex items-center gap-4">
                   <div className="w-1 md:w-1.5 h-4 md:h-6 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                   Connectivity Shards
                </h4>
                <div className="space-y-4 md:space-y-6 relative z-10">
                  <div className="flex items-center gap-4 md:gap-6 p-6 md:p-8 bg-emerald-50/30 rounded-2xl md:rounded-[32px] border border-emerald-100/50 transition-all hover:bg-emerald-50 cursor-pointer active:scale-95 shadow-soft group/conn" onClick={() => handleAction('Communication Pipe (SMS)')}>
                    <div className="w-10 h-10 md:w-14 md:h-14 bg-white shadow-premium text-emerald-500 rounded-xl md:rounded-[22px] flex items-center justify-center text-lg md:text-xl group-hover/conn:rotate-6 transition-transform"><FaPhoneAlt size={14} className="md:w-5 md:h-5"/></div>
                    <div>
                      <p className="text-[9px] md:text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1 md:mb-2 leading-none">Voice/SMS Node</p>
                      <p className="text-[13px] md:text-[15px] font-black text-slate-800 tracking-tight">{patientData.contact}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 md:gap-6 p-6 md:p-8 bg-blue-50/30 rounded-2xl md:rounded-[32px] border border-blue-100/50 transition-all hover:bg-blue-50 cursor-pointer active:scale-95 shadow-soft group/conn" onClick={() => handleAction('Communication Pipe (Email)')}>
                    <div className="w-10 h-10 md:w-14 md:h-14 bg-white shadow-premium text-blue-500 rounded-xl md:rounded-[22px] flex items-center justify-center text-lg md:text-xl group-hover/conn:rotate-6 transition-transform"><FaEnvelope size={14} className="md:w-5 md:h-5"/></div>
                    <div>
                      <p className="text-[9px] md:text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1 md:mb-2 leading-none">Electronic Ledger</p>
                      <p className="text-[13px] md:text-[15px] font-black text-slate-800 tracking-tight truncate max-w-[120px] md:max-w-[150px]">{patientData.email}</p>
                    </div>
                  </div>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-bl-full group-hover:bg-emerald-500/10 transition-all duration-1000"></div>
              </Card>

              <Card className="p-6 md:p-10 border-none shadow-premium bg-slate-900 text-white overflow-hidden relative group rounded-[32px] md:rounded-[48px] sm:col-span-2 lg:col-span-1">
                <div className="relative z-10 h-full flex flex-col">
                  <h4 className="text-[10px] md:text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 md:mb-10">Financial Audit</h4>
                  <div className="bg-white/5 backdrop-blur-xl rounded-[32px] md:rounded-[40px] p-6 md:p-10 border border-white/10 shadow-glass mb-6 md:mb-10 group-hover:bg-white/10 transition-all duration-700 relative overflow-hidden">
                    <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-2 md:mb-4 leading-none opacity-60">Verified Balance</p>
                    <h5 className="text-3xl md:text-5xl font-black tracking-tighter text-white">{patientData.balance}</h5>
                    <FaFileInvoiceDollar size={40} className="absolute -right-4 -bottom-4 text-white/5 md:text-8xl rotate-12" />
                  </div>
                  <Button 
                    variant="accent" 
                    onClick={() => setIsPaymentModalOpen(true)}
                    className="w-full shadow-google h-12 md:h-16 rounded-xl md:rounded-[28px] text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] active:scale-95 transition-all mt-auto"
                  >
                    Transactional Node
                  </Button>
                </div>
                <div className="absolute -top-20 -right-20 w-60 h-60 bg-clinicPrimary/10 rounded-full blur-[60px] group-hover:bg-clinicPrimary/20 transition-all duration-1000"></div>
              </Card>
            </div>
            
            <Card className="p-6 md:p-12 border-none shadow-premium bg-white rounded-[32px] md:rounded-[56px] relative overflow-hidden group">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 md:mb-12 relative z-10 gap-4">
                  <h4 className="text-[10px] md:text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-4">
                     <div className="w-1.5 md:w-2 h-6 md:h-8 bg-amber-400 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.5)]"></div>
                     Progress Chronology
                  </h4>
                  <button className="w-fit text-[9px] md:text-[11px] font-black text-clinicPrimary uppercase tracking-[0.3em] hover:scale-105 transition-transform bg-blue-50 px-4 md:px-6 py-2 rounded-xl border border-blue-100 shadow-soft" onClick={() => handleAction('Full Audit')}>Audit Shards</button>
               </div>
               <div className="space-y-4 md:space-y-8 relative z-10">
                  {[
                    { label: 'Follow-up Treatment', date: 'Yesterday 14:00', icon: <FaNotesMedical />, status: 'Verified', color: 'emerald' },
                    { label: 'Ledger Settlement', date: 'Mar 10, 2026', icon: <FaFileInvoiceDollar />, status: 'Auth', color: 'blue' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-center justify-between p-6 md:p-8 bg-slate-50 shadow-inner-soft rounded-[28px] md:rounded-[36px] border border-slate-100 hover:bg-white hover:shadow-google hover:-translate-y-2 transition-all group/item cursor-pointer" onClick={() => handleAction(`Verification: ${item.label}`)}>
                       <div className="flex items-center gap-4 md:gap-8 w-full sm:w-auto">
                          <div className={`w-12 h-12 md:w-16 md:h-16 bg-white rounded-[20px] md:rounded-[24px] shadow-premium flex items-center justify-center text-${item.color}-500 group-hover/item:scale-110 group-hover/item:rotate-6 group-hover/item:bg-clinicPrimary group-hover/item:text-white transition-all duration-500 border border-slate-100 shrink-0`}>
                             {React.cloneElement(item.icon, { size: 16, className: "md:w-6 md:h-6" })}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm md:text-[16px] font-black text-slate-900 tracking-tight leading-none group-hover/item:text-clinicPrimary transition-colors uppercase truncate">{item.label}</p>
                            <div className="flex items-center gap-3 md:gap-4 mt-2 md:mt-3">
                               <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                  <FaClock size={8} className="opacity-40 md:w-2.5 md:h-2.5" /> {item.date}
                                </p>
                               <span className="hidden sm:inline w-1 h-1 bg-slate-200 rounded-full"></span>
                               <p className="hidden sm:inline text-[9px] md:text-[10px] font-black text-clinicPrimary uppercase tracking-[0.2em]">Partition</p>
                            </div>
                          </div>
                       </div>
                       <div className="flex items-center gap-4 md:gap-8 mt-6 sm:mt-0 w-full sm:w-auto justify-end">
                          <span className={`px-4 md:px-6 py-1.5 md:py-2 bg-white border border-slate-100 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] shadow-soft ${item.status === 'Verified' || item.status === 'Auth' ? 'text-emerald-500' : 'text-slate-400'}`}>{item.status}</span>
                          <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl border border-slate-100 flex items-center justify-center text-slate-300 group-hover/item:text-clinicPrimary group-hover/item:translate-x-3 transition-all">
                             <FaChevronRight size={12} className="md:w-3.5 md:h-3.5" />
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-400/5 rounded-full blur-[60px] group-hover:bg-amber-400/10 transition-all duration-1000"></div>
            </Card>
          </div>
        );
      default:
        return (
          <div className="p-40 border-none shadow-premium bg-white rounded-[56px] flex flex-col items-center justify-center text-center animate-fade-in relative overflow-hidden group">
            <div className="w-32 h-32 bg-slate-50 rounded-[40px] flex items-center justify-center mb-10 shadow-inner-soft border border-slate-100 group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 relative z-10">
              <span className="text-6xl text-clinicPrimary opacity-80 group-hover:opacity-100 transition-opacity">{tabs.find(t => t.name === activeTab).icon}</span>
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-6 relative z-10 tracking-tighter uppercase tracking-[0.2em]">{activeTab} Ledger</h3>
            <p className="text-slate-400 max-w-sm font-bold px-8 relative z-10 uppercase text-[12px] tracking-[0.3em] leading-relaxed opacity-60">System scan complete. No secondary nodes detected for James Wilson in this partition.</p>
            <Button variant="accent" className="mt-14 px-16 h-16 shadow-google relative z-10 rounded-[28px] uppercase tracking-[0.4em] font-black text-[11px]" leftIcon={<FaPlus />} onClick={() => handleAction(`Registering New ${activeTab} Entry`)}>
              Initialize Node
            </Button>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-clinicPrimary/10 rounded-full blur-[120px] transition-all duration-1000 group-hover:bg-clinicPrimary/20"></div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8 md:space-y-12 p-4 md:p-12 animate-fade-in custom-scrollbar overflow-x-hidden font-sans">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 md:gap-12 pb-10 md:pb-14 border-b border-slate-50 relative">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10 text-center md:text-left">
          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
            <button 
              onClick={() => navigate('/patients')}
              className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-[24px] bg-white border border-slate-100 shadow-premium flex items-center justify-center text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all active:scale-90 shrink-0"
            >
              <FaArrowLeft size={16} className="md:w-[18px] md:h-[18px]"/>
            </button>
            <div className="md:hidden flex gap-3">
               <button className="h-12 w-12 rounded-xl bg-white border border-slate-100 text-slate-300 flex items-center justify-center shadow-premium" onClick={syncProfile}><FaSync size={16}/></button>
               <button className="h-12 w-12 rounded-xl bg-white border border-slate-100 text-slate-300 flex items-center justify-center shadow-premium" onClick={() => handleAction('Export')}><FaDownload size={16}/></button>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 md:gap-10 w-full">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-[32px] md:rounded-[44px] bg-slate-900 text-clinicPrimary flex items-center shrink-0 justify-center font-black text-3xl md:text-5xl shadow-2xl relative overflow-hidden group/avatar cursor-pointer" onClick={() => handleAction('Change Visualize')}>
               <span className="relative z-10 group-hover:scale-110 transition-transform">JW</span>
               <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity"></div>
               <FaBrain size={60} className="absolute -right-4 -bottom-4 text-white/5 md:text-7xl rotate-12 opacity-0 group-hover/avatar:opacity-100 transition-all duration-700" />
            </div>
            <div className="w-full flex flex-col justify-center">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 w-full">
                <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none uppercase">{patientData.name}</h1>
                <div className="flex gap-2">
                   <span className="px-4 md:px-6 py-1.5 md:py-2 bg-emerald-50 text-emerald-600 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] border border-emerald-100 flex items-center justify-center gap-3 shrink-0 shadow-soft">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow"></span>
                      {patientData.status.split(' ')[0]}
                   </span>
                   <span className="px-4 md:px-6 py-1.5 md:py-2 bg-amber-50 text-amber-600 rounded-xl md:rounded-2xl text-[8px] md:text-[10px] font-black uppercase tracking-[0.4em] border border-amber-100 shadow-soft">Q1 ACTIVE</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-6 mt-6 md:mt-8">
                <p className="text-[10px] md:text-[12px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                   <FaCalendarAlt size={10} className="text-clinicPrimary opacity-60 md:w-3 md:h-3" /> <span className="hidden sm:inline">Registry:</span> 12 JAN 24
                </p>
                <span className="hidden sm:block text-[11px] font-bold text-slate-200">|</span>
                <p className="text-[10px] md:text-[12px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                   <FaMapMarkerAlt size={10} className="text-clinicPrimary opacity-60 md:w-3 md:h-3" /> London Hub
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden md:flex flex-wrap items-center justify-start gap-5 w-full xl:w-auto">
          <button className="h-16 w-16 rounded-[24px] bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90 shadow-premium group/btn relative" onClick={syncProfile}>
             <FaSync size={20} className={isSyncing ? 'animate-spin text-clinicPrimary' : 'group-hover:rotate-180 transition-transform duration-700'}/>
             <div className="absolute -top-2 -right-2 w-4 h-4 bg-clinicPrimary rounded-full border-2 border-white animate-pulse"></div>
          </button>
          <button className="h-16 w-16 rounded-[24px] bg-white border border-slate-100 text-slate-300 hover:text-emerald-500 hover:border-emerald-100 hover:bg-emerald-50 transition-all flex items-center justify-center active:scale-90 shadow-premium group/btn" onClick={() => handleAction('Export')}><FaDownload size={20} className="group-hover:translate-y-1 transition-transform" /></button>
          <button className="h-16 w-16 rounded-[24px] bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:border-blue-100 hover:bg-blue-50 transition-all flex items-center justify-center active:scale-90 shadow-premium group/btn" onClick={() => handleAction('Edit')}><FaEdit size={20} className="group-hover:scale-110 transition-transform" /></button>
          <Button 
            variant="accent" 
            className="px-12 h-16 shadow-google xl:ml-6 text-[11px] font-black uppercase tracking-[0.3em] rounded-[28px] active:scale-95 transition-all" 
            leftIcon={<FaPlus size={14} className="md:w-3.5 md:h-3.5" />}
            onClick={() => handleAction('Booking')}
          >
            Reservation Node
          </Button>
        </div>
        <div className="md:hidden w-full">
           <Button variant="accent" className="w-full h-12 text-[10px] font-black uppercase tracking-[0.3em] rounded-xl shadow-google" leftIcon={<FaPlus size={12}/>} onClick={() => handleAction('Booking')}>New Reservation</Button>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3 border-b border-slate-50 overflow-x-auto no-scrollbar pt-6 md:pt-10 px-4 md:px-6 bg-slate-50/10 rounded-t-[32px] md:rounded-t-[48px]">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`flex items-center gap-3 md:gap-5 px-6 md:px-10 py-6 md:py-8 text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] border-b-[6px] md:border-b-8 transition-all duration-700 whitespace-nowrap group relative ${
              activeTab === tab.name 
                ? 'border-clinicPrimary text-clinicPrimary' 
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            <span className={`text-xl md:text-2xl transition-all duration-500 ${activeTab === tab.name ? 'scale-110 md:scale-150 text-clinicPrimary' : 'opacity-40'}`}>{tab.icon}</span>
            <span className={activeTab === tab.name ? 'opacity-100' : 'opacity-60'}>{tab.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      <div className="mt-14">
        {renderTabContent()}
      </div>

      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Institutional Transaction Authorization"
        footer={
           <div className="flex gap-6 justify-end w-full px-4">
             <Button variant="secondary" className="h-14 px-10 rounded-2xl" onClick={() => setIsPaymentModalOpen(false)}>Abort Sequence</Button>
             <Button variant="accent" className="h-14 px-12 rounded-2xl shadow-google" onClick={() => { setIsPaymentModalOpen(false); alert('System: Transaction node authorized. Encrypted transfer successful.'); }}>Confirm Authorization</Button>
           </div>
        }
      >
        <div className="p-10 space-y-10 font-sans text-left">
           <div className="flex justify-between items-center p-10 bg-slate-900 rounded-[44px] border border-white/10 shadow-glass relative overflow-hidden group">
              <div className="relative z-10">
                 <p className="text-[11px] font-black text-slate-500 uppercase tracking-[0.5em] mb-4 leading-none">Total Security Authorization</p>
                 <h2 className="text-5xl font-black text-white tracking-tighter">{patientData.balance}</h2>
              </div>
              <div className="w-16 h-16 bg-white/10 rounded-[28px] flex items-center justify-center border border-white/10 text-clinicPrimary shadow-soft group-hover:scale-110 transition-transform">
                 <FaShieldAlt size={28} />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-clinicPrimary/10 rounded-full blur-[40px]"></div>
           </div>
           <div className="space-y-6">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-2">Verified Payment Channels</label>
              <div className="grid grid-cols-2 gap-6">
                 {[
                   { name: 'Stored Biological Identity', active: true },
                   { name: 'Instant Ledger Sync', active: false },
                   { name: 'Institutional Subsidy', active: false },
                   { name: 'Hardware Node', active: false }
                 ].map(method => (
                    <button key={method.name} className="p-8 bg-slate-50 border-2 border-slate-100 rounded-[32px] text-[13px] font-black text-slate-700 hover:border-clinicPrimary hover:bg-white hover:shadow-google transition-all text-left group/method flex items-center justify-between border-l-8 hover:border-l-clinicPrimary">
                       <span className="uppercase tracking-tight max-w-[120px]">{method.name}</span>
                       <FaChevronRight className="text-slate-200 group-hover/method:text-clinicPrimary transition-all" size={12} />
                    </button>
                 ))}
              </div>
           </div>
           <div className="p-8 bg-blue-50 rounded-[28px] border border-blue-100 flex items-center gap-6">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-clinicPrimary shadow-soft"><FaLock size={14}/></div>
              <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] leading-relaxed italic">All financial nodes are sharded and encrypted via AES-512 during transmission logic.</p>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default PatientProfile;
