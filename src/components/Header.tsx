import React from 'react';
import { TabType } from '../types';
import { 
  Palette as PaletteIcon, 
  Paintbrush, 
  LayoutGrid, 
  Image as ImageIcon, 
  Sparkles, 
  Maximize2,
  Minimize2,
  Zap
} from 'lucide-react';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  zenMode: boolean;
  setZenMode: (zen: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  zenMode,
  setZenMode,
}) => {
  if (zenMode) {
    return (
      <button
        id="btn-exit-zen-mode"
        onClick={() => setZenMode(false)}
        className="fixed top-4 right-4 z-50 p-2.5 bg-slate-900/80 hover:bg-slate-800 text-slate-200 backdrop-blur-md rounded-full border border-slate-700/60 shadow-xl transition-all flex items-center gap-2 px-4 text-xs font-medium tracking-wide"
        title="Exit Zen Fullscreen Mode"
      >
        <Minimize2 className="w-4 h-4 text-cyan-400" />
        <span>Exit Zen Studio</span>
      </button>
    );
  }

  const tabs = [
    { id: 'studio' as TabType, label: 'Art Canvas', icon: Paintbrush },
    { id: 'palette' as TabType, label: 'Palette Studio', icon: PaletteIcon },
    { id: 'design-system' as TabType, label: 'Design System', icon: LayoutGrid },
    { id: 'gallery' as TabType, label: 'Gallery', icon: ImageIcon },
    { id: 'ai-inspirator' as TabType, label: 'AI Inspirator', icon: Sparkles },
  ];

  return (
    <header id="app-header" className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-pink-500 p-[1.5px] shadow-lg shadow-indigo-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Zap className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
            </div>
          </div>
          <div>
            <h1 className="text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 tracking-tight flex items-center gap-2">
              Aura Artistry
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 uppercase tracking-wider">
                v2.5
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">Digital Art Studio & Design System</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-2xl border border-slate-800/80 shadow-inner">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-500/20 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            id="btn-zen-mode"
            onClick={() => setZenMode(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-medium transition-colors"
            title="Enter Zen Fullscreen Mode"
          >
            <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Zen Mode</span>
          </button>
        </div>
      </div>
    </header>
  );
};
