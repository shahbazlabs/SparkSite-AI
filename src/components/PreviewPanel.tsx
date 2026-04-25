import React from 'react';
import { WebsiteCode } from '../types.ts';
import { Eye, Code, Terminal, Paintbrush, Download } from 'lucide-react';
import { cn } from '../lib/utils.ts';

interface PreviewPanelProps {
  code: WebsiteCode | null;
  activeTab: 'preview' | 'html' | 'css' | 'js';
  onTabChange: (tab: 'preview' | 'html' | 'css' | 'js') => void;
  onDownload: () => void;
  onDeploy: () => void;
}

export default function PreviewPanel({ code, activeTab, onTabChange, onDownload, onDeploy }: PreviewPanelProps) {
  const generatePreviewHtml = () => {
    if (!code) return '';
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><style>${code.css}</style></head><body>${code.html}<script>${code.js}</script></body></html>`;
  };

  const tabs = [
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'html', label: 'HTML', icon: Code },
    { id: 'css', label: 'CSS', icon: Paintbrush },
    { id: 'js', label: 'JS', icon: Terminal },
  ] as const;

  return (
    <div className="flex flex-col h-full bg-[#F8F9FA] dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800">
      <header className="h-16 border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-[#11141b] flex items-center justify-between px-6">
        <div className="flex items-center gap-1 bg-gray-100 dark:bg-slate-800 p-1 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "px-4 py-1.5 text-xs font-medium transition-all rounded-md",
                activeTab === tab.id
                  ? "bg-white dark:bg-slate-700 shadow-sm text-gray-900 dark:text-white"
                  : "text-gray-500 hover:text-gray-900 dark:hover:text-gray-300"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onDownload}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-slate-700 rounded-lg text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors"
          >
            <Download size={14} /> Download
          </button>
          <button
            onClick={onDeploy}
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg text-xs font-bold shadow-lg shadow-black/10 hover:opacity-90 active:scale-95 transition-all"
          >
             Deploy Site
          </button>
        </div>
      </header>

      <div className="flex-1 p-8 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full bg-white dark:bg-slate-950 rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden border border-gray-200 dark:border-slate-800 relative">
          {!code ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 border-2 border-dashed border-gray-200 dark:border-slate-700 rounded-full flex items-center justify-center mb-4">
                <Eye className="text-gray-300" size={24} />
              </div>
              <p className="text-sm font-medium text-gray-400">Generation engine idle...</p>
            </div>
          ) : activeTab === 'preview' ? (
            <iframe
              srcDoc={generatePreviewHtml()}
              title="Preview"
              className="w-full h-full border-none"
              sandbox="allow-scripts allow-modals"
            />
          ) : (
            <div className="h-full p-6 overflow-auto custom-scrollbar font-mono text-xs bg-[#111] text-gray-400">
              <pre className="whitespace-pre-wrap leading-relaxed">
                {activeTab === 'html' && code.html}
                {activeTab === 'css' && code.css}
                {activeTab === 'js' && code.js}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
