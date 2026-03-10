import { LayoutGrid, Activity, Layers, Cpu, Package, Play, Download } from 'lucide-react';
import { generatePptx } from '../utils/generatePptx';

export function Sidebar({ activeTab, setActiveTab, onPresent }: { activeTab: string, setActiveTab: (tab: string) => void, onPresent: () => void }) {
  const tabs = [
    { id: 'overview', label: 'Platform Overview', icon: LayoutGrid },
    { id: 'monitoring', label: 'System Monitoring', icon: Activity },
    { id: 'appstack', label: 'Application Stack', icon: Layers },
    { id: 'qstacl', label: 'qsTACL Demo', icon: Cpu },
    { id: 'deliverables', label: 'Deliverables', icon: Package },
  ];

  return (
    <div className="w-64 bg-[#050814] border-r border-slate-800/50 flex flex-col z-10">
      <div className="p-6 border-b border-slate-800/50">
        <div className="w-full h-8 bg-[#2b96ff] mb-2"></div>
        <p className="text-[10px] text-sky-700 uppercase tracking-widest font-bold">COMPUTE SYSTEM</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-slate-900 text-sky-500 border border-sky-600/50'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-sky-500' : 'text-slate-500'} />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800/50 space-y-3">
        <button
          onClick={onPresent}
          className="w-full flex items-center justify-center space-x-2 bg-[#2b96ff] hover:bg-blue-500 text-white py-2.5 rounded-lg font-medium transition-all duration-300"
        >
          <Play size={18} fill="currentColor" />
          <span>Present Deck</span>
        </button>
        <button
          onClick={() => generatePptx()}
          className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 rounded-lg font-medium border border-slate-700 transition-all duration-300"
        >
          <Download size={18} />
          <span>Download .pptx</span>
        </button>
      </div>
    </div>
  );
}
