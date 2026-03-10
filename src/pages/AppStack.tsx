import { motion } from 'motion/react';
import { Box, Code, Terminal, Github, Layers } from 'lucide-react';

export function AppStack() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-8"
    >
      <header className="border-b border-sky-900/30 pb-6">
        <h2 className="text-4xl font-bold text-white mb-3 tracking-tight flex items-center">
          <Layers className="mr-4 text-sky-400" size={36} />
          Application Environment
        </h2>
        <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
          Libraries, containers, and development tools for accelerated applications. Distributed via pip and Docker Hub.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0a0f1c] border border-indigo-900/40 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
          <div className="absolute -left-4 -top-4 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="flex items-center space-x-3 mb-6 relative z-10">
            <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20">
              <Code className="text-indigo-400" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white">Libraries (via pip)</h3>
          </div>
          <div className="space-y-4 relative z-10">
            <div className="bg-slate-900/80 p-5 rounded-lg border border-indigo-500/20 hover:border-indigo-500/40 transition-colors group">
              <div className="font-semibold text-white text-lg group-hover:text-indigo-300 transition-colors">QTACL</div>
              <div className="text-sm text-slate-400 mt-1">Quantum/Tensor Acceleration Library</div>
            </div>
            <div className="bg-slate-900/80 p-5 rounded-lg border border-indigo-500/20 hover:border-indigo-500/40 transition-colors group">
              <div className="font-semibold text-white text-lg group-hover:text-indigo-300 transition-colors">QSDK</div>
              <div className="text-sm text-slate-400 mt-1">Software Development Kit</div>
            </div>
            <div className="bg-slate-900/80 p-5 rounded-lg border border-indigo-500/20 hover:border-indigo-500/40 transition-colors group">
              <div className="font-semibold text-white text-lg group-hover:text-indigo-300 transition-colors">QFold & Finance Module</div>
              <div className="text-sm text-slate-400 mt-1">Domain-specific acceleration modules</div>
            </div>
            <div className="bg-slate-900/80 p-5 rounded-lg border border-indigo-500/20 hover:border-indigo-500/40 transition-colors group">
              <div className="font-semibold text-white text-lg group-hover:text-indigo-300 transition-colors">HQLib</div>
              <div className="text-sm text-slate-400 mt-1">Runtime and pre-drivers</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#0a0f1c] border border-sky-900/40 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl"></div>
            <div className="flex items-center space-x-3 mb-6 relative z-10">
              <div className="p-2 bg-sky-500/10 rounded-lg border border-sky-500/20">
                <Box className="text-sky-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white">Containers & Demos</h3>
            </div>
            <ul className="space-y-4 text-slate-300 relative z-10">
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#0ea5e9]"></span> <span>Provide <strong className="text-white">Docker images</strong> via Docker Hub</span></li>
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#0ea5e9]"></span> <span><strong className="text-white">Preconfigured runtime</strong> environments for applications</span></li>
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#0ea5e9]"></span> <span>Example applications demonstrating platform usage (Accessible via <strong className="text-white">HTTP</strong>)</span></li>
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-sky-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#0ea5e9]"></span> <span>Source hosted on <strong className="text-white">GitHub</strong></span></li>
            </ul>
          </div>

          <div className="bg-[#0a0f1c] border border-amber-900/40 rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl"></div>
            <div className="flex items-center space-x-3 mb-6 relative z-10">
              <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
                <Terminal className="text-amber-400" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white">Development Tools</h3>
            </div>
            <ul className="space-y-4 text-slate-300 relative z-10">
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#fbbf24]"></span> <span><strong className="text-white">Application profiling</strong> tools</span></li>
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#fbbf24]"></span> <span><strong className="text-white">Debugging</strong> utilities</span></li>
              <li className="flex items-start"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-3 mt-2 shadow-[0_0_5px_#fbbf24]"></span> <span><strong className="text-white">Performance analysis</strong> suite</span></li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
