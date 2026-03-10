import { motion } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

const data = Array.from({ length: 20 }, (_, i) => ({
  time: `10:${i < 10 ? '0' + i : i}`,
  cpu: 30 + Math.random() * 40,
  fpga: 50 + Math.random() * 30,
  memory: 60 + Math.random() * 10,
}));

export function Monitoring() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-8"
    >
      <header className="border-b border-sky-900/30 pb-6">
        <h2 className="text-4xl font-bold text-white mb-3 tracking-tight flex items-center">
          <Activity className="mr-4 text-sky-400" size={36} />
          Monitoring & Statistics
        </h2>
        <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
          Real-time system and FPGA monitoring integrated with Nagios plugins. Track CPU, memory usage, FPGA status, and overall system health metrics.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0a0f1c] border border-sky-900/40 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-sky-500/10 rounded-full blur-2xl"></div>
          <h3 className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">CPU Usage</h3>
          <div className="text-4xl font-bold text-white mb-2">45.2<span className="text-2xl text-slate-500">%</span></div>
          <div className="flex items-center text-emerald-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 shadow-[0_0_5px_#34d399]"></span>
            Healthy
          </div>
        </div>
        
        <div className="bg-[#0a0f1c] border border-amber-900/40 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl"></div>
          <h3 className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">FPGA Utilization</h3>
          <div className="text-4xl font-bold text-white mb-2">78.5<span className="text-2xl text-slate-500">%</span></div>
          <div className="flex items-center text-amber-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400 mr-2 shadow-[0_0_5px_#fbbf24]"></span>
            High Load
          </div>
        </div>
        
        <div className="bg-[#0a0f1c] border border-emerald-900/40 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
          <h3 className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">Memory Usage</h3>
          <div className="text-4xl font-bold text-white mb-2">64.1<span className="text-2xl text-slate-500">%</span></div>
          <div className="flex items-center text-emerald-400 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 shadow-[0_0_5px_#34d399]"></span>
            Healthy
          </div>
        </div>
      </div>

      <div className="bg-[#0a0f1c] border border-sky-900/30 rounded-xl p-6 h-[400px] shadow-[0_4px_20px_rgba(0,0,0,0.2)] flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-white">Resource Utilization Trends</h3>
          <div className="flex space-x-4 text-sm">
            <div className="flex items-center"><span className="w-3 h-3 rounded bg-sky-400 mr-2"></span><span className="text-slate-300">CPU</span></div>
            <div className="flex items-center"><span className="w-3 h-3 rounded bg-amber-400 mr-2"></span><span className="text-slate-300">FPGA</span></div>
            <div className="flex items-center"><span className="w-3 h-3 rounded bg-emerald-400 mr-2"></span><span className="text-slate-300">Memory</span></div>
          </div>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="#64748b" tick={{fill: '#94a3b8'}} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Line type="monotone" dataKey="cpu" stroke="#38bdf8" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#38bdf8', stroke: '#0f172a', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="fpga" stroke="#fbbf24" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#fbbf24', stroke: '#0f172a', strokeWidth: 2 }} />
              <Line type="monotone" dataKey="memory" stroke="#34d399" strokeWidth={2} dot={false} activeDot={{ r: 6, fill: '#34d399', stroke: '#0f172a', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
