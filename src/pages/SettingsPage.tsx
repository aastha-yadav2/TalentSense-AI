import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Database, 
  Sliders, 
  Cpu, 
  Save, 
  CheckCircle2, 
  Info,
  Server,
  Sparkles,
  RefreshCcw,
  SlidersHorizontal
} from 'lucide-react';
import { updateApiBaseUrl } from '../services/api';

export default function SettingsPage() {
  const [backendUrl, setBackendUrl] = useState('/api');
  const [matchThreshold, setMatchThreshold] = useState(75);
  const [confidenceBound, setConfidenceBound] = useState(85);
  const [semanticWeight, setSemanticWeight] = useState(60);
  const [expWeight, setExpWeight] = useState(40);
  
  // Status flags
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const savedUrl = localStorage.getItem('TALENTSENSE_BACKEND_URL') || '/api';
    setBackendUrl(savedUrl);

    const savedThreshold = localStorage.getItem('TALENTSENSE_MATCH_THRESHOLD');
    if (savedThreshold) setMatchThreshold(Number(savedThreshold));

    const savedConfidence = localStorage.getItem('TALENTSENSE_CONFIDENCE_BOUND');
    if (savedConfidence) setConfidenceBound(Number(savedConfidence));

    const savedSemantic = localStorage.getItem('TALENTSENSE_SEMANTIC_WEIGHT');
    if (savedSemantic) setSemanticWeight(Number(savedSemantic));

    const savedExp = localStorage.getItem('TALENTSENSE_EXP_WEIGHT');
    if (savedExp) setExpWeight(Number(savedExp));
  }, []);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to services config & localStorage
    updateApiBaseUrl(backendUrl);
    localStorage.setItem('TALENTSENSE_MATCH_THRESHOLD', matchThreshold.toString());
    localStorage.setItem('TALENTSENSE_CONFIDENCE_BOUND', confidenceBound.toString());
    localStorage.setItem('TALENTSENSE_SEMANTIC_WEIGHT', semanticWeight.toString());
    localStorage.setItem('TALENTSENSE_EXP_WEIGHT', expWeight.toString());

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleResetDefaults = () => {
    setBackendUrl('/api');
    setMatchThreshold(75);
    setConfidenceBound(85);
    setSemanticWeight(60);
    setExpWeight(40);

    updateApiBaseUrl('/api');
    localStorage.setItem('TALENTSENSE_MATCH_THRESHOLD', '75');
    localStorage.setItem('TALENTSENSE_CONFIDENCE_BOUND', '85');
    localStorage.setItem('TALENTSENSE_SEMANTIC_WEIGHT', '60');
    localStorage.setItem('TALENTSENSE_EXP_WEIGHT', '40');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 flex flex-col gap-8 text-left">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">System Settings</h1>
          <p className="text-xs text-slate-500">Fine-tune semantic ranking weights, neural confidence thresholds, and model connections.</p>
        </div>
      </div>

      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Columns: Main options (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Connection Settings */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Server className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-base">Backend Node Configuration</h3>
                <p className="text-xs text-slate-400 font-normal">Establish connections directly to production FastAPI instances</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Production FastAPI Host URL</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={backendUrl}
                    onChange={(e) => setBackendUrl(e.target.value)}
                    placeholder="e.g. http://127.0.0.1:8000/api"
                    className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none focus:border-blue-500"
                  />
                  <button 
                    type="button"
                    onClick={() => { setBackendUrl('http://localhost:8000/api'); }}
                    className="px-3 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    Set Localhost
                  </button>
                </div>
                <span className="text-[10px] text-slate-400 block mt-1.5 leading-relaxed font-normal">
                  The application routes REST inquiries here. If offline, the portal implements lightweight heuristic calculations seamlessly to preserve demo interactivity.
                </span>
              </div>
            </div>
          </div>

          {/* Threshold Matrices */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 bg-purple-50 text-[#7C3AED] rounded-xl flex items-center justify-center">
                <SlidersHorizontal className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-base">Threshold Configuration</h3>
                <p className="text-xs text-slate-400 font-normal">Define statistical confidence bounds for matching quality indicators</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Threshold 1 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                  <span>Minimum Match Score</span>
                  <span className="text-blue-600">{matchThreshold}%</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="95" 
                  value={matchThreshold}
                  onChange={(e) => setMatchThreshold(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block leading-normal font-normal">
                  Requires candidates to meet this baseline similarity coefficient to qualify in search shortlist pools.
                </span>
              </div>

              {/* Threshold 2 */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                  <span>AI Model Confidence Bound</span>
                  <span className="text-purple-600">{confidenceBound}%</span>
                </div>
                <input 
                  type="range" 
                  min="60" 
                  max="98" 
                  value={confidenceBound}
                  onChange={(e) => setConfidenceBound(Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block leading-normal font-normal">
                  Slices out candidate matrices where LLM reasoning indicators are lower than this confidence bounds threshold.
                </span>
              </div>

            </div>
          </div>

          {/* Model Weights Fine Tuning */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center">
                <Cpu className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-base">Model Ranking Fine-Tuning</h3>
                <p className="text-xs text-slate-400 font-normal">Instruct the hybrid matching network how to prioritize applicant attributes</p>
              </div>
            </div>

            <div className="space-y-6">
              
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                  <span>Semantic Vector Weight</span>
                  <span className="text-blue-600 font-extrabold">{semanticWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="90" 
                  value={semanticWeight}
                  onChange={(e) => {
                    setSemanticWeight(Number(e.target.value));
                    setExpWeight(100 - Number(e.target.value));
                  }}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                  <span>Work Experience Weight</span>
                  <span className="text-cyan-600 font-extrabold">{expWeight}%</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="90" 
                  value={expWeight}
                  onChange={(e) => {
                    setExpWeight(Number(e.target.value));
                    setSemanticWeight(100 - Number(e.target.value));
                  }}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>

              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-purple-600 shrink-0" />
                <span className="text-[10px] text-slate-500 font-normal leading-relaxed">
                  Adjusting these scales overrides deep ranking indices. <strong>Semantic Weight</strong> controls keyword mapping and conceptual overlap. <strong>Work Experience Weight</strong> values employment duration years.
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Right Columns: Actions and info (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Settings Control Box */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Save Options</h3>
            <p className="text-xs text-slate-400">Apply configurations globally to all directories, dashboards, and submission panels.</p>
            
            {isSaved && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-2 text-emerald-700 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Configurations applied!</span>
              </div>
            )}

            <button 
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/10"
            >
              <Save className="w-4 h-4" />
              <span>Apply Settings</span>
            </button>

            <button 
              type="button"
              onClick={handleResetDefaults}
              className="w-full py-3 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCcw className="w-4 h-4" />
              <span>Reset Defaults</span>
            </button>
          </div>

          {/* System Info Box */}
          <div className="bg-slate-900 text-slate-400 rounded-3xl p-6 text-left border border-slate-800 space-y-4">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">Environment Matrix</span>
            
            <div className="font-mono text-[10px] space-y-2 leading-relaxed">
              <div>
                <span className="text-slate-600">UI ENGINE:</span> <span className="text-slate-300">React 19 + Vite</span>
              </div>
              <div>
                <span className="text-slate-600">STYLING:</span> <span className="text-slate-300">Tailwind CSS v4</span>
              </div>
              <div>
                <span className="text-slate-600">COGNITIVE INDEX:</span> <span className="text-slate-300">FAISS-Cluster v1</span>
              </div>
              <div>
                <span className="text-slate-600">API CHASSIS:</span> <span className="text-slate-300">FastAPI production</span>
              </div>
              <div>
                <span className="text-slate-600">XAI LOGIC:</span> <span className="text-slate-300">Gemini 2.5 Flash</span>
              </div>
            </div>
          </div>

        </div>

      </form>

    </div>
  );
}
