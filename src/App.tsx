import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar.tsx';
import ChatPanel from './components/ChatPanel.tsx';
import PreviewPanel from './components/PreviewPanel.tsx';
import { AppState, ThemeType, ChatMessage, WebsiteCode } from './types.ts';
import { generateWebsite } from './services/geminiService.ts';
import JSZip from 'jszip';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [state, setState] = useState<AppState>({
    messages: [],
    currentCode: null,
    activeTab: 'preview',
    isGenerating: false,
    theme: ThemeType.LIGHT, // Default to light for Clean Minimalism
  });

  const [deployStatus, setDeployStatus] = useState<'none' | 'processing' | 'success' | 'error'>('none');

  useEffect(() => {
    if (state.messages.length === 0) {
      setTimeout(() => {
        setState(prev => ({
          ...prev,
          messages: [{
            role: 'assistant',
            content: "Hi! I'm your AI assistant. Describe your vision and I'll generate the code and preview instantly.",
            timestamp: Date.now()
          }]
        }));
      }, 500);
    }
  }, []);

  const handleSendMessage = async (text: string) => {
    const userMsg: ChatMessage = { role: 'user', content: text, timestamp: Date.now() };
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMsg],
      isGenerating: true
    }));

    try {
      const code = await generateWebsite(text, state.theme);
      const assistantMsg: ChatMessage = {
        role: 'assistant',
        content: `I've generated your website! You can see the preview and code in the explorer.`,
        code,
        timestamp: Date.now()
      };
      
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, assistantMsg],
        currentCode: code,
        isGenerating: false,
        activeTab: 'preview'
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        messages: [...prev.messages, {
          role: 'assistant',
          content: "I'm sorry, I hit a snag while generating that. Could you try rephrasing?",
          timestamp: Date.now()
        }],
        isGenerating: false
      }));
    }
  };

  const handleThemeChange = (theme: ThemeType) => {
    setState(prev => ({ ...prev, theme }));
  };

  const handleRegenerate = () => {
    const lastUserMsq = [...state.messages].reverse().find(m => m.role === 'user');
    if (lastUserMsq) {
      handleSendMessage(lastUserMsq.content);
    }
  };

  const handleDownload = async () => {
    if (!state.currentCode) return;
    const zip = new JSZip();
    const { html, css, js } = state.currentCode;
    zip.file("index.html", `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="stylesheet" href="style.css"></head><body>${html}<script src="script.js"></script></body></html>`);
    zip.file("style.css", css);
    zip.file("script.js", js);
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement('a');
    a.href = url;
    a.download = "sparksite-project.zip";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeploy = () => {
    if (!state.currentCode) return;
    setDeployStatus('processing');
    
    // Simulate check for Vercel integration
    setTimeout(() => {
      setDeployStatus('success');
      // No more auto-reset to 'none' here so user can read the instructions
    }, 2000);
  };

  return (
    <div className={state.theme === ThemeType.DARK ? 'dark' : ''}>
      <div className="flex h-screen w-full bg-[#F8F9FA] dark:bg-[#0b0e14] text-[#1A1A1A] dark:text-slate-100 font-sans overflow-hidden transition-colors duration-300">
        <Sidebar
          currentTheme={state.theme}
          onThemeChange={handleThemeChange}
          onRegenerate={handleRegenerate}
          onDownload={handleDownload}
          onDeploy={handleDeploy}
          isGenerating={state.isGenerating}
        />
        
        <main className="flex-1 flex overflow-hidden">
          <section className="w-80 flex-shrink-0 bg-white dark:bg-[#11141b] border-r border-gray-200 dark:border-slate-800 flex flex-col">
            <ChatPanel
              messages={state.messages}
              onSendMessage={handleSendMessage}
              isGenerating={state.isGenerating}
            />
          </section>
          
          <section className="flex-1 min-w-0 flex flex-col">
            <PreviewPanel
              code={state.currentCode}
              activeTab={state.activeTab}
              onTabChange={(tab) => setState(prev => ({ ...prev, activeTab: tab }))}
              onDownload={handleDownload}
              onDeploy={handleDeploy}
            />
          </section>
        </main>

        <AnimatePresence>
          {deployStatus !== 'none' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white dark:bg-[#1e222b] rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-gray-200 dark:border-slate-700 text-center"
              >
                {deployStatus === 'processing' && (
                  <>
                    <Globe className="mx-auto mb-6 text-indigo-600 animate-pulse" size={48} />
                    <h2 className="text-xl font-bold mb-2">Preparing Project...</h2>
                    <p className="text-sm text-gray-500 mb-6">Structuring files for Vercel deployment.</p>
                    <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} className="bg-indigo-600 h-full" />
                    </div>
                  </>
                )}
                {deployStatus === 'success' && (
                  <>
                    <Globe className="mx-auto mb-6 text-indigo-600" size={48} />
                    <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Ready for Vercel</h2>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                      Your project is ready to be launched. No direct integration detected.
                    </p>
                    <div className="text-left bg-gray-50 dark:bg-slate-900/50 p-4 rounded-xl mb-6 border border-gray-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-gray-400 uppercase mb-2">Instructions:</p>
                      <ul className="text-xs space-y-2 text-gray-600 dark:text-gray-400">
                        <li className="flex gap-2"><span>1.</span> <span>Download the project ZIP.</span></li>
                        <li className="flex gap-2"><span>2.</span> <span>Upload to <a href="https://vercel.com" target="_blank" className="text-indigo-600 underline">Vercel</a> or connect GitHub.</span></li>
                      </ul>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={handleDownload} className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm">
                        Download ZIP
                      </button>
                      <button onClick={() => setDeployStatus('none')} className="px-6 bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white py-3 rounded-xl font-bold text-sm">
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
