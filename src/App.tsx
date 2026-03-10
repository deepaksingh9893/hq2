import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Overview } from './pages/Overview';
import { Monitoring } from './pages/Monitoring';
import { AppStack } from './pages/AppStack';
import { QsTACL } from './pages/QsTACL';
import { Deliverables } from './pages/Deliverables';
import { Presentation } from './components/Presentation';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isPresenting, setIsPresenting] = useState(false);

  if (isPresenting) {
    return <Presentation onClose={() => setIsPresenting(false)} />;
  }

  return (
    <div className="flex h-screen bg-[#050814] text-slate-300 font-sans overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onPresent={() => setIsPresenting(true)} />
      <main className="flex-1 overflow-y-auto p-8">
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'monitoring' && <Monitoring />}
        {activeTab === 'appstack' && <AppStack />}
        {activeTab === 'qstacl' && <QsTACL />}
        {activeTab === 'deliverables' && <Deliverables />}
      </main>
    </div>
  );
}
