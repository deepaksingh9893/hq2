import { motion } from 'motion/react';
import { CheckCircle2, Package } from 'lucide-react';

export function Deliverables() {
  const items = [
    'UEFI image',
    'FPGA bitfile and firmware',
    'Device drivers',
    'CLI utility',
    'Monitoring plugins',
    'Application libraries (pip packages)',
    'Docker containers',
    'Demo applications (GitHub)',
    'Documentation'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <header className="border-b border-sky-900/30 pb-6">
        <h2 className="text-4xl font-bold text-white mb-3 tracking-tight flex items-center">
          <Package className="mr-4 text-sky-400" size={36} />
          Deliverables
        </h2>
        <p className="text-slate-400 text-lg max-w-3xl leading-relaxed">
          The complete software and firmware package shipped to customers, ensuring a seamless deployment and development experience.
        </p>
      </header>

      <div className="bg-[#0a0f1c] border border-sky-900/40 rounded-xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.2)] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/5 rounded-full blur-3xl"></div>
        
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 relative z-10">
          {items.map((item, index) => (
            <motion.li 
              key={index} 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4 bg-slate-900/50 p-4 rounded-lg border border-slate-800/50 hover:border-sky-500/30 transition-colors"
            >
              <div className="bg-sky-500/10 p-1.5 rounded-full">
                <CheckCircle2 className="text-sky-400" size={24} />
              </div>
              <span className="text-slate-200 text-lg font-medium">{item}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
