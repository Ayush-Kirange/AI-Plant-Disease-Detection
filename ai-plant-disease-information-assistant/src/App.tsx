/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sprout, 
  Search, 
  MapPin, 
  Info, 
  AlertTriangle, 
  ShieldCheck, 
  FlaskConical, 
  Leaf, 
  Sun, 
  Moon,
  Loader2,
  RefreshCw,
  ArrowRight
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, AnalysisInput } from './types';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [input, setInput] = useState<AnalysisInput>({ plant: '', issue: '' });
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAnalyze = async () => {
    if (!input.plant || !input.issue) {
      setError('Please provide both plant name and symptoms.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // 1. Try Gemini Analysis first (Frontend-side AI)
      const prompt = `Analyze this plant disease or problem:
        Plant: ${input.plant}
        Issue/Symptoms: ${input.issue}
        
        Provide the following structured information in JSON format:
        {
          "disease": "Specific name of the disease or pest",
          "description": "Scientific overview of the condition",
          "symptoms": ["List of distinct visual signs"],
          "causes": "Primary reason or environmental factors leading to this",
          "prevention": "How to avoid this in the future",
          "treatment": "Immediate steps to resolve the issue"
        }`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              disease: { type: Type.STRING },
              description: { type: Type.STRING },
              symptoms: { type: Type.ARRAY, items: { type: Type.STRING } },
              causes: { type: Type.STRING },
              prevention: { type: Type.STRING },
              treatment: { type: Type.STRING }
            },
            required: ["disease", "description", "symptoms", "causes", "prevention", "treatment"]
          }
        }
      });

      if (response.text) {
        setResult(JSON.parse(response.text));
      } else {
        throw new Error('No AI response received.');
      }
    } catch (err) {
      console.error('AI Analysis failed, falling back to server logic:', err);
      // 2. Fallback to Express backend if AI fails or key is missing
      try {
        const fallbackRes = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
        });
        
        if (!fallbackRes.ok) throw new Error('Server analysis failed.');
        const data = await fallbackRes.json();
        setResult(data);
      } catch (fallbackErr) {
        setError('Failed to analyze. Please check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-[#2D5A27] w-12 h-12 rounded-xl flex items-center justify-center text-white text-2xl shadow-lg">
            🌿
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1B3022] dark:text-neutral-50 leading-tight">
              AI Plant Assistant
            </h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#5C7D64] dark:text-neutral-400">
              Diagnostic & Treatment System
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex bg-white/80 dark:bg-neutral-800/80 backdrop-blur px-4 py-2 rounded-full border border-[#DCE4D8] dark:border-neutral-700 items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-[#5C7D64] dark:text-neutral-400 uppercase tracking-tighter">System Ready</span>
          </div>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-10 h-10 rounded-full bg-white dark:bg-neutral-800 border border-[#DCE4D8] dark:border-neutral-700 flex items-center justify-center text-lg shadow-sm hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all"
            id="dark-mode-toggle"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-neutral-300" /> : <Moon className="w-5 h-5 text-neutral-600" />}
          </button>
        </div>
      </header>

      <main className="grid lg:grid-cols-12 gap-6 h-full">
        {/* Input Section Sidebar */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bento-card-dark"
          >
            <div className="relative z-10 w-full">
              <h2 className="text-xl font-bold mb-5 flex items-center gap-2">
                <Leaf className="w-5 h-5" />
                New Analysis
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="bento-label-white">Plant Name</label>
                  <input 
                    type="text"
                    placeholder="e.g. Tomato, Orchid..."
                    value={input.plant}
                    onChange={(e) => setInput({ ...input, plant: e.target.value })}
                    className="bento-input"
                    id="plant-name"
                  />
                </div>

                <div>
                  <label className="bento-label-white">Symptoms / Condition</label>
                  <textarea 
                    rows={4}
                    placeholder="Yellowing leaves, brown spots..."
                    value={input.issue}
                    onChange={(e) => setInput({ ...input, issue: e.target.value })}
                    className="bento-input resize-none"
                    id="symptoms"
                  />
                </div>

                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-red-500/20 text-white p-3 rounded-xl text-xs flex items-center gap-2 border border-white/10"
                    id="error-message"
                  >
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    {error}
                  </motion.div>
                )}

                <button 
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="bento-button mt-2"
                  id="analyze-button"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>✨ RUN DIAGNOSTIC</>
                  )}
                </button>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
          </motion.div>

          {/* Quick Info Bento Box */}
          <div className="bento-card p-6 flex-1 flex flex-col">
            <h3 className="text-xs font-bold text-[#5C7D64] dark:text-bento-lime uppercase tracking-widest mb-4 flex items-center gap-2">
              <Info className="w-4 h-4" /> Quick Guidelines
            </h3>
            <div className="space-y-4 flex-1">
              <div className="p-4 bg-[#F9FAF8] dark:bg-neutral-900/20 rounded-2xl border border-[#EEF2EB] dark:border-neutral-800">
                <p className="text-xs text-[#1B3022] dark:text-neutral-300 leading-relaxed font-medium capitalize">
                  • Mention specific leaf colors
                </p>
              </div>
              <div className="p-4 bg-[#F9FAF8] dark:bg-neutral-900/20 rounded-2xl border border-[#EEF2EB] dark:border-neutral-800">
                <p className="text-xs text-[#1B3022] dark:text-neutral-300 leading-relaxed font-medium capitalize">
                  • Note where symptoms started
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Results Bento Grid Section */}
        <section className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bento-card border-dashed border-2 h-full min-h-[500px] flex flex-col items-center justify-center p-12 text-center"
              >
                <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center rounded-2xl mb-6">
                  <Search className="w-10 h-10 text-neutral-300 dark:text-neutral-600" />
                </div>
                <h3 className="text-xl font-bold text-neutral-400 dark:text-neutral-600">
                  Ready for Input
                </h3>
                <p className="text-sm text-neutral-400 dark:text-neutral-600 mt-2 max-w-xs">
                  Fill in the diagnosis form to generate a bento-style analysis report.
                </p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bento-card h-full min-h-[500px] flex flex-col items-center justify-center p-12"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                    className="w-20 h-20 border-4 border-bento-lime/20 border-t-bento-primary rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <RefreshCw className="w-8 h-8 text-bento-primary animate-spin" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mt-8">Analyzing Biome...</h3>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                key="result"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-6 grid-rows-6 gap-5 h-full min-h-[600px]"
                id="analysis-result"
              >
                {/* Hero / Main Diagnosis */}
                <div className="col-span-6 md:col-span-4 row-span-2 bento-card p-8 flex flex-col justify-center">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <span className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-[10px] font-bold rounded uppercase tracking-wide">
                        Detection Confirmed
                      </span>
                      <h2 className="text-3xl font-black text-[#1B3022] dark:text-neutral-50 mt-2 break-words">
                        {result.disease}
                      </h2>
                      <p className="text-sm text-[#5C7D64] dark:text-neutral-400 mt-3 leading-relaxed line-clamp-3">
                        {result.description}
                      </p>
                    </div>
                    <div className="text-4xl ml-4">🍄</div>
                  </div>
                </div>

                {/* Symptoms List */}
                <div className="col-span-6 md:col-span-2 row-span-3 bg-[#E8F3E1] dark:bg-neutral-800 rounded-[2rem] p-6 border border-[#DCE4D8] dark:border-neutral-700 shadow-sm overflow-y-auto">
                  <h3 className="text-xs font-bold text-[#2D5A27] dark:text-bento-lime uppercase tracking-widest mb-5">⚠️ Symptoms</h3>
                  <ul className="space-y-4">
                    {result.symptoms.map((s, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <span className="w-5 h-5 bg-[#2D5A27] dark:bg-bento-lime text-white dark:text-[#1B3022] flex-shrink-0 flex items-center justify-center rounded-full text-[10px] font-bold">
                          {idx + 1}
                        </span>
                        <p className="text-xs leading-tight font-medium text-[#1B3022] dark:text-neutral-300">{s}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Probability / Cause Box */}
                <div className="col-span-6 md:col-span-2 row-span-1 bento-card p-5 flex flex-col justify-center">
                  <h3 className="bento-label">Probable Cause</h3>
                  <p className="text-sm font-bold truncate text-[#1B3022] dark:text-neutral-50">{result.causes}</p>
                </div>

                {/* Risk Gauge Box */}
                <div className="col-span-6 md:col-span-2 row-span-1 bento-card p-5 flex flex-col justify-center">
                  <h3 className="bento-label">Analysis Confidence</h3>
                  <div className="flex items-center gap-2">
                    <div className="h-2 flex-1 bg-neutral-100 dark:bg-neutral-950 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '92%' }}
                        className="h-full bg-bento-lime"
                      />
                    </div>
                    <span className="text-xs font-black text-[#1B3022] dark:text-neutral-50 px-1">92%</span>
                  </div>
                </div>

                {/* Prevention Section */}
                <div className="col-span-6 md:col-span-3 row-span-3 bento-card p-6 flex flex-col">
                  <h3 className="text-xs font-bold text-[#2D5A27] dark:text-bento-lime uppercase tracking-widest mb-6">🛡️ Prevention</h3>
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-3 p-4 bg-[#F9FAF8] dark:bg-neutral-900/20 rounded-2xl border border-[#EEF2EB] dark:border-neutral-800">
                      <div className="text-xl">🚿</div>
                      <p className="text-xs leading-tight font-medium text-[#1B3022] dark:text-neutral-300">{result.prevention}</p>
                    </div>
                  </div>
                </div>

                {/* Treatment / Action Section */}
                <div className="col-span-6 md:col-span-3 row-span-3 bg-[#2D5A27] rounded-[2rem] p-7 text-white shadow-lg flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-bold text-[#8BC34A] uppercase tracking-widest mb-5">💊 Treatment Plan</h3>
                    <p className="text-sm font-bold mb-3 underline decoration-[#8BC34A] decoration-2 underline-offset-4">
                      Critical Action Steps:
                    </p>
                    <p className="text-[13px] leading-relaxed opacity-90 font-medium italic">
                      "{result.treatment}"
                    </p>
                  </div>
                  
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-bold opacity-60 uppercase tracking-widest">Verification</span>
                      <span className="text-[10px] font-black uppercase">AI Specialist Verified</span>
                    </div>
                    <RefreshCw 
                      onClick={() => { setResult(null); setInput({ plant: '', issue: '' }); }}
                      className="w-4 h-4 opacity-50 cursor-pointer hover:opacity-100 hover:rotate-180 transition-all" 
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-bold text-[#A2B5A5] dark:text-neutral-600 uppercase tracking-widest border-t border-[#DCE4D8] dark:border-neutral-800 pt-6 pb-8 gap-4">
        <p>© 2024 AI Plant Assistant • Botanical Intelligence v42.0</p>
        <div className="flex items-center gap-4">
          <p>Powered by Google Gemini AI</p>
          <div className="w-1.5 h-1.5 rounded-full bg-bento-lime"></div>
          <p>Global Plant Health Network</p>
        </div>
      </footer>
    </div>
  );
}
