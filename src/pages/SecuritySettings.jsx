import React, { useState } from 'react';
import { FaShieldAlt, FaKey, FaUserLock, FaHistory, FaMobileAlt, FaUniversalAccess, FaSave, FaCheckCircle, FaExclamationTriangle, FaMicroscope, FaBrain, FaLayerGroup, FaBolt, FaFingerprint, FaEye } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const SecuritySettings = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [securityLevels, setSecurityLevels] = useState({
    mfa: true,
    complexity: true,
    expiry: true,
    autolock: false,
    whitelisting: true
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Security Perimeter Hardened: Global encryption keys and access protocols have been successfully synchronized.');
    }, 2000);
  };

  const handleAction = (action) => {
    alert(`Security Logic: Initiating "${action}" for Institutional Integrity. Handshake verified.`);
  };

  const toggleLevel = (key) => {
    setSecurityLevels(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Institutional Security Perimeter</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Harden clinical data protection, manage access encryption, and calibrate system-wide security nodes.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => handleAction('Review Access Logs')} leftIcon={<FaHistory />}>Audit Logs</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={handleSave} disabled={isSaving} leftIcon={isSaving ? null : <FaShieldAlt />}>
             {isSaving ? 'Hardening...' : 'Apply Security'}
           </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
           <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] group overflow-hidden relative">
              <div className="flex flex-col md:flex-row items-center gap-10">
                 <div className="w-24 h-24 rounded-[32px] bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-soft shrink-0 group-hover:rotate-6 transition-all duration-500">
                    <FaFingerprint size={40}/>
                 </div>
                 <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none mb-4">Multi-Factor Authentication (MFA)</h3>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-80 italic">
                      Institutional mandatory requirement for all personnel identity nodes with Security Level 3+.
                    </p>
                 </div>
                 <div className="flex flex-col items-center gap-4">
                    <span className="px-6 py-2 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl border border-emerald-100 shadow-soft">Enabled</span>
                    <button className="text-[10px] font-black text-slate-300 uppercase tracking-widest hover:text-rose-500 transition-colors" onClick={() => handleAction('Disable MFA Hierarchy')}>Revoke Method</button>
                 </div>
              </div>
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"></div>
           </Card>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] space-y-10">
                 <div className="flex items-center gap-6 border-b border-slate-50 pb-6">
                    <div className="w-12 h-12 rounded-2xl bg-clinicPrimary/5 text-clinicPrimary flex items-center justify-center shadow-soft">
                       <FaKey size={20}/>
                    </div>
                    <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Entropy Policies</h4>
                 </div>
                 <div className="space-y-8">
                    {[
                      { key: 'complexity', label: 'Algorithmic Complexity', desc: 'Require high-entropy strings for all identity nodes.' },
                      { key: 'expiry', label: 'Temporal Rotation', desc: 'Force node credential refresh every 90 solar days.' },
                      { key: 'autolock', label: 'Session Time-to-Live', desc: 'Auto-terminate idle terminal sessions after 15m.' }
                    ].map(p => (
                      <div key={p.key} className="flex items-center justify-between group/p cursor-pointer" onClick={() => toggleLevel(p.key)}>
                         <div className="flex-1 mr-6">
                            <p className="text-[13px] font-black text-slate-700 uppercase tracking-tight mb-1 group-hover/p:text-clinicPrimary transition-colors">{p.label}</p>
                            <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest leading-loose opacity-60 italic">{p.desc}</p>
                         </div>
                         <label className="relative inline-flex items-center cursor-pointer active:scale-95 transition-transform pointer-events-none">
                            <input type="checkbox" className="sr-only peer" checked={securityLevels[p.key]} />
                            <div className="w-12 h-6 bg-slate-100 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-clinicPrimary shadow-inner-soft"></div>
                         </label>
                      </div>
                    ))}
                 </div>
              </Card>

              <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] space-y-10">
                 <div className="flex items-center gap-6 border-b border-slate-50 pb-6">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center shadow-soft">
                       <FaUserLock size={20}/>
                    </div>
                    <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Network Barriers</h4>
                 </div>
                 <div className="space-y-8">
                    <div className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 flex flex-col items-center text-center">
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">Authorized Static IPv4</p>
                       <p className="text-xl font-black text-slate-900 tracking-tighter mb-6">192.168.1.104</p>
                       <Button variant="secondary" className="w-full h-12 rounded-xl text-[9px] font-black uppercase tracking-widest border-none shadow-premium" onClick={() => handleAction('Update IP Perimeter')}>Rotate Perimeter IP</Button>
                    </div>
                    <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-4">
                       <FaExclamationTriangle className="text-amber-500 shrink-0" size={16}/>
                       <p className="text-[9px] font-black text-amber-700 uppercase tracking-widest leading-relaxed">Dynamic IP Access is restricted to Global Admin nodes only.</p>
                    </div>
                 </div>
              </Card>
           </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <Card className="p-10 bg-slate-900 text-white border-none shadow-premium rounded-[40px] relative overflow-hidden group min-h-[400px] flex flex-col justify-between">
              <FaHistory className="absolute -right-8 -bottom-8 text-white/5 text-[220px] -rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <div className="relative z-10">
                 <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.4em] mb-12 flex items-center gap-4">
                    <FaMicroscope /> Audit Trajectory
                 </h3>
                 <div className="space-y-8">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all cursor-pointer">
                       <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Last Security Audit</p>
                       <p className="text-lg font-black text-white tracking-tighter uppercase flex items-center justify-between">Mar 15, 2026 <FaCheckCircle className="text-clinicPrimary" /></p>
                    </div>
                    <p className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase tracking-widest opacity-80 italic">
                      "Real-time logging of all mutation requests across the clinical data cluster."
                    </p>
                 </div>
              </div>
              <Button variant="secondary" className="relative z-10 w-full h-14 rounded-2xl bg-white/5 border-none text-white font-black uppercase tracking-widest text-[10px] hover:bg-clinicPrimary transition-all mt-10" onClick={() => handleAction('Export Global Audit Log')}>Export Full Ledger</Button>
           </Card>

           <Card className="p-10 bg-white border-none shadow-premium flex flex-col items-center text-center group hover:-translate-y-1 transition-all rounded-[40px] cursor-pointer" onClick={() => handleAction('Review Compliance Protocol')}>
              <div className="w-20 h-20 rounded-[30px] bg-slate-50 flex items-center justify-center text-clinicPrimary border border-slate-50 shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-6">
                 <FaBrain size={28} />
              </div>
              <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.3em] mb-3">Compliance Engine</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-60">Automated verification of HIPAA/GDPR clinical data sovereignty nodes.</p>
           </Card>

           <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] group transition-all">
              <div className="flex items-center justify-between mb-8">
                 <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center shadow-soft">
                    <FaBolt size={20}/>
                 </div>
                 <div className="px-4 py-1.5 bg-rose-50 text-rose-500 text-[10px] font-black uppercase tracking-widest rounded-xl border border-rose-100">Hot Node</div>
              </div>
              <h4 className="text-[13px] font-black text-slate-900 uppercase tracking-tight mb-3">Emergency System Termination</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-60 mb-8 italic">Lock all system partitions and revoke all active identification certificates immediately.</p>
              <Button variant="secondary" className="w-full h-14 rounded-2xl text-rose-500 border border-rose-100 hover:bg-rose-500 hover:text-white transition-all font-black uppercase tracking-widest text-[10px]" onClick={() => handleAction('Execute Global System Lock')}>Initiate Protocol Zero</Button>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;
