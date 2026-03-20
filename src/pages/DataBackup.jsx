import React, { useState } from 'react';
import { FaCloudUploadAlt, FaHistory, FaCheckCircle, FaExclamationCircle, FaDownload, FaSyncAlt, FaDatabase, FaShieldAlt, FaMicroscope, FaBrain, FaLayerGroup, FaBolt, FaLock, FaChevronRight, FaTimesCircle } from 'react-icons/fa';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const DataBackup = () => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const history = [
    { id: 1, date: 'Mar 17, 2026 - 04:00 AM', size: '1.2 GB', status: 'Success', type: 'Daily Full' },
    { id: 2, date: 'Mar 16, 2026 - 04:00 AM', size: '1.2 GB', status: 'Success', type: 'Daily Full' },
    { id: 3, date: 'Mar 15, 2026 - 04:00 AM', size: '1.1 GB', status: 'Failed', type: 'Daily Full' },
    { id: 4, date: 'Mar 14, 2026 - 04:00 AM', size: '1.2 GB', status: 'Success', type: 'Daily Full' },
  ];

  const runManualBackup = () => {
    setIsSyncing(true);
    setSyncProgress(0);
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSyncing(false);
          alert('Data Sovereignty Verified: Manual snapshot successfully archived in the primary clinical vault.');
          return 100;
        }
        return prev + 5;
      });
    }, 150)
  };

  const handleAction = (action, item) => {
    alert(`Vault Logic: Initiating "${action}" for ${item ? `Snapshot ${item.id}` : 'Cluster'}. Integrity verified.`);
  };

  return (
    <div className="space-y-10 p-6 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 p-10 border-none shadow-premium bg-white relative overflow-hidden group">
        <div className="relative z-10">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none">Data Sovereignty Vault</h1>
          <p className="text-slate-500 font-bold mt-3 uppercase tracking-widest text-[11px] opacity-80">Ensure clinical continuity with automated, AES-256 encrypted distributed cloud snapshots and recovery nodes.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full lg:w-auto">
           <Button variant="secondary" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 border-none shadow-premium hover:shadow-google hover:-translate-y-1 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={() => handleAction('Review Vault History')} leftIcon={<FaHistory />}>Audit Log</Button>
           <Button variant="accent" size="lg" className="w-full sm:w-auto lg:flex-none rounded-[24px] min-h-[3.5rem] h-auto py-4 px-8 shadow-google active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest whitespace-normal text-center" onClick={runManualBackup} disabled={isSyncing} leftIcon={isSyncing ? null : <FaSyncAlt />}>
             {isSyncing ? `Archiving... ${syncProgress}%` : 'Manual Snapshot'}
           </Button>
        </div>
        {isSyncing && (
           <div className="absolute bottom-0 left-0 h-1.5 bg-clinicPrimary transition-all duration-300 shadow-[0_0_15px_rgba(46,167,184,0.5)]" style={{ width: `${syncProgress}%` }}></div>
        )}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] group relative overflow-hidden">
                 <div className="flex items-center gap-6 mb-10 relative z-10">
                    <div className="w-16 h-16 rounded-[24px] bg-clinicPrimary text-white flex items-center justify-center shadow-google group-hover:rotate-6 transition-transform duration-500">
                       <FaCloudUploadAlt size={28}/>
                    </div>
                    <div>
                       <h3 className="text-xl font-black text-slate-900 tracking-tighter uppercase leading-none mb-3">Cloud Sync Node</h3>
                       <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
                          <FaCheckCircle size={10} className="animate-pulse"/> Next Scan: 12H 04M
                       </div>
                    </div>
                 </div>

                 <div className="space-y-6 relative z-10">
                    <div className="p-6 bg-slate-50 rounded-[30px] border border-slate-50 group-hover:bg-white group-hover:shadow-soft transition-all">
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Primary Target</p>
                       <p className="text-[14px] font-black text-slate-700 tracking-tight uppercase">AWS S3 Infrastructure (Oregon)</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-[20px] border border-slate-50 group-hover:bg-white group-hover:shadow-soft transition-all">
                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Failover Cluster</p>
                       <p className="text-[14px] font-black text-slate-700 tracking-tight uppercase">Google Cloud (Secondary)</p>
                    </div>
                 </div>
                 <div className="absolute -right-12 -bottom-12 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-3xl"></div>
              </Card>

              <Card className="p-10 bg-slate-900 text-white border-none shadow-premium rounded-[40px] relative overflow-hidden group">
                 <FaLock className="absolute -right-8 -top-8 text-white/5 text-[180px] -rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
                 <h3 className="text-[11px] font-black text-clinicPrimary uppercase tracking-[0.4em] mb-12 relative z-10 flex items-center gap-4">
                    <FaShieldAlt /> Encryption Matrix
                 </h3>
                 <div className="space-y-8 relative z-10">
                    <p className="text-2xl font-black text-white tracking-tighter uppercase leading-none">AES-256 Quantum Resistant</p>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-80 italic">
                      "Snapshots are shard-encrypted across clinical nodes to prevent unauthorized reconstruction."
                    </p>
                    <Button variant="secondary" className="w-full h-12 rounded-xl bg-white/5 border-none text-white font-black uppercase tracking-widest text-[9px] hover:bg-clinicPrimary transition-all">Rotate Keys</Button>
                 </div>
              </Card>
           </div>

           <Card className="p-0 bg-white border-none shadow-premium overflow-hidden rounded-[40px]">
              <div className="p-10 border-b border-slate-50 bg-slate-50/20 flex items-center justify-between">
                 <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-900">Historical Snapshot Registry</h3>
                 <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Showing last 4 cycles</span>
              </div>
              <div className="overflow-x-auto custom-scrollbar">
                 <table className="w-full text-left min-w-[800px]">
                    <thead className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] border-b border-slate-50">
                       <tr>
                          <th className="px-10 py-8">Temporal ID</th>
                          <th className="px-10 py-8 text-center">Cycle Type</th>
                          <th className="px-10 py-8 text-center">Payload</th>
                          <th className="px-10 py-8 text-center">Integrity</th>
                          <th className="px-10 py-8 text-right">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                       {history.map(item => (
                         <tr key={item.id} className="hover:bg-slate-50/50 transition-all group/tr cursor-pointer" onClick={() => handleAction('Verify Snapshot', item)}>
                            <td className="px-10 py-8">
                               <div className="flex flex-col gap-1.5">
                                  <span className="text-[14px] font-black text-slate-900 group-hover:text-clinicPrimary transition-colors uppercase tracking-tight">{item.date}</span>
                                  <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Node: {item.id === 3 ? 'Cluster-Error' : 'Archive-OK'}</span>
                               </div>
                            </td>
                            <td className="px-10 py-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.type}</td>
                            <td className="px-10 py-8 text-center text-[14px] font-black text-slate-900 tracking-tighter">{item.size}</td>
                            <td className="px-10 py-8">
                               <div className={`mx-auto w-fit px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-3 border shadow-soft ${
                                 item.status === 'Success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-500 border-rose-100'
                               }`}>
                                  {item.status === 'Success' ? <FaCheckCircle size={10}/> : <FaTimesCircle size={10}/>}
                                  {item.status}
                               </div>
                            </td>
                            <td className="px-10 py-8 text-right">
                               <div className="flex items-center justify-end gap-3 opacity-0 group-hover/tr:opacity-100 transition-all transform translate-x-2 group-hover/tr:translate-x-0">
                                  <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-clinicPrimary hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Download Cycle', item); }}><FaDownload size={14}/></button>
                                  <button className="w-10 h-10 rounded-xl bg-white border border-slate-100 text-slate-300 hover:text-blue-500 hover:shadow-google transition-all flex items-center justify-center active:scale-90" onClick={(e) => { e.stopPropagation(); handleAction('Clone Fragment', item); }}><FaHistory size={14}/></button>
                               </div>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </Card>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <Card className="p-10 bg-slate-900 text-white border-none shadow-premium rounded-[40px] flex flex-col items-center text-center group overflow-hidden relative min-h-[450px]">
              <FaDatabase className="absolute -left-16 -bottom-16 text-white/5 text-[280px] -rotate-12 transition-transform group-hover:rotate-0 duration-1000 pointer-events-none"/>
              <div className="w-20 h-20 rounded-[30px] bg-white/5 border border-white/10 flex items-center justify-center text-clinicPrimary shadow-glass mb-10 group-hover:scale-110 transition-transform">
                 <FaDatabase size={32}/>
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Vault Retention</h3>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-12 leading-relaxed opacity-80 italic">
                 Persisting institutional clinical history for longitudinal audit compliance.
              </p>
              
              <div className="w-full space-y-8 relative z-10">
                 <div className="p-8 bg-white/5 rounded-[32px] border border-white/5 text-left group hover:bg-white/10 transition-all">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Active Policy</p>
                    <p className="text-xl font-black text-white tracking-tighter uppercase leading-none">7 Year Retention Cycle</p>
                 </div>
                 <div className="p-8 bg-white/5 rounded-[32px] border border-white/5 text-left group hover:bg-white/10 transition-all">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-3">Total Sharded Data</p>
                    <p className="text-xl font-black text-white tracking-tighter uppercase leading-none">412.5 GB / 1.0 TB</p>
                 </div>
                 <Button variant="accent" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-google active:scale-95 transition-all mt-6">Expand Vault Capacity</Button>
              </div>
           </Card>

           <Card className="p-10 bg-white border-none shadow-premium flex items-center gap-8 rounded-[40px] group cursor-pointer hover:-translate-y-1 transition-all" onClick={() => handleAction('Review Recovery Nodes')}>
              <div className="w-16 h-16 rounded-[24px] bg-slate-50 flex items-center justify-center text-clinicPrimary shadow-soft group-hover:rotate-6 transition-all duration-500 border border-slate-50">
                 <FaHistory size={24}/>
              </div>
              <div className="min-w-0">
                 <h4 className="text-lg font-black uppercase tracking-tighter text-slate-900 leading-none mb-2">Restore Node</h4>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60 truncate">Last: Jan 12, 2026 (Manual)</p>
              </div>
              <FaChevronRight className="ml-auto text-slate-200 group-hover:text-clinicPrimary transition-colors"/>
           </Card>
           
           <Card className="p-10 bg-white border-none shadow-premium rounded-[40px] flex flex-col items-center text-center group hover:shadow-google transition-all cursor-pointer" onClick={() => handleAction('Neural Integrity Check')}>
              <div className="w-16 h-16 rounded-[24px] bg-slate-50 flex items-center justify-center text-clinicPrimary border border-slate-50 shadow-soft group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 mb-6 font-black">
                 <FaBrain size={24} />
              </div>
              <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.3em] mb-2">Neural Integrity</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none opacity-60">Automated bit-rot verification active.</p>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default DataBackup;
