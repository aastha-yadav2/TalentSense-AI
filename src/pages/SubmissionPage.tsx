import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  FileCheck, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  FileSpreadsheet, 
  FileJson, 
  ArrowRight,
  ShieldAlert,
  Send,
  Sparkles,
  ClipboardCheck,
  Award
} from 'lucide-react';
import { apiService } from '../services/api';
import { Candidate } from '../types';

export default function SubmissionPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'validating' | 'submitted'>('idle');
  const [errors, setErrors] = useState<string[]>([]);
  const [isApproved, setIsApproved] = useState(false);

  useEffect(() => {
    loadSubmissionData();
  }, []);

  const loadSubmissionData = async () => {
    const fetched = await apiService.getCandidates();
    setCandidates(fetched);
    
    // Auto-run validation
    runValidationCheck(fetched);
  };

  const runValidationCheck = (list: Candidate[]) => {
    const validationErrors: string[] = [];
    if (list.length === 0) {
      validationErrors.push("Candidate list is empty. You must compute a FAISS similarity matrix first.");
    }
    
    list.forEach(c => {
      if (!c.email || !c.email.includes('@')) {
        validationErrors.push(`Candidate ${c.name} has an invalid or missing email address.`);
      }
      if (!c.explanation || c.explanation.length < 10) {
        validationErrors.push(`Candidate ${c.name} is missing explainable AI rationale content.`);
      }
      if (c.matchScore < 60) {
        validationErrors.push(`Candidate ${c.name} falls below the baseline matching index score constraint.`);
      }
    });

    setErrors(validationErrors);
  };

  const triggerMockSubmit = async () => {
    if (errors.length > 0 && !isApproved) return;
    
    setSubmissionStatus('validating');
    // Simulate API posting to FastAPI `/api/submit` endpoint
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmissionStatus('submitted');
    
    apiService.addLog('export', `Shortlist of ${candidates.length} candidates successfully submitted to ATS pipeline.`, 'success');
  };

  // Export functions
  const exportCSV = () => {
    const headers = ['Rank', 'Name', 'Role', 'Email', 'Phone', 'Match Score', 'Confidence', 'Grade'];
    const rows = candidates.map((c, i) => [
      i + 1,
      c.name,
      c.role,
      c.email,
      c.phone,
      `${c.matchScore}%`,
      `${c.confidence}%`,
      c.matchGrade
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TalentSense_Shortlist_Export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(candidates, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `TalentSense_Shortlist_Export.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 flex flex-col gap-8 text-left">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Submission & Validation</h1>
          <p className="text-xs text-slate-500">Review final compatibility validation checks before pushing portfolio candidates to the enterprise ATS.</p>
        </div>
      </div>

      {/* Main Panel layout: Left details and validate results (8 cols), Right action cards (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Validation logs and shortlist summary (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Submission Status display */}
          {submissionStatus === 'submitted' ? (
            <div className="bg-emerald-50/60 border border-emerald-150 p-8 rounded-3xl space-y-4">
              <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <CheckCircle2 className="w-6.5 h-6.5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-extrabold text-slate-900 font-display">Shortlist Submitted Successfully</h3>
                <p className="text-xs text-slate-500 max-w-xl">
                  The computed similarity matrix has been pushed to your ATS integrations. All candidates have passed the structural integrity and semantic checks.
                </p>
              </div>

              {/* Step checklist */}
              <div className="pt-4 border-t border-emerald-100/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                  <span>Validation Passed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                  <span>CSV/JSON Portfolios Built</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600" />
                  <span>ATS sync complete</span>
                </div>
              </div>
            </div>
          ) : submissionStatus === 'validating' ? (
            <div className="bg-slate-50 border border-slate-200 p-12 rounded-3xl text-center space-y-4">
              <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
              <h4 className="font-bold text-slate-800 text-sm">Validating candidate bundle indicators...</h4>
              <p className="text-xs text-slate-400">Verifying REST response formatting and explainability narratives...</p>
            </div>
          ) : (
            /* Idle Validation Checklist card */
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-slate-800 text-base">Structural Integrity Checks</h3>
                  <p className="text-xs text-slate-400">Pre-flight check of candidate record formats, contacts, and AI rationales</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                  errors.length === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {errors.length === 0 ? 'PASSED COMPLIANCE' : 'WARNING FLAGS FOUND'}
                </span>
              </div>

              {errors.length === 0 ? (
                <div className="bg-emerald-50/40 p-4 border border-emerald-100 rounded-xl flex items-center gap-3">
                  <CheckCircle2 className="w-5.5 h-5.5 text-emerald-600" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">All validation tests passed successfully</span>
                    <p className="text-[10px] text-slate-400">Contact information, semantic match rates, and explainable AI texts are complete.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-amber-50/40 p-4 border border-amber-100 rounded-xl flex items-start gap-3">
                    <ShieldAlert className="w-5.5 h-5.5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">Candidate integrity flags highlighted ({errors.length})</span>
                      <p className="text-[10px] text-slate-400">You can override validation errors if needed before pushing to production ATS systems.</p>
                    </div>
                  </div>

                  {/* Errors listing */}
                  <div className="border border-slate-100 rounded-xl divide-y divide-slate-100 overflow-hidden font-mono text-[10.5px] text-slate-500 bg-slate-50/40 p-3 max-h-[160px] overflow-y-auto">
                    {errors.map((err, i) => (
                      <div key={i} className="py-2 flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{err}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Shortlisted Candidates Overview Card */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-base">Shortlist Portfolio ({candidates.length} Profiles)</h3>
            <div className="space-y-3.5">
              {candidates.map((cand, idx) => (
                <div key={cand.id} className="flex items-center justify-between p-3.5 border border-slate-100 rounded-xl bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="font-mono text-xs font-bold text-slate-400">#{idx + 1}</div>
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cand.avatarBg} flex items-center justify-center text-white font-extrabold text-[11px]`}>
                      {cand.avatarInitials}
                    </div>
                    <div>
                      <span className="font-bold text-slate-800 text-xs block">{cand.name}</span>
                      <span className="text-[10px] text-slate-400 block">{cand.role}</span>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    <div>
                      <span className="text-xs font-bold text-[#2563EB] block">{cand.matchScore}% match</span>
                      <span className="text-[9px] text-slate-400 block">Trust index: {cand.confidence}%</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Submissions Actions Panel (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Action Trigger Card */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm md:text-base">Ready to Prequalify?</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Verify accuracy values first. Pushing matching indices structures candidates into the active ATS databank.
            </p>

            {errors.length > 0 && (
              <label className="flex items-start gap-2 p-3 bg-amber-50/40 border border-amber-100 rounded-xl cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={isApproved}
                  onChange={(e) => setIsApproved(e.target.checked)}
                  className="mt-0.5 accent-blue-600"
                />
                <span className="text-[10px] font-semibold text-slate-700">Override integrity alerts and proceed with shortlist submission.</span>
              </label>
            )}

            <button 
              onClick={triggerMockSubmit}
              disabled={submissionStatus !== 'idle' || (errors.length > 0 && !isApproved)}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-xl font-bold text-xs transition-all cursor-pointer shadow-lg shadow-blue-500/15 flex items-center justify-center gap-2"
            >
              <Send className="w-4.5 h-4.5" />
              <span>Push shortlist to ATS</span>
            </button>
          </div>

          {/* Direct Download Card */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Download Assets</h3>
            <p className="text-xs text-slate-400">Save the computed portfolios directly as spreadsheet CSV or JSON format.</p>
            
            <div className="space-y-2.5">
              <button 
                onClick={exportCSV}
                className="w-full py-3 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Download Spreadsheet (CSV)</span>
              </button>
              <button 
                onClick={exportJSON}
                className="w-full py-3 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileJson className="w-4 h-4 text-purple-600" />
                <span>Download Schema (JSON)</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

// Helper local icon component to resolve any local compile gaps
function RefreshCw({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
    </svg>
  );
}
