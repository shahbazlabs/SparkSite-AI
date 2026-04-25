import React from 'react';
import { Palette, RefreshCcw, Download, Globe, Sparkles } from 'lucide-react';
import { ThemeType } from '../types.ts';
import { cn } from '../lib/utils.ts';

interface SidebarProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
  onRegenerate: () => void;
  onDownload: () => void;
  onDeploy: () => void;
  isGenerating: boolean;
}

export default function Sidebar({
  currentTheme,
  onThemeChange,
  onRegenerate,
  onDownload,
  onDeploy,
  isGenerating,
}: SidebarProps) {
  const themes = [
    { id: ThemeType.DARK, label: 'Dark', icon: '🌑' },
    { id: ThemeType.LIGHT, label: 'Light', icon: '☀️' },
    { id: ThemeType.MODERN, label: 'Modern', icon: '✨' },
  ];

  return (
    <aside className="w-16 md:w-64 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-slate-900 overflow-y-auto custom-scrollbar">
      <div className="p-4 md:p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
          <Sparkles size={24} />
        </div>
        <span className="hidden md:block font-bold text-xl tracking-tight text-slate-900 dark:text-white">SparkSite AI</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-8">
        <div>
          <h3 className="hidden md:block text-xs font-semibold text-slate-400 uppercase tracking-widest px-2 mb-4">Aesthetics</h3>
          <div className="space-y-1">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => onThemeChange(theme.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all text-sm font-medium",
                  currentTheme === theme.id
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                )}
              >
                <span className="text-lg">{theme.icon}</span>
                <span className="hidden md:block">{theme.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="hidden md:block text-xs font-semibold text-slate-400 uppercase tracking-widest px-2 mb-4">Operations</h3>
          <div className="space-y-1">
            <button
              onClick={onRegenerate}
              disabled={isGenerating}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm font-medium disabled:opacity-50"
            >
              <RefreshCcw size={18} className={cn(isGenerating && "animate-spin")} />
              <span className="hidden md:block">Redesign</span>
            </button>
            <button
              onClick={onDownload}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-sm font-medium"
            >
              <Download size={18} />
              <span className="hidden md:block">Export ZIP</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={onDeploy}
          className="w-full bg-slate-900 dark:bg-blue-600 text-white rounded-xl py-3 px-4 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/10 active:scale-[0.98]"
        >
          <Globe size={18} />
          <span className="hidden md:block">Launch Site</span>
        </button>
      </div>
    </aside>
  );
}
