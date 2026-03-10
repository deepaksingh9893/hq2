import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';

const chartData = [
  { name: 'Perplexity', SparseGPT: 0.9, Wanda: 0.85, qsTACL: 0.8, HellaSwag: 0.7, Speedup: 0.6 },
  { name: 'MLLU', SparseGPT: 0.85, Wanda: 0.86, qsTACL: 0.85, HellaSwag: 0.8, Speedup: 0.75 },
  { name: 'HellaSwag', SparseGPT: 0.9, Wanda: 0.88, qsTACL: 0.9, HellaSwag: 0.8, Speedup: 0.65 },
  { name: 'Speedup', SparseGPT: 0.9, Wanda: 0.9, qsTACL: 0.9, HellaSwag: 0.82, Speedup: 0.78 },
];

export function QsTACL() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full h-[80vh] min-h-[600px] bg-[#0b1120] rounded-xl border-2 border-sky-500/30 shadow-[0_0_30px_rgba(14,165,233,0.15)] overflow-hidden flex flex-col font-sans text-slate-200"
    >
      {/* Top Bar */}
      <div className="h-12 bg-gradient-to-b from-slate-800 to-slate-900 border-b border-sky-500/30 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-sky-500/20 border border-sky-400 rounded-md flex items-center justify-center shadow-[0_0_10px_rgba(14,165,233,0.3)]">
            <div className="w-4 h-4 bg-sky-400 rounded-sm"></div>
          </div>
          <div className="flex space-x-1.5">
            <div className="w-10 h-1.5 bg-sky-500/50 rounded-full"></div>
            <div className="w-5 h-1.5 bg-sky-500/50 rounded-full"></div>
          </div>
        </div>
        <h1 className="text-xl font-bold text-white tracking-[0.2em] drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">qsTACL</h1>
        <div className="flex space-x-2.5">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-amber-500 shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]"></div>
          <div className="w-3.5 h-3.5 rounded-full bg-sky-500 shadow-[0_0_5px_rgba(14,165,233,0.5)]"></div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        {/* Left Sidebar */}
        <div className="w-72 flex flex-col gap-4 shrink-0">
          <div className="bg-[#111827] border border-sky-500/20 rounded-lg overflow-hidden shadow-lg">
            <div className="bg-slate-800/50 p-2.5 border-b border-sky-500/20 font-semibold text-sm text-center tracking-wide">Algorithm Selection</div>
            <div className="p-4 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sky-400 font-medium mb-3 bg-sky-900/20 p-2 rounded border border-sky-500/20">
                  <span className="flex items-center"><span className="mr-2 text-lg">✨</span> Sparsity</span>
                  <span>›</span>
                </div>
                <div className="space-y-3 pl-2 text-sm">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900" />
                    <span className="group-hover:text-white transition-colors">Wanda</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900" />
                    <span className="text-slate-400 group-hover:text-slate-300 transition-colors">Structured Sparsity</span>
                  </label>
                </div>
              </div>
              <div className="border-t border-slate-700/50 pt-4">
                <div className="flex items-center justify-between text-sky-400 font-medium mb-3 bg-sky-900/20 p-2 rounded border border-sky-500/20">
                  <span className="flex items-center"><span className="mr-2 text-lg">🔢</span> Quantization</span>
                  <span>›</span>
                </div>
                <div className="space-y-3 pl-2 text-sm">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900" />
                    <span className="group-hover:text-white transition-colors">RTN <span className="text-slate-500 italic text-xs ml-1">(Naive Rounding)</span></span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900" />
                    <span className="group-hover:text-white transition-colors">GPTQ <span className="text-slate-500 italic text-xs ml-1">(Post-Training Quantization)</span></span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#111827] border border-sky-500/20 rounded-lg overflow-hidden flex-1 shadow-lg flex flex-col">
            <div className="bg-slate-800/50 p-2.5 border-b border-sky-500/20 font-semibold text-sm text-center tracking-wide">Performance Evaluation</div>
            <div className="p-4 space-y-4 text-sm flex-1 flex flex-col">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Model:</span>
                <select className="bg-slate-800 border border-slate-600 rounded px-3 py-1.5 text-white focus:outline-none focus:border-sky-500">
                  <option>LLAMA-7B</option>
                </select>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Metric:</span>
                <div className="flex space-x-1 border border-slate-700 rounded p-0.5 bg-slate-800/50">
                  <button className="bg-slate-700 px-3 py-1 rounded text-white shadow-sm">Perplexity</button>
                  <button className="px-3 py-1 rounded text-slate-400 hover:text-slate-200">MLLU</button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Sparsity Level:</span>
                <div className="flex space-x-1 border border-slate-700 rounded p-0.5 bg-slate-800/50">
                  <button className="bg-slate-700 px-2 py-1 rounded text-white shadow-sm">30%</button>
                  <button className="px-2 py-1 rounded text-slate-400 hover:text-slate-200">50%</button>
                  <button className="px-2 py-1 rounded text-slate-400 hover:text-slate-200">70%</button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Random Seed:</span>
                <input type="text" value="42" className="bg-slate-800 border border-slate-600 rounded px-3 py-1.5 w-20 text-center text-white focus:outline-none focus:border-sky-500" readOnly />
              </div>
              
              <div className="mt-auto pt-4 space-y-3">
                <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-medium py-2.5 rounded shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all border border-emerald-400/50">
                  Run Benchmark
                </button>
                <button className="w-full bg-gradient-to-r from-sky-800 to-sky-700 hover:from-sky-700 hover:to-sky-600 text-white font-medium py-2.5 rounded shadow-[0_0_15px_rgba(14,165,233,0.2)] transition-all border border-sky-500/50">
                  Export Results
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Top Charts Area */}
          <div className="bg-[#111827] border border-sky-500/20 rounded-lg overflow-hidden flex-1 flex flex-col shadow-lg">
            <div className="flex border-b border-sky-500/20 bg-slate-800/30 overflow-x-auto">
              <button className="px-6 py-3 bg-sky-900/40 text-sky-400 border-b-2 border-sky-400 font-medium text-sm whitespace-nowrap">Benchmarks</button>
              <button className="px-6 py-3 text-slate-400 hover:text-slate-200 font-medium text-sm whitespace-nowrap transition-colors">Model Size</button>
              <button className="px-6 py-3 text-slate-400 hover:text-slate-200 font-medium text-sm whitespace-nowrap transition-colors">Efficiency</button>
              <button className="px-6 py-3 text-slate-400 hover:text-slate-200 font-medium text-sm whitespace-nowrap transition-colors">Execution Time</button>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-6 text-sm">
                <div className="flex items-center space-x-6">
                  <span className="text-slate-400 font-medium">Score: Slider</span>
                  <div className="flex items-center space-x-5">
                    <span className="flex items-center"><span className="w-3.5 h-3.5 rounded-full border-2 border-sky-400 mr-2"></span> Perplexity</span>
                    <span className="flex items-center"><span className="w-3.5 h-3.5 bg-amber-500 mr-2 rounded-sm"></span> MLLU</span>
                    <span className="flex items-center"><span className="w-3.5 h-3.5 bg-emerald-500 mr-2 rounded-sm"></span> HellaSwag</span>
                    <span className="flex items-center"><span className="w-3.5 h-3.5 bg-sky-500 mr-2 rounded-sm"></span> Speedup</span>
                  </div>
                </div>
                <div className="w-64 h-1.5 bg-slate-700 rounded-full relative">
                  <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-sky-400 rounded-full shadow-[0_0_8px_#38bdf8] cursor-pointer"></div>
                  <div className="absolute top-1/2 left-0 -translate-y-1/2 w-1/2 h-1.5 bg-sky-500/50 rounded-l-full"></div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-4 tracking-wide">Methods Comparison</h3>
              <div className="flex-1 min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#cbd5e1', fontSize: 13}} axisLine={false} tickLine={false} dy={10} />
                    <YAxis stroke="#64748b" tick={{fill: '#cbd5e1', fontSize: 12}} axisLine={false} tickLine={false} domain={[0, 1]} ticks={[0, 0.25, 0.5, 0.75, 1.0]} dx={-10} />
                    <RechartsTooltip cursor={{fill: '#1e293b', opacity: 0.4}} contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px'}} />
                    <Bar dataKey="SparseGPT" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={24} />
                    <Bar dataKey="Wanda" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={24} />
                    <Bar dataKey="qsTACL" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} />
                    <Bar dataKey="HellaSwag" fill="#6ee7b7" radius={[4, 4, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Bottom Tables Area */}
          <div className="bg-[#111827] border border-sky-500/20 rounded-lg overflow-hidden shadow-lg shrink-0">
            <div className="p-3 border-b border-sky-500/20 flex items-center space-x-6 text-sm bg-slate-800/30">
              <span className="font-semibold text-slate-300">Method:</span>
              <label className="flex items-center space-x-2 cursor-pointer group"><input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500" /> <span className="group-hover:text-white transition-colors">SparseGPT</span></label>
              <label className="flex items-center space-x-2 cursor-pointer group"><input type="checkbox" className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500" /> <span className="group-hover:text-white transition-colors">Wanda</span></label>
              <label className="flex items-center space-x-2 cursor-pointer group"><input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-sky-500 focus:ring-sky-500" /> <span className="text-sky-400 font-medium">qsTACL</span></label>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="text-xs text-slate-400 bg-slate-800/50 uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3 font-medium"></th>
                    <th className="px-6 py-3 font-medium text-right">Sparsity</th>
                    <th className="px-6 py-3 font-medium text-right">Perplexity</th>
                    <th className="px-6 py-3 font-medium text-right">MLLU</th>
                    <th className="px-6 py-3 font-medium text-right">HellaSwag</th>
                    <th className="px-6 py-3 font-medium text-right">Speedup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  <tr className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-3 font-medium text-slate-300">SparseGPT</td>
                    <td className="px-6 py-3 text-right text-slate-300">2.4</td>
                    <td className="px-6 py-3 text-right text-slate-300">6.9</td>
                    <td className="px-6 py-3 text-right text-slate-300">69.5</td>
                    <td className="px-6 py-3 text-right text-slate-300">76.2</td>
                    <td className="px-6 py-3 text-right font-medium text-white">1.5 x</td>
                  </tr>
                  <tr className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-3 font-medium text-slate-300">Wanda</td>
                    <td className="px-6 py-3 text-right text-slate-300">4:8</td>
                    <td className="px-6 py-3 text-right text-slate-300">6.8</td>
                    <td className="px-6 py-3 text-right text-slate-300">69.3</td>
                    <td className="px-6 py-3 text-right text-slate-300">76.1</td>
                    <td className="px-6 py-3 text-right font-medium text-white">1.4 x</td>
                  </tr>
                  <tr className="bg-sky-900/20 border-l-4 border-sky-400">
                    <td className="px-6 py-3 font-bold text-sky-400">qsTACL</td>
                    <td className="px-6 py-3 text-right text-slate-300">2.4</td>
                    <td className="px-6 py-3 text-right text-slate-300">6.7</td>
                    <td className="px-6 py-3 text-right text-slate-300">70.1</td>
                    <td className="px-6 py-3 text-right text-slate-300">76.5</td>
                    <td className="px-6 py-3 text-right text-amber-400 font-bold">1.6 x</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-72 flex flex-col gap-4 shrink-0">
          <div className="bg-[#111827] border border-sky-500/20 rounded-lg overflow-hidden flex-1 shadow-lg flex flex-col">
            <div className="bg-slate-800/50 p-2.5 border-b border-sky-500/20 font-semibold text-sm text-center tracking-wide">Benchmark Results</div>
            
            <div className="p-4 space-y-5 text-sm flex-1 overflow-y-auto">
              <div>
                <h4 className="font-semibold text-slate-200 mb-3 bg-slate-800/50 p-1.5 rounded text-center">Model Details</h4>
                <div className="space-y-2 text-slate-400 px-1">
                  <div className="flex justify-between items-center"><span>Pruning Method:</span> <span className="text-white font-medium">SparseGPT</span></div>
                  <div className="flex justify-between items-center"><span>Quantization:</span> <span className="text-white font-medium">RTN 4-bit</span></div>
                  <div className="flex justify-between items-center"><span>KV Cache Reduction:</span> <span className="text-white font-medium">TACLE 50%</span></div>
                </div>
              </div>
              
              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="font-semibold text-slate-200 mb-3 bg-slate-800/50 p-1.5 rounded text-center">Pruning Statistics & Metrics</h4>
                <div className="space-y-2 text-slate-400 px-1">
                  <div className="flex justify-between items-center"><span>Total Sparsity:</span> <span className="text-white font-medium">50%</span></div>
                  <div className="flex justify-between items-center"><span>Perplexity:</span> <span className="text-white font-medium">6.9</span></div>
                  <div className="flex justify-between items-center"><span>MMLU:</span> <span className="text-white font-medium">69.5%</span></div>
                </div>
              </div>

              <div className="border-t border-slate-700/50 pt-4">
                <h4 className="font-semibold text-slate-200 mb-3 bg-slate-800/50 p-1.5 rounded text-center">Hardware Efficiency</h4>
                <div className="space-y-2 text-slate-400 px-1">
                  <div className="flex justify-between items-center"><span>Speedup:</span> <span className="text-white font-medium">1.5 x</span></div>
                  <div className="flex justify-between items-center"><span>Inference Latency:</span> <span className="text-white font-medium">55 ms</span></div>
                  <div className="flex justify-between items-center"><span>Throughput:</span> <span className="text-white font-medium">200 tokens/s</span></div>
                  <div className="flex justify-between items-center"><span>Memory Savings:</span> <span className="text-white font-medium">1.9 x</span></div>
                </div>
              </div>

              <div className="border-t border-slate-700/50 pt-4 mt-auto">
                <h4 className="font-semibold text-slate-200 mb-3 bg-slate-800/50 p-1.5 rounded text-center">Method Settings</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="text-slate-500 border-b border-slate-700/50">
                      <tr>
                        <th className="font-medium pb-2">Method</th>
                        <th className="font-medium pb-2">Sparsity</th>
                        <th className="font-medium pb-2 text-center">Perplexity</th>
                        <th className="font-medium pb-2 text-center">MLLU</th>
                        <th className="font-medium pb-2 text-center">HellaSwag</th>
                        <th className="font-medium pb-2 text-right">Speedup</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-300 divide-y divide-slate-800/50">
                      <tr>
                        <td className="py-2 font-medium">SparseGPT</td>
                        <td className="py-2">2.4</td>
                        <td className="py-2 text-center">2.4</td>
                        <td className="py-2 text-center text-emerald-400 font-bold">✓</td>
                        <td className="py-2 text-center">RTN</td>
                        <td className="py-2 text-right">1.5 x</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-medium">Wanda</td>
                        <td className="py-2">4:3</td>
                        <td className="py-2 text-center">4.8</td>
                        <td className="py-2 text-center text-emerald-400 font-bold">✓</td>
                        <td className="py-2 text-center">RTN</td>
                        <td className="py-2 text-right">1.4 x</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-bold text-sky-400">qsTACL</td>
                        <td className="py-2">2.4</td>
                        <td className="py-2 text-center">6.7</td>
                        <td className="py-2 text-center text-emerald-400 font-bold">✓</td>
                        <td className="py-2 text-center">50%</td>
                        <td className="py-2 text-right font-medium">1.6 x</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
