import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { FaArrowDown, FaArrowUp, FaBolt, FaBrain, FaCalendarAlt, FaChartLine, FaChartPie, FaCheckCircle, FaChevronRight, FaCog, FaDownload, FaFilter, FaHistory, FaLayerGroup, FaMicroscope, FaUsers } from 'react-icons/fa';

const data = [
  { name: 'Jan', revenue: 4000, appointments: 240, activePatients: 180 },
  { name: 'Feb', revenue: 3000, appointments: 198, activePatients: 190 },
  { name: 'Mar', revenue: 5000, appointments: 310, activePatients: 210 },
  { name: 'Apr', revenue: 2780, appointments: 150, activePatients: 220 },
  { name: 'May', revenue: 1890, appointments: 110, activePatients: 230 },
  { name: 'Jun', revenue: 2390, appointments: 180, activePatients: 250 },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#6366F1'];

const Analytics = () => {
  const [activeTab, setActiveTab] = useState('quarterly');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert('Intelligence Export: Operational trajectory report generated and synchronized in the downloads peripheral.');
    }, 1500);
  };

  const handleAction = (action) => {
    alert(`Intelligence Logic: Initiating "${action}" for Predictive Modeling. Data node verified.`);
  };

  return (
    <div className="space-y-6 md:space-y-10 p-4 md:p-10 animate-fade-in font-sans">
      <Card className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 md:gap-8 p-6 md:p-10 border-none shadow-premium bg-white relative overflow-hidden group rounded-3xl md:rounded-[40px]">
        <div className="relative z-10 text-center xl:text-left">
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none transition-all">Institutional Intelligence</h1>
          <p className="text-slate-500 font-bold mt-2 md:mt-3 uppercase tracking-widest text-[9px] md:text-[11px] opacity-80">Audit trajectories and longitudinal performance clusters.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 relative z-10 w-full xl:w-auto">
          <div className="flex bg-slate-50 p-1.5 md:p-2 rounded-2xl md:rounded-[24px] border border-slate-100 w-full sm:w-auto overflow-x-auto no-scrollbar justify-center">
             {['Monthly', 'Quarterly', 'Annual'].map(tab => (
               <button 
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`flex-1 sm:flex-none px-4 md:px-8 py-2 md:py-3 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em] md:tracking-[0.2em] transition-all whitespace-nowrap ${activeTab === tab.toLowerCase() ? 'bg-white shadow-google text-clinicPrimary scale-105' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 {tab}
               </button>
             ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto">
             <Button variant="secondary" className="w-full sm:w-auto h-12 md:h-14 rounded-xl md:rounded-2xl border-none shadow-premium hover:shadow-google transition-all px-6 md:px-8 text-[9px] md:text-[10px] font-black uppercase tracking-widest min-h-[3rem] h-auto py-3 whitespace-normal text-center" onClick={() => handleAction('Update Analytical Filters')} leftIcon={<FaFilter size={12}/>}>Filter</Button>
             <Button variant="accent" className="w-full sm:w-auto h-12 md:h-14 rounded-xl md:rounded-2xl shadow-google active:scale-95 transition-all px-6 md:px-10 text-[9px] md:text-[10px] font-black uppercase tracking-widest min-h-[3rem] h-auto py-3 whitespace-normal text-center" onClick={handleExport} disabled={isExporting} leftIcon={isExporting ? null : <FaDownload size={12}/>}>
               {isExporting ? '...' : 'Export'}
             </Button>
          </div>
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-clinicPrimary/5 rounded-full blur-[40px] group-hover:bg-clinicPrimary/10 transition-all duration-1000"></div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
        {[
          { label: 'Growth', value: '+12.4%', delta: 'Velocity', icon: <FaChartLine />, color: 'emerald' },
          { label: 'Patient Density', value: '428 Active', delta: '+4.2% M', icon: <FaUsers />, color: 'blue' },
          { label: 'Clinical Ops', value: '98.2%', delta: 'Optimized', icon: <FaMicroscope />, color: 'clinicPrimary' },
          { label: 'System Sync', value: 'Nominal', delta: 'Audited', icon: <FaBolt />, color: 'amber' }
        ].map((stat, i) => (
          <Card key={i} className="p-6 md:p-10 border-none shadow-premium bg-white group hover:shadow-google hover:-translate-y-2 transition-all cursor-pointer relative overflow-hidden rounded-3xl md:rounded-[40px]">
             <div className="flex justify-between items-start mb-6 md:mb-8 transition-all">
                <div className={`p-3 md:p-4 rounded-xl md:rounded-[20px] bg-slate-50 text-slate-300 transition-all duration-500 group-hover:bg-clinicPrimary group-hover:text-white md:group-hover:scale-110 md:group-hover:rotate-6 shadow-soft shrink-0`}>
                   {React.cloneElement(stat.icon, { size: 20 })}
                </div>
                <div className="flex flex-col items-end min-w-0">
                   <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] md:tracking-[0.25em] text-slate-300 group-hover:text-clinicPrimary transition-colors truncate w-full text-right">{stat.delta}</span>
                   <div className="w-10 md:w-12 h-1 bg-slate-50 mt-1.5 md:mt-2 rounded-full overflow-hidden">
                      <div className="bg-clinicPrimary h-full rounded-full" style={{ width: '70%' }}></div>
                   </div>
                </div>
             </div>
             <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3 opacity-60 italic truncate">{stat.label}</p>
             <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none transition-all">{stat.value}</h3>
             <div className="absolute -right-8 -bottom-8 w-16 h-16 md:w-24 md:h-24 bg-clinicPrimary/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10">
        <Card className="lg:col-span-8 p-6 md:p-12 border-none shadow-premium bg-white group rounded-3xl md:rounded-[48px] relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10 md:mb-16 gap-6 md:gap-8 transition-all">
             <div className="flex items-center gap-4 md:gap-6 text-center sm:text-left transition-all">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center shadow-soft shrink-0">
                   <FaChartLine size={20} className="md:w-6 md:h-6"/>
                </div>
                <div>
                   <h3 className="text-lg md:text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none truncate transition-all">Revenue Trajectory</h3>
                   <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 md:mt-2 truncate">Historical vs Predictive</p>
                </div>
             </div>
             <div className="flex items-center gap-6 md:gap-10 transition-all">
                <div className="flex items-center gap-2 md:gap-4">
                   <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-clinicPrimary shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                   <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] md:tracking-[0.2em]">Gross Yield</span>
                </div>
                <div className="flex items-center gap-2 md:gap-4">
                   <div className="w-2 md:w-3 h-2 md:h-3 rounded-full bg-slate-100"></div>
                   <span className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] md:tracking-[0.2em]">Baseline Ops</span>
                </div>
             </div>
          </div>
          <div className="h-[300px] md:h-[450px] w-full transition-all">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" strokeOpacity={0.3} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 9, fontWeight: '900'}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 9, fontWeight: '900'}} dx={-15} width={40} />
                <Tooltip 
                  cursor={{ stroke: '#3B82F6', strokeWidth: 2, strokeDasharray: '6 6' }}
                  contentStyle={{ borderRadius: '24px md:32px', border: 'none', boxShadow: '0 30px 60px -12px rgba(0,0,0,0.2)', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)', padding: '16px md:24px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fillOpacity={1} fill="url(#colorRev)" strokeWidth={4} md:strokeWidth={6} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8, shadow: '0 0 20px rgba(59,130,246,0.5)' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-4 p-8 md:p-12 border-none shadow-premium bg-white group overflow-hidden rounded-3xl md:rounded-[48px] relative">
          <div className="flex items-center gap-5 md:gap-6 mb-10 md:mb-16 transition-all">
             <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-soft shrink-0">
                <FaChartPie size={20} className="md:w-6 md:h-6"/>
             </div>
             <div>
                <h3 className="text-lg md:text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none truncate transition-all">Strategic Mix</h3>
                <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 md:mt-2 truncate">Distribution Cluster</p>
             </div>
          </div>
          <div className="h-[280px] md:h-[320px] w-full relative transition-all">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                   data={[
                    { name: 'Physio', value: 45 },
                    { name: 'Assessments', value: 25 },
                    { name: 'Therapy', value: 20 },
                    { name: 'Rehab', value: 10 },
                  ]}
                  innerRadius={70}
                  md:innerRadius={100}
                  outerRadius={100}
                  md:outerRadius={140}
                  paddingAngle={8}
                  md:paddingAngle={12}
                  dataKey="value"
                  stroke="none"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} className="outline-none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(15px)', padding: '16px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none transition-all">
               <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.25em] leading-none mb-2 md:mb-3 opacity-40 italic">Agg.</p>
               <p className="text-2xl md:text-4xl font-black text-slate-900 tracking-tighter">100%</p>
            </div>
          </div>
          <div className="mt-8 md:mt-12 space-y-4 md:space-y-5 transition-all">
             {[
               { label: 'Physio', value: '45%', color: COLORS[0] },
               { label: 'Assessments', value: '25%', color: COLORS[1] },
               { label: 'Therapy', value: '20%', color: COLORS[2] },
             ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-4 md:p-6 bg-slate-50 rounded-2xl md:rounded-[28px] group/item hover:bg-white hover:shadow-soft transition-all">
                   <div className="flex items-center gap-4 md:gap-5 min-w-0">
                      <div className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full shadow-soft shrink-0" style={{ backgroundColor: item.color }}></div>
                      <span className="text-[12px] md:text-[13px] font-black text-slate-800 uppercase tracking-tight group-hover/item:text-clinicPrimary transition-colors truncate">{item.label}</span>
                   </div>
                   <span className="text-[12px] md:text-[14px] font-black text-slate-900 tracking-tighter shrink-0">{item.value}</span>
                </div>
             ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 transition-all">
        <Card className="lg:col-span-8 p-8 md:p-12 border-none shadow-premium bg-white rounded-3xl md:rounded-[48px] group">
          <div className="flex items-center gap-5 md:gap-6 mb-10 md:mb-16 transition-all">
             <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center shadow-soft shrink-0">
                <FaUsers size={20} className="md:w-6 md:h-6"/>
             </div>
             <div>
                <h3 className="text-lg md:text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none truncate transition-all">Node Efficiency</h3>
                <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 md:mt-2 truncate">Utilization vs. Yield</p>
             </div>
          </div>
          <div className="h-[250px] md:h-[350px] w-full transition-all">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Sarah', appts: 120 },
                { name: 'Mike', appts: 98 },
                { name: 'John', appts: 115 },
                { name: 'Anna', appts: 80 },
              ]}>
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#F1F5F9" strokeOpacity={0.5} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 9, fontWeight: '900'}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94A3B8', fontSize: 9, fontWeight: '900'}} dx={-15} width={40} />
                <Tooltip 
                   cursor={{ fill: '#F8FAFC', radius: 12 }}
                   contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 30px 60px -12px rgba(0,0,0,0.2)', background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(20px)', padding: '16px' }}
                />
                <Bar dataKey="appts" fill="#3B82F6" radius={[10, 10, 0, 0]} barSize={20} md:barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 md:mt-12 p-6 md:p-8 bg-slate-900 rounded-2xl md:rounded-[32px] flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-8 group/audit cursor-pointer hover:bg-slate-800 transition-all border border-white/5 shadow-glass" onClick={() => handleAction('Review Full Staff Performance')}>
             <div className="flex items-center gap-4 md:gap-6 text-center sm:text-left transition-all">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white/5 flex items-center justify-center text-clinicPrimary shrink-0">
                   <FaHistory size={16} className="md:w-5 md:h-5"/>
                </div>
                <div>
                   <h5 className="text-base md:text-lg font-black text-white uppercase tracking-tighter leading-none mb-1 md:mb-2 truncate">Performance Audit</h5>
                   <p className="text-[8px] md:text-[9px] font-bold text-slate-500 uppercase tracking-widest italic leading-none truncate">Efficiency logs across all nodes.</p>
                </div>
             </div>
             <FaChevronRight className="text-white/20 group-hover/audit:text-clinicPrimary md:group-hover/audit:translate-x-2 transition-all shrink-0" />
          </div>
        </Card>

        <Card className="lg:col-span-4 p-8 md:p-12 border-none shadow-premium bg-slate-900 relative overflow-hidden group rounded-3xl md:rounded-[48px] flex flex-col h-full transition-all">
          <div className="flex items-center gap-5 md:gap-6 mb-10 md:mb-16 relative z-10 transition-all">
             <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-white/5 text-clinicPrimary flex items-center justify-center shadow-glass md:group-hover:scale-110 shrink-0">
                <FaChartLine size={20} className="md:w-6 md:h-6"/>
             </div>
             <div>
                <h3 className="text-lg md:text-2xl font-black text-white tracking-tighter uppercase leading-none truncate transition-all">Retention</h3>
                <p className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1 md:mt-2 truncate">Patient Compliance</p>
             </div>
          </div>
 
          <div className="space-y-10 md:space-y-12 relative z-10 flex-1 flex flex-col justify-center transition-all">
            {[
              { label: 'Compliance Index', value: '78%', trend: '+12.4%', icon: <FaArrowUp /> },
              { label: 'Patient Vitality', value: '94%', trend: '+4.2%', icon: <FaArrowUp /> },
              { label: 'Resource Friction', value: '4.2%', trend: '-2.1%', icon: <FaArrowDown /> },
            ].map(stat => (
              <div key={stat.label} className="space-y-4 md:space-y-5 transition-all">
                <div className="flex justify-between items-end px-1 gap-4">
                  <div className="flex flex-col gap-1 md:gap-2 min-w-0">
                     <span className="text-[9px] md:text-[11px] font-black text-slate-500 uppercase tracking-widest italic truncate">{stat.label}</span>
                     <span className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase leading-none transition-all">{stat.value}</span>
                  </div>
                  <div className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-widest flex items-center gap-1 md:gap-2 border shadow-soft shrink-0 ${stat.trend.includes('+') ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'}`}>
                     {stat.icon} {stat.trend}
                  </div>
                </div>
                <div className="w-full bg-white/5 h-2 md:h-2.5 rounded-full overflow-hidden shadow-inner-soft border border-white/5">
                  <div className={`bg-clinicPrimary h-full rounded-full transition-all duration-[1.5s] shadow-[0_0_15px_rgba(46,167,184,0.5)]`} style={{ width: stat.value }}></div>
                </div>
              </div>
            ))}
          </div>
 
          <div className="mt-12 md:mt-16 p-8 md:p-10 bg-white/5 rounded-3xl md:rounded-[40px] border border-white/5 relative overflow-hidden group/brain cursor-pointer hover:bg-white/10 transition-all border-l-4 border-l-clinicPrimary shadow-glass" onClick={() => handleAction('Run Neural Prediction Engine')}>
             <div className="relative z-10 flex flex-col items-center gap-4 md:gap-6 transition-all">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl md:rounded-[24px] bg-white/5 flex items-center justify-center text-clinicPrimary shadow-glass md:group-hover/brain:rotate-12 transition-all shrink-0">
                   <FaBrain size={24} className="md:w-7 md:h-7" />
                </div>
                <div className="text-center transition-all">
                   <h5 className="text-base md:text-lg font-black text-white uppercase tracking-tighter leading-none mb-2 md:mb-3 truncate">Predictive Engine</h5>
                   <p className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest italic opacity-60 leading-relaxed md:leading-none">Modeling yield trajectories.</p>
                </div>
             </div>
             <FaLayerGroup className="absolute right-[-30px] md:right-[-40px] bottom-[-30px] md:bottom-[-40px] text-white/5 text-[140px] md:text-[180px] rotate-12 opacity-30 pointer-events-none group-hover/brain:scale-110 transition-transform duration-1000" />
          </div>
 
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-clinicPrimary/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-clinicPrimary/20 transition-all duration-1000"></div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
