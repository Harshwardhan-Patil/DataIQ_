
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, Filter, BarChart2, TrendingUp, Layers, Zap,
  ChevronDown, ChevronUp, Play, CheckCircle, RefreshCw, Sliders
} from 'lucide-react';

// Enhanced ActionCard with expansion
export default function ActionCard({ card, isExpanded, onToggle, stepStatus, onExecute, onPreview, onDownload }) {
  const Icon = card.icon;
  const [selectedAction, setSelectedAction] = useState(card.options?.actions?.[0] || '');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [settings, setSettings] = useState(card.options?.settings || {});

  const colorClasses = {
    blue: 'from-blue-500 to-blue-600 hover:shadow-blue-200',
    indigo: 'from-indigo-500 to-indigo-600 hover:shadow-indigo-200',
    purple: 'from-purple-500 to-purple-600 hover:shadow-purple-200'
  };

  const handleFilterToggle = (filter) => {
    setSelectedFilters(prev => 
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleExecute = async () => {
    if (onExecute) {
      await onExecute({ stepId: card.key, action: selectedAction, filters: selectedFilters, settings });
    }
  };
  const handlePreview = async () => {
    if (onPreview) {
      await onPreview({ stepId: card.key, action: selectedAction, filters: selectedFilters, settings });
    }
  };
  const handleDownload = async () => {
    if (onDownload) {
      await onDownload();
    }
  };

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        layout: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.3, delay: card.delay || 0 },
        y: { duration: 0.3, delay: card.delay || 0 }
      }}
      className={`group bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 hover:border-blue-300 transition-all duration-500 ${
        isExpanded 
          ? 'md:col-span-2 xl:col-span-3 shadow-xl border-blue-400' 
          : 'hover:shadow-xl hover:-translate-y-2'
      }`}
    >
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 bg-gradient-to-r ${colorClasses[card.color]} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
          
          <div className="flex items-center space-x-2">
            {stepStatus === 'done' && (
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
            )}
            {stepStatus === 'running' && (
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                <RefreshCw className="w-4 h-4 text-white animate-spin" />
              </div>
            )}
            <button 
              onClick={onToggle}
              className="p-2 rounded-lg hover:bg-blue-50 transition-colors"
            >
              {isExpanded ? (
                <ChevronUp className="w-5 h-5 text-slate-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Title and Description */}
        <div className="cursor-pointer" onClick={onToggle}>
          <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-700 transition-colors">
            {card.title}
          </h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            {card.description}
          </p>
        </div>

        {/* Collapsed State Footer */}
        {!isExpanded && (
          <div className="flex items-center justify-between">
            <div 
              className="flex items-center text-blue-600 font-semibold cursor-pointer hover:text-blue-700 transition-colors"
              onClick={onToggle}
            >
              <span>Configure & Run</span>
              <Play className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-slate-500">
                {card.options?.actions?.length || 0} actions
              </span>
              <Sliders className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        )}

        {/* Expanded State - Processing Panel */}
        <AnimatePresence>
          {isExpanded && card.options && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 pt-6 border-t border-slate-200"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Actions */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Play className="w-4 h-4 text-blue-600" />
                    </div>
                    <h4 className="font-semibold text-slate-800">Actions</h4>
                  </div>
                  <div className="space-y-2">
                    {card.options.actions?.map((action, idx) => (
                      <label key={idx} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                        <input
                          type="radio"
                          name={`action-${card.id}`}
                          checked={selectedAction === action}
                          onChange={() => setSelectedAction(action)}
                          className="w-4 h-4 text-blue-600"
                        />
                        <span className="text-sm text-slate-700">{action}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Filters */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <Filter className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h4 className="font-semibold text-slate-800">Filters</h4>
                  </div>
                  <div className="space-y-2">
                    {card.options.filters?.map((filter, idx) => (
                      <label key={idx} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFilters.includes(filter)}
                          onChange={() => handleFilterToggle(filter)}
                          className="w-4 h-4 text-indigo-600 rounded"
                        />
                        <span className="text-sm text-slate-700">{filter}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Settings */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Sliders className="w-4 h-4 text-purple-600" />
                    </div>
                    <h4 className="font-semibold text-slate-800">Settings</h4>
                  </div>
                  <div className="space-y-3">
                    {card.options.settings && Object.entries(card.options.settings).map(([key, value]) => (
                      <div key={key}>
                        <label className="block text-sm font-medium text-slate-700 mb-1 capitalize">
                          {key.replace(/_/g, ' ')}
                        </label>
                        {typeof value === 'boolean' ? (
                          <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={settings[key]}
                              onChange={(e) => handleSettingChange(key, e.target.checked)}
                              className="w-4 h-4 text-purple-600 rounded"
                            />
                            <span className="text-sm text-slate-600">Enable</span>
                          </label>
                        ) : typeof value === 'number' ? (
                          <input
                            type="number"
                            value={settings[key]}
                            onChange={(e) => handleSettingChange(key, parseFloat(e.target.value))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        ) : (
                          <input
                            type="text"
                            value={settings[key]}
                            onChange={(e) => handleSettingChange(key, e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200">
                <div className="text-sm text-slate-500">
                  Action: <span className="font-medium text-slate-700">{selectedAction || 'None'}</span>
                  {selectedFilters.length > 0 && (
                    <span className="ml-3">
                      Filters: <span className="font-medium text-slate-700">{selectedFilters.length}</span>
                    </span>
                  )}
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={handleExecute}
                    disabled={stepStatus === 'running'}
                    className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Execute</span>
                  </button>
                  <button
                    onClick={handlePreview}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all duration-300"
                  >
                    Preview
                  </button>
                  <button
                    onClick={handleDownload}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all duration-300"
                  >
                    Download
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gradient Overlay */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10 pointer-events-none ${
          isExpanded ? 'opacity-10' : ''
        }`} />
      </div>
    </motion.div>
  );
}