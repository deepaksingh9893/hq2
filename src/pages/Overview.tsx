import { motion } from 'motion/react';
import { Cpu, Server, Zap } from 'lucide-react';

export function Overview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <header className="border-b border-slate-800/50 pb-6">
        <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">HQ1 Platform Architecture</h2>
        <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
          A high-performance compute system integrating AMD CPU, FPGA acceleration, GPU support, storage, monitoring, and application libraries. Designed for development, deployment, monitoring, and debugging of accelerated applications.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0a0f1c] border border-slate-800/80 rounded-xl p-8 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 rounded-full blur-3xl"></div>
          <div className="flex items-center space-x-4 mb-8 relative z-10">
            <div className="p-3 bg-sky-500/10 rounded-xl border border-sky-500/20">
              <Cpu className="text-sky-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white leading-tight">Hardware<br/>Requirements</h3>
          </div>
          <ul className="space-y-5 text-slate-300 relative z-10">
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">AMD 64-core CPU</strong> with UEFI-<br/>based boot</span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">Linux (x.x)</strong> operating system</span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">4 HQ1 H/W</strong> modules</span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">FPGA & GPU</strong> acceleration</span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed">Support for <strong className="text-white">4 PCIe devices</strong></span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">SATA drive</strong> support</span></li>
          </ul>
        </div>

        <div className="bg-[#0a0f1c] border border-slate-800/80 rounded-xl p-8 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl"></div>
          <div className="flex items-center space-x-4 mb-8 relative z-10">
            <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <Server className="text-emerald-400" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white leading-tight">System Software</h3>
          </div>
          <ul className="space-y-5 text-slate-300 relative z-10">
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed">Customizable <strong className="text-white">UEFI image</strong></span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">FPGA bitfile</strong> and firmware<br/>management</span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">CLI utility</strong> for configuration and<br/>control</span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed"><strong className="text-white">FPGA & GPU drivers</strong></span></li>
            <li className="flex items-start"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-4 mt-2.5"></span> <span className="leading-relaxed">Required <strong className="text-white">PCIe device drivers</strong></span></li>
          </ul>
        </div>
      </div>

      <div className="bg-[#0a0f1c] border border-slate-800/80 rounded-xl p-6 shadow-lg">
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <Zap className="text-indigo-400 mr-3" size={20} />
          Platform Capabilities
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {['Development', 'Deployment', 'Monitoring', 'Debugging'].map((cap) => (
            <div key={cap} className="bg-slate-900/80 border border-slate-700/50 rounded-lg p-4 text-center hover:bg-slate-800 transition-colors cursor-default">
              <span className="text-slate-300 font-medium tracking-wide">{cap}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
