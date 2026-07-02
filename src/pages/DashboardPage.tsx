import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Search, 
  Layers, 
  TrendingUp, 
  ArrowRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  Plus, 
  FileText,
  Play,
  Database,
  Briefcase,
  Terminal,
  BrainCircuit
} from 'lucide-react';
import { apiService } from '../services/api';
import { Candidate, JobDescription, ActivityLog } from '../types';

interface DashboardPageProps {
  onNavigate: (route: string) => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<JobDescription[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string>('job_1');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showAddJobModal, setShowAddJobModal] = useState(false);
  
  // New Job Form State
  const [newJobTitle, setNewJobTitle] = useState('');
  const [newJobDept, setNewJobDept] = useState('');
  const [newJobLoc, setNewJobLoc] = useState('');
  const [newJobDesc, setNewJobDesc] = useState('');
  const [newJobSkills, setNewJobSkills] = useState('');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    const fetchedCandidates = await apiService.getCandidates();
    const fetchedJobs = await apiService.getJobs();
    const fetchedLogs = await apiService.getLogs();
    
    setCandidates(fetchedCandidates);
    setJobs(fetchedJobs);
    setLogs(fetchedLogs);
  };

  const handleTriggerRanking = async () => {
    setIsProcessing(true);
    // Simulate real backend FAISS scan pipeline time
    await new Promise(resolve => setTimeout(resolve, 1500));
    const ranked = await apiService.triggerRanking(selectedJobId);
    setCandidates(ranked);
    const updatedLogs = await apiService.getLogs();
    setLogs(updatedLogs);
    setIsProcessing(false);
  };

  const handleAddJobSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJobTitle || !newJobDesc) return;

    await apiService.addJob({
      title: newJobTitle,
      department: newJobDept || 'Engineering',
      location: newJobLoc || 'Remote',
      descriptionText: newJobDesc,
      skillsRequired: newJobSkills.split(',').map(s => s.trim()).filter(Boolean)
    });

    setNewJobTitle('');
    setNewJobDept('');
    setNewJobLoc('');
    setNewJobDesc('');
    setNewJobSkills('');
    setShowAddJobModal(false);
    
    // Reload lists
    loadDashboardData();
  };

  // Calculations for KPI Cards
  const totalProfiles = 104281; // Hackathon static baseline + dynamic additions
  const averageMatch = candidates.length > 0 ? Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length) : 84;
  const highConfidenceCount = candidates.filter(c => c.confidence >= 90).length;
  const activePipelines = jobs.filter(j => j.status === 'Active').length;

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 flex flex-col gap-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-8 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(37,99,235,0.15),transparent)] pointer-events-none" />
        <div className="space-y-1 z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/15 border border-blue-400/20 rounded-full text-blue-300 text-[10px] font-bold uppercase tracking-wider">
            <BrainCircuit className="w-3.5 h-3.5 animate-pulse" />
            Explainable AI Orchestrator
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight font-display">Recruiting Overview</h1>
          <p className="text-slate-300 text-sm max-w-xl">
            Intelligently match candidates with multi-dimensional FAISS semantic search index, backed by explainable Gemini rationales.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 z-10">
          <button 
            onClick={() => setShowAddJobModal(true)}
            className="px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl font-bold text-xs text-white transition-all cursor-pointer flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Job Spec
          </button>
          <button 
            onClick={handleTriggerRanking}
            disabled={isProcessing}
            className="px-5 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 rounded-xl font-bold text-xs text-white transition-all cursor-pointer shadow-lg shadow-blue-500/20 flex items-center gap-2"
          >
            {isProcessing ? (
              <>
                <Clock className="w-4 h-4 animate-spin" />
                Computing Vectors...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Trigger FAISS Rank
              </>
            )}
          </button>
        </div>
      </div>

      {/* KPI Stats Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Vector Base Size</span>
            <span className="text-3xl font-black text-slate-900 font-display block">{(totalProfiles + candidates.length).toLocaleString()}+</span>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Direct FAISS Index
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 shadow-sm">
            <Database className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Avg Matching Index</span>
            <span className="text-3xl font-black text-slate-900 font-display block">{averageMatch}%</span>
            <span className="text-[10px] text-blue-600 font-semibold flex items-center gap-1">
              Semantic Similarity
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-[#7C3AED] shadow-sm">
            <Search className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">High Trust Profiles</span>
            <span className="text-3xl font-black text-slate-900 font-display block">{highConfidenceCount} Candidates</span>
            <span className="text-[10px] text-purple-600 font-semibold flex items-center gap-1">
              &gt; 90% AI Confidence
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-cyan-50 flex items-center justify-center text-cyan-600 shadow-sm">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Active Pipelines</span>
            <span className="text-3xl font-black text-slate-900 font-display block">{activePipelines} Jobs</span>
            <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
              Active Job Specs
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-600 shadow-sm">
            <Briefcase className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Pipeline Orchestration & Recent Rankings (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Active Job Selector & Trigger Panel */}
          <div className="bg-white border border-slate-200/80 rounded-[20px] p-6 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="text-left">
                <h3 className="font-bold text-slate-800 text-base">Select Target Job Pipeline</h3>
                <p className="text-xs text-slate-400">Choose a job spec to trigger candidate matches against the semantic database</p>
              </div>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-semibold">
                FAISS Embeddings
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {jobs.map((job) => (
                <button
                  key={job.id}
                  onClick={() => setSelectedJobId(job.id)}
                  className={`p-4 border rounded-xl text-left transition-all cursor-pointer ${
                    selectedJobId === job.id 
                      ? 'bg-blue-50/50 border-blue-500 ring-2 ring-blue-500/15' 
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-full">
                      {job.department}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${job.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-xs truncate">{job.title}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Created: {job.dateCreated}
                  </p>
                </button>
              ))}
            </div>

            {/* Target Job Quick Details Preview */}
            {jobs.find(j => j.id === selectedJobId) && (
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-left">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Target Skills Vector Matrix</span>
                  <span className="text-[10px] text-slate-500">{jobs.find(j => j.id === selectedJobId)?.location}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {jobs.find(j => j.id === selectedJobId)?.skillsRequired.map((skill, index) => (
                    <span key={index} className="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-normal italic">
                  &ldquo;{jobs.find(j => j.id === selectedJobId)?.descriptionText}&rdquo;
                </p>
              </div>
            )}
          </div>

          {/* Recent Rankings List */}
          <div className="bg-white border border-slate-200/80 rounded-[20px] p-6 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="text-left">
                <h3 className="font-bold text-slate-800 text-base">Top Ranked Candidates</h3>
                <p className="text-xs text-slate-400">Latest evaluated candidate alignments generated by the hybrid neural network</p>
              </div>
              <button 
                onClick={() => onNavigate('/ranking')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
              >
                Full Ranking Table
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {candidates.slice(0, 3).map((cand, index) => (
                <div 
                  key={cand.id} 
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-white hover:shadow-md transition-all gap-4 text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="font-mono text-xs font-bold text-slate-400 w-4">
                      #{index + 1}
                    </div>
                    <div className={`w-10 h-10 bg-gradient-to-br ${cand.avatarBg} rounded-xl flex items-center justify-center text-white font-bold text-xs`}>
                      {cand.avatarInitials}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs sm:text-sm">{cand.name}</h4>
                      <p className="text-[11px] text-slate-400 truncate max-w-[180px] sm:max-w-xs">{cand.role} @ {cand.recentCompany}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                    <div className="text-left sm:text-right">
                      <div className="text-sm font-black text-[#2563EB] font-mono">{cand.matchScore}% Score</div>
                      <span className="text-[9px] font-bold text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded">
                        {cand.confidence}% Confidence
                      </span>
                    </div>
                    <div className="h-8 w-px bg-slate-200 hidden sm:block" />
                    <button 
                      onClick={() => onNavigate('/candidates')}
                      className="px-3.5 py-2 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 transition-colors cursor-pointer"
                    >
                      Analyze Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side: Quick Actions, Status, Timeline (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Quick Actions Panel */}
          <div className="bg-white border border-slate-200/80 rounded-[20px] p-6 shadow-xs space-y-4 text-left">
            <h3 className="font-bold text-slate-800 text-base">Quick Shortcuts</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => onNavigate('/candidates')}
                className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-2 group"
              >
                <Users className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-slate-700">Search DB</span>
              </button>
              <button 
                onClick={() => onNavigate('/ranking')}
                className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-2 group"
              >
                <Layers className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-slate-700">AI Ranking</span>
              </button>
              <button 
                onClick={() => onNavigate('/insights')}
                className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-2 group"
              >
                <TrendingUp className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-slate-700">Hiring Charts</span>
              </button>
              <button 
                onClick={() => onNavigate('/submission')}
                className="p-4 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 rounded-xl transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-2 group"
              >
                <FileText className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-extrabold uppercase tracking-wide text-slate-700">Export CSV</span>
              </button>
            </div>
          </div>

          {/* Engine Status Gauge */}
          <div className="bg-white border border-slate-200/80 rounded-[20px] p-6 shadow-xs text-left space-y-4">
            <h3 className="font-bold text-slate-800 text-base">Processing Node Status</h3>
            
            <div className="space-y-3.5">
              <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-800">Sentence Transformers</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase">ONLINE</span>
              </div>

              <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-800">FAISS Search Engine</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase">ONLINE</span>
              </div>

              <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-slate-800">Gemini Rationalizer</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase">ONLINE</span>
              </div>

              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-blue-600 animate-pulse" />
                  <span className="text-xs font-bold text-slate-800">Latest Matrix Compute</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-blue-600">{candidates.length > 0 ? "JUST NOW" : "10m ago"}</span>
              </div>
            </div>
          </div>

          {/* Terminal / Activity Logs */}
          <div className="bg-slate-950 text-slate-400 border border-slate-800 rounded-[20px] p-5 shadow-xl text-left space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2 text-white">
                <Terminal className="w-4.5 h-4.5 text-blue-400" />
                <span className="text-xs font-extrabold uppercase tracking-wide font-mono">Activity Logs</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[9px] font-mono text-slate-500">LIVESTREAM</span>
              </div>
            </div>

            <div className="font-mono text-[10.5px] space-y-2 max-h-[220px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
              {logs.map((log) => (
                <div key={log.id} className="leading-relaxed">
                  <span className="text-slate-600">[{log.timestamp}]</span>{' '}
                  <span className={
                    log.type === 'rank' ? 'text-purple-400' :
                    log.type === 'search' ? 'text-cyan-400' :
                    'text-blue-400'
                  }>
                    {log.type.toUpperCase()}:
                  </span>{' '}
                  <span className="text-slate-300">{log.message}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Add Job Description Modal */}
      {showAddJobModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-8 shadow-2xl relative">
            <h3 className="text-xl font-extrabold text-slate-900 font-display mb-2">Create Job Requirements</h3>
            <p className="text-xs text-slate-500 mb-6">Enter details to build matching index values dynamically using sentence transformers.</p>
            
            <form onSubmit={handleAddJobSubmit} className="space-y-4 text-left">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Job Title</label>
                <input 
                  type="text" 
                  value={newJobTitle}
                  onChange={(e) => setNewJobTitle(e.target.value)}
                  placeholder="e.g. Senior Machine Learning Engineer"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Department</label>
                  <input 
                    type="text" 
                    value={newJobDept}
                    onChange={(e) => setNewJobDept(e.target.value)}
                    placeholder="e.g. AI Core"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">Location</label>
                  <input 
                    type="text" 
                    value={newJobLoc}
                    onChange={(e) => setNewJobLoc(e.target.value)}
                    placeholder="e.g. San Francisco"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Required Skills (Comma separated)</label>
                <input 
                  type="text" 
                  value={newJobSkills}
                  onChange={(e) => setNewJobSkills(e.target.value)}
                  placeholder="Python, FastAPI, FAISS, PyTorch"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Job Description Text</label>
                <textarea 
                  rows={4}
                  value={newJobDesc}
                  onChange={(e) => setNewJobDesc(e.target.value)}
                  placeholder="Paste complete specification details..."
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 font-normal"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setShowAddJobModal(false)}
                  className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl font-bold text-xs text-slate-700 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold text-xs text-white transition-colors cursor-pointer shadow-md shadow-blue-500/10"
                >
                  Post & Compile Vectors
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
