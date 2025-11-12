import { motion } from 'framer-motion';
import ActionCard from './ActionCard.jsx';
import { useMemo, useState } from 'react';

const TABS = [
  { id: 'cleaning', name: '🧹 Data Cleaning' },
  { id: 'preparation', name: '🔬 Feature Preparation' },
  { id: 'analysis', name: '📊 Business Analysis' },
];

export default function ProcessingPanel({ steps = [] }) {
  const [expandedCard, setExpandedCard] = useState(null);
  const [processingSteps, setProcessingSteps] = useState({});
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  const handleToggle = (cardId) => {
    setExpandedCard(prev => prev === cardId ? null : cardId);
  };

  const filteredSteps = useMemo(() => steps.filter(s => s.category === activeTab), [steps, activeTab]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Data Processing Pipeline</h1>
          <p className="text-slate-600">Configure and execute data transformation steps</p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-2 border-b border-slate-200">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-semibold text-sm transition-colors ${activeTab === tab.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSteps.map((card) => (
            <ActionCard
              key={card.key}
              card={card}
              isExpanded={expandedCard === card.key}
              onToggle={() => handleToggle(card.key)}
              stepStatus={processingSteps[card.key]?.status}
              onExecute={card.onRun}
              onPreview={card.onPreview}
              onDownload={card.onDownload}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
