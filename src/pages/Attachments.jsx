import React, { useState } from 'react';
import { FaPaperclip, FaPlus, FaSearch, FaFilePdf, FaFileImage, FaFileWord, FaDownload, FaTrash, FaCloudUploadAlt, FaDatabase, FaShieldAlt, FaChevronRight, FaFileAlt, FaCheckCircle, FaExclamationTriangle, FaHdd } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';

const Attachments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const files = [
    { id: 1, name: 'X-Ray_Lumbar_L5-S1.pdf', patient: 'Alice Johnson', date: 'Mar 15, 2026', size: '2.4 MB', type: 'PDF' },
    { id: 2, name: 'MRI_Scan_Knee.jpg', patient: 'Bob Smith', date: 'Mar 14, 2026', size: '4.8 MB', type: 'Image' },
    { id: 3, name: 'Referral_Letter_GP.docx', patient: 'Charlie Brown', date: 'Mar 12, 2026', size: '1.2 MB', type: 'DOCX' },
    { id: 4, name: 'Consent_Form_Signed.pdf', patient: 'Diana Prince', date: 'Mar 10, 2026', size: '840 KB', type: 'PDF' },
  ];

  const handleAction = (action, item) => {
     alert(`File Protocol: Initiating "${action}" for Document Node ${item ? item.id : 'Sequence'}. Authentication verified.`);
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsModalOpen(false);
      alert('Node Ingestion Complete: Document has been sharded and stored in the clinical vault.');
    }, 2000);
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'PDF': return <FaFilePdf className="text-rose-500" />;
      case 'Image': return <FaFileImage className="text-blue-500" />;
      case 'DOCX': return <FaFileWord className="text-indigo-600" />;
      default: return <FaFileAlt className="text-slate-400" />;
    }
  };

  return (
    <div className="space-y-10 p-6 md:p-12 animate-fade-in custom-scrollbar font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-[40px]">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Clinical Vault Partition</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Securely shard, store, and audit clinical reports, imaging, and institutional forms.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" leftIcon={<FaDatabase />}>Audit Storage</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => setIsModalOpen(true)} leftIcon={<FaPlus />}>Upload File Node</Button>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <Card className="lg:col-span-9 p-0 overflow-hidden border-none shadow-premium bg-white rounded-[40px]">
          <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row items-center justify-between gap-8 bg-slate-50/20">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.25em] flex items-center gap-4">
               <FaPaperclip className="text-clinicPrimary" /> Document Shards
            </h3>
            <div className="relative group/search min-w-[350px] w-full md:w-auto">
              <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/search:text-clinicPrimary transition-colors" size={14}/>
              <input
                type="text"
                placeholder="Query file registry nodes..."
                className="block w-full pl-16 pr-6 py-5 bg-white border border-slate-100 rounded-[24px] text-[13px] font-bold text-slate-600 outline-none focus:ring-4 focus:ring-clinicPrimary/5 transition-all shadow-inner-soft placeholder:text-slate-300"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left min-w-[900px]">
              <thead className="bg-slate-50/50 text-slate-400 font-black text-[10px] uppercase tracking-[0.25em] border-b border-slate-50">
                <tr>
                  <th className="px-10 py-6">Clinical Node Identifier</th>
                  <th className="px-10 py-6">Linked Subject</th>
                  <th className="px-10 py-6">Temporal Sync</th>
                  <th className="px-10 py-6">Capacity</th>
                  <th className="px-10 py-6 text-right">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {files.map(file => (
                  <tr key={file.id} className="hover:bg-slate-50/50 transition-all group cursor-pointer" onClick={() => handleAction('Review Document', file)}>
                    <td className="px-10 py-8">
                       <div className="flex items-center gap-5">
                          <div className="w-14 h-14 bg-white rounded-2xl border border-slate-100 flex items-center justify-center text-2xl shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                             {getFileIcon(file.type)}
                          </div>
                          <div>
                            <p className="text-[14px] font-black text-slate-900 tracking-tight leading-none group-hover:text-clinicPrimary transition-colors uppercase">{file.name}</p>
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] mt-3">{file.type} Fragment</p>
                          </div>
                       </div>
                    </td>
                    <td className="px-10 py-8">
                       <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                             {file.patient.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <span className="text-[13px] font-black text-slate-800 uppercase tracking-tight">{file.patient}</span>
                       </div>
                    </td>
                    <td className="px-10 py-8 text-[12px] font-black text-slate-400 uppercase tracking-widest">{file.date}</td>
                    <td className="px-10 py-8 text-[11px] font-black text-slate-500 uppercase tracking-widest">{file.size}</td>
                    <td className="px-10 py-8 text-right">
                       <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Download Node', file); }}>
                             <FaDownload size={14}/>
                          </button>
                          <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-rose-500 hover:bg-rose-50 hover:border-rose-100 hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Revoke Node', file); }}>
                             <FaTrash size={14}/>
                          </button>
                          <button className="w-10 h-10 rounded-xl bg-clinicPrimary text-white shadow-google flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
                             <FaChevronRight size={12}/>
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="lg:col-span-3 space-y-8">
           <Card className="p-10 bg-slate-900 border-none shadow-2xl relative overflow-hidden group rounded-[40px]">
              <FaHdd className="absolute -right-16 -bottom-16 text-white/5 text-[220px] rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.25em] mb-10 relative z-10 flex items-center gap-4">
                 <FaHdd className="text-clinicPrimary" /> Capacity Audit
              </h3>
              <div className="space-y-8 relative z-10">
                 <div className="flex justify-between items-end">
                    <div>
                       <p className="text-4xl font-black text-white leading-none tracking-tighter">4.2 GB</p>
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em] mt-3">Active Clinical Shards</p>
                    </div>
                    <p className="text-[11px] font-black text-clinicPrimary uppercase tracking-widest">42% Delta</p>
                 </div>
                 <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden border border-white/5 p-0.5">
                    <div className="bg-gradient-to-r from-clinicPrimary to-indigo-500 h-full rounded-full shadow-[0_0_15px_rgba(46,167,184,0.5)] transition-all duration-1000" style={{ width: '42%' }}></div>
                 </div>
                 <div className="p-6 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4">
                    <FaShieldAlt className="text-emerald-500" size={18} />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">Storage cluster encrypted via AES-512 Protocol.</p>
                 </div>
              </div>
              <Button variant="secondary" className="w-full mt-10 h-14 bg-white/5 border-white/5 text-white hover:bg-white/10 rounded-[20px] font-black uppercase tracking-widest text-[10px] relative z-10" onClick={() => handleAction('Expand Capacity Node')}>Expand Cloud Interface</Button>
           </Card>

           <Card className="p-10 border-2 border-dashed border-slate-100 bg-slate-50/20 flex flex-col items-center justify-center py-12 text-center group hover:border-clinicPrimary/30 hover:bg-white hover:shadow-premium transition-all rounded-[40px] cursor-pointer" onClick={() => setIsModalOpen(true)}>
              <div className="w-20 h-20 rounded-3xl bg-white border border-slate-50 flex items-center justify-center mb-6 shadow-premium group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                 <FaCloudUploadAlt className="text-clinicPrimary" size={32}/>
              </div>
              <h4 className="text-[14px] font-black text-slate-900 uppercase tracking-tight mb-2">Mass Ingestion</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[.25em] px-8 leading-relaxed opacity-60">DRAG SHARDS HERE TO BATCH UPLOAD TO VAULT</p>
              <div className="mt-8 px-5 py-2 rounded-xl bg-white border border-slate-100 text-[9px] font-black text-slate-300 uppercase tracking-widest group-hover:text-clinicPrimary group-hover:border-clinicPrimary/20 transition-all">Supported: PDF, DICOM, JPEG, DOCX</div>
           </Card>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        title="Initialize File Ingestion"
        footer={
          <div className="flex gap-4 justify-end w-full px-2">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Abort Sequence</Button>
            <Button variant="accent" onClick={simulateUpload} disabled={isUploading} leftIcon={isUploading ? null : <FaCloudUploadAlt />}>
              {isUploading ? 'Sharding File...' : 'Begin Ingestion'}
            </Button>
          </div>
        }
      >
        <div className="space-y-8 p-6 font-sans text-left">
           <div className="border-2 border-dashed border-slate-100 rounded-[32px] p-12 flex flex-col items-center justify-center bg-slate-50/30 group/upload hover:bg-white hover:border-clinicPrimary/30 transition-all duration-500">
              <div className="w-20 h-20 rounded-full bg-white shadow-premium flex items-center justify-center text-clinicPrimary opacity-60 group-hover/upload:opacity-100 group-hover/upload:scale-110 transition-all mb-6">
                 <FaCloudUploadAlt size={32} />
              </div>
              <p className="text-[13px] font-black text-slate-600 uppercase tracking-tighter mb-2">Authorize File Local</p>
              <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">Max Node Size: 50MB</p>
           </div>
           
           <div className="space-y-6">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Target Subject Partition</label>
                 <select className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[22px] text-[13px] font-bold text-slate-700 outline-none focus:ring-4 focus:ring-clinicPrimary/5 focus:border-clinicPrimary shadow-inner-soft transition-all cursor-pointer">
                    <option>Select Patient Node...</option>
                    <option>Alice Johnson (NW-9102)</option>
                    <option>James Wilson (NW-001)</option>
                 </select>
              </div>
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Document Classification</label>
                 <div className="grid grid-cols-2 gap-4">
                    {['Radiology Scans', 'Clinical Reports', 'Institutional Consent', 'Laboratory Audit'].map(type => (
                       <button key={type} className="p-5 bg-slate-50 border border-slate-100 rounded-2xl text-[11px] font-black text-slate-500 hover:border-clinicPrimary hover:bg-white hover:text-clinicPrimary hover:shadow-premium transition-all text-left active:scale-95 uppercase tracking-tight">
                          {type}
                       </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </Modal>
    </div>
  );
};

export default Attachments;
