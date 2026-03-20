import React, { useState } from 'react';
import { FaClinicMedical, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe, FaClock, FaSave, FaCamera, FaShieldAlt, FaHistory, FaCheckCircle, FaMicroscope, FaBrain, FaLayerGroup, FaBolt, FaUserShield, FaChevronRight } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const ClinicDetails = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [clinicData, setClinicData] = useState({
    name: 'DeePhysio Clinic Node Alpha',
    phone: '+44 7123 456789',
    email: 'admin@deephysio.com',
    website: 'www.deephysio.com',
    address: '12 Clinical Way, Medical District',
    city: 'London',
    postcode: 'W1G 6AQ',
    country: 'United Kingdom'
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Clinic Identity Synchronized: Global system nodes updated with new institution parameters.');
    }, 2000);
  };

  const handleAction = (action) => {
    alert(`Institutional Logic: Initiating "${action}" for Clinic Identity. Handshake verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Institutional Identity Matrix</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Calibrate your clinic's global presence, contact nodes, and operational metadata.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 border-none shadow-premium hover:shadow-google transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => handleAction('Review Identity History')} leftIcon={<FaHistory />}>Audit Log</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-2xl md:rounded-[24px] min-h-[3.5rem] h-auto py-4 px-6 md:px-8 shadow-google active:scale-95 transition-all text-[10px] md:text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={handleSave} disabled={isSaving} leftIcon={isSaving ? null : <FaSave />}>
             {isSaving ? 'Synchronizing...' : 'Commit Changes'}
           </Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-10">
           <Card className="p-10 flex flex-col items-center text-center bg-white border-none shadow-premium rounded-[40px] group relative overflow-hidden">
              <div className="relative group cursor-pointer active:scale-95 transition-all">
                 <div className="w-40 h-40 rounded-[48px] bg-slate-50 border-2 border-dashed border-slate-200 flex items-center justify-center text-clinicPrimary transition-all group-hover:bg-clinicPrimary/5 group-hover:border-clinicPrimary/30 shadow-soft">
                    <FaClinicMedical size={56} className="group-hover:rotate-6 transition-transform duration-500"/>
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all bg-slate-900/10 backdrop-blur-[2px] rounded-[48px]">
                    <div className="w-14 h-14 rounded-2xl bg-white text-clinicPrimary flex items-center justify-center shadow-google scale-75 group-hover:scale-100 transition-all duration-500">
                       <FaCamera size={24}/>
                    </div>
                 </div>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tighter mt-8 text-slate-900">Institutional Logo</h3>
              <p className="text-[10px] font-black text-slate-400 mt-3 uppercase tracking-widest italic opacity-60">PNG or SVG. Alpha channels supported. Max 2.0MB.</p>
              <Button variant="secondary" className="mt-10 w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[9px] shadow-soft border-none hover:shadow-google transition-all">Replace Identifier</Button>
           </Card>

           <Card className="p-10 bg-slate-900 text-white border-none shadow-premium rounded-[40px] relative overflow-hidden group">
              <FaShieldAlt className="absolute -right-12 -top-12 text-white/5 text-[220px] -rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.4em] mb-12 relative z-10 flex items-center gap-4">
                 <FaUserShield /> Compliance Perimeter
              </h3>
              <div className="space-y-8 relative z-10">
                 <div className="p-6 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3">Verification Tier</p>
                    <p className="text-lg font-black text-white tracking-tighter uppercase flex items-center justify-between">Tier 4.0 Authenticated <FaCheckCircle className="text-emerald-500" /></p>
                 </div>
                 <div className="p-8 bg-blue-500/10 rounded-[32px] border border-blue-500/20 shadow-soft border-l-4 border-l-clinicPrimary">
                    <p className="text-[12px] font-bold text-slate-400 leading-relaxed uppercase tracking-widest opacity-80 italic">
                      "Institutional metadata is hashed and stored across distributed HIPAA-compliant nodes."
                    </p>
                 </div>
              </div>
           </Card>
        </div>

        <div className="lg:col-span-8 space-y-10">
           <Card className="p-12 bg-white border-none shadow-premium rounded-[40px] space-y-12">
              <section className="space-y-10">
                 <div className="flex items-center gap-6 border-b border-slate-50 pb-8">
                    <div className="w-12 h-12 rounded-2xl bg-clinicPrimary/5 text-clinicPrimary flex items-center justify-center shadow-soft">
                       <FaGlobe size={20}/>
                    </div>
                    <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Global Information Hub</h3>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Clinic Formal Name</label>
                       <input type="text" value={clinicData.name} onChange={(e) => setClinicData({...clinicData, name: e.target.value})} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft" />
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Primary Website Node</label>
                       <div className="relative group">
                          <FaGlobe size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within:text-clinicPrimary transition-colors" />
                          <input type="text" value={clinicData.website} onChange={(e) => setClinicData({...clinicData, website: e.target.value})} className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft" />
                       </div>
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Voice Contact Channel</label>
                       <div className="relative group">
                          <FaPhoneAlt size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within:text-clinicPrimary transition-colors" />
                          <input type="text" value={clinicData.phone} onChange={(e) => setClinicData({...clinicData, phone: e.target.value})} className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft" />
                       </div>
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Institutional Email Node</label>
                       <div className="relative group">
                          <FaEnvelope size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within:text-clinicPrimary transition-colors" />
                          <input type="email" value={clinicData.email} onChange={(e) => setClinicData({...clinicData, email: e.target.value})} className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft" />
                       </div>
                    </div>
                 </div>
              </section>

              <section className="space-y-10">
                 <div className="flex items-center gap-6 border-b border-slate-50 pb-8">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-soft">
                       <FaMapMarkerAlt size={20}/>
                    </div>
                    <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Geographic Positioning</h3>
                 </div>
                 <div className="space-y-10">
                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Primary Street Address</label>
                       <div className="relative group">
                          <FaMapMarkerAlt size={14} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-200 group-focus-within:text-clinicPrimary transition-colors" />
                          <input type="text" value={clinicData.address} onChange={(e) => setClinicData({...clinicData, address: e.target.value})} className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-[24px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft" />
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Hub City</label>
                          <input type="text" value={clinicData.city} onChange={(e) => setClinicData({...clinicData, city: e.target.value})} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[20px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all" />
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Post/Zip Code</label>
                          <input type="text" value={clinicData.postcode} onChange={(e) => setClinicData({...clinicData, postcode: e.target.value})} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[20px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all" />
                       </div>
                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Global Region</label>
                          <input type="text" value={clinicData.country} onChange={(e) => setClinicData({...clinicData, country: e.target.value})} className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[20px] text-[15px] font-black text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all" />
                       </div>
                    </div>
                 </div>
              </section>
           </Card>
           
           <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] group cursor-pointer hover:shadow-google transition-all" onClick={() => handleAction('Review Operating Matrix')}>
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-8">
                    <div className="w-16 h-16 rounded-[24px] bg-slate-50 flex items-center justify-center text-clinicPrimary shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                       <FaClock size={28} />
                    </div>
                    <div>
                       <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">Operating Temporal Matrix</h4>
                       <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest opacity-60">Manage weekly clinic availability blocks across all locations.</p>
                    </div>
                 </div>
                 <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-200 group-hover:text-clinicPrimary group-hover:translate-x-1 transition-all">
                    <FaChevronRight />
                 </div>
              </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default ClinicDetails;
