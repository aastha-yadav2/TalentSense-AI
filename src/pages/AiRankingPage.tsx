import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpDown, 
  ChevronDown, 
  Search, 
  FileJson, 
  FileSpreadsheet, 
  Sparkles, 
  TrendingUp, 
  SlidersHorizontal,
  Download,
  CheckCircle2,
  AlertTriangle,
  X,
  Database,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { apiService } from '../services/api';
import { Candidate, JobDescription } from '../types';

export default function AiRankingPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [jobs, setJobs] = useState<JobDescription[]>([]);
  const [selectedJobId, setSelectedJobId] = useState<string>('job_1');
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sort state
  const [sortField, setSortField] = useState<'matchScore' | 'confidence' | 'experienceYears'>('matchScore');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Explainability sidebar panel state
  const [inspectedCandId, setInspectedCandId] = useState<string | null>("cand_1");

  useEffect(() => {
    loadRankingData();
  }, [selectedJobId]);

  const loadRankingData = async () => {
    const fetchedJobs = await apiService.getJobs();
    setJobs(fetchedJobs);
    
    // Load candidates representing the current job context
    const fetchedCandidates = await apiService.getCandidates();
    setCandidates(fetchedCandidates);
  };

  const handleComputeMatrix = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1400));
    const ranked = await apiService.triggerRanking(selectedJobId);
    setCandidates(ranked);
    setIsProcessing(false);
  };

  // Sorting logic
  const handleSort = (field: 'matchScore' | 'confidence' | 'experienceYears') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const sortedCandidates = [...candidates]
    .filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.role.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (sortOrder === 'asc') return valA - valB;
      return valB - valA;
    });

  const inspectedCandidate = candidates.find(c => c.id === inspectedCandId) || sortedCandidates[0];

  // Export functions
  const exportCSV = () => {
    const headers = ['Rank', 'Name', 'Role', 'Recent Company', 'Experience Years', 'Semantic Match Score', 'Confidence', 'Fit Grade'];
    const rows = sortedCandidates.map((c, i) => [
      i + 1,
      c.name,
      c.role,
      c.recentCompany,
      c.experienceYears,
      `${c.matchScore}%`,
      `${c.confidence}%`,
      c.matchGrade
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `TalentSense_AI_Ranking_${selectedJobId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    apiService.addLog('export', `Exported AI Ranking Matrix for Job ID ${selectedJobId} to CSV format.`, 'success');
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sortedCandidates, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `TalentSense_AI_Ranking_${selectedJobId}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);

    apiService.addLog('export', `Exported AI Ranking Matrix for Job ID ${selectedJobId} to JSON schema format.`, 'success');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 flex flex-col gap-8">
      
      {/* Top section with job selection and exports */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6 text-left">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">AI Ranking Hub</h1>
          <p className="text-xs text-slate-500">Analyze real-time similarity metrics and explainable matching rationale computed across target pools.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Active Job Selector */}
          <select 
            value={selectedJobId}
            onChange={(e) => setSelectedJobId(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {jobs.map((job) => (
              <option key={job.id} value={job.id}>
                Pipeline: {job.title} ({job.department})
              </option>
            ))}
          </select>

          {/* Re-compute Button */}
          <button 
            onClick={handleComputeMatrix}
            disabled={isProcessing}
            className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-600 hover:bg-blue-100 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
            <span className="text-xs font-bold">Refresh FAISS</span>
          </button>

          {/* Download dropdown controls */}
          <button 
            onClick={exportCSV}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-xs text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>CSV</span>
          </button>
          <button 
            onClick={exportJSON}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-xs text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <FileJson className="w-4 h-4 text-purple-600" />
            <span>JSON</span>
          </button>
        </div>
      </div>

      {/* Main Layout: Matrix Table left (8 cols), Explainability Panel right (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Table Matrix Component (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Table Header controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200/80 p-4 rounded-xl shadow-xs">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search candidates in active matrix..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-blue-500 focus:bg-white"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Sort order priority:</span>
              <span className="text-blue-600 font-extrabold uppercase">{sortField} ({sortOrder.toUpperCase()})</span>
            </div>
          </div>

          {/* Matrix Table */}
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-extrabold text-slate-500 uppercase tracking-wider">
                    <th className="py-4 px-5 font-bold">Rank</th>
                    <th className="py-4 px-5 font-bold">Candidate</th>
                    <th 
                      onClick={() => handleSort('experienceYears')}
                      className="py-4 px-5 font-bold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                    >
                      <div className="flex items-center gap-1">
                        Experience
                        <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('matchScore')}
                      className="py-4 px-5 font-bold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                    >
                      <div className="flex items-center gap-1">
                        Semantic Match
                        <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </th>
                    <th 
                      onClick={() => handleSort('confidence')}
                      className="py-4 px-5 font-bold cursor-pointer hover:bg-slate-100 transition-colors select-none"
                    >
                      <div className="flex items-center gap-1">
                        Confidence
                        <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                    </th>
                    <th className="py-4 px-5 font-bold text-right">Alignment Node</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
                  {sortedCandidates.map((cand, index) => (
                    <tr 
                      key={cand.id}
                      onClick={() => setInspectedCandId(cand.id)}
                      className={`hover:bg-slate-50/80 transition-colors cursor-pointer ${
                        inspectedCandId === cand.id ? 'bg-blue-50/30 font-semibold text-slate-900' : ''
                      }`}
                    >
                      {/* Rank */}
                      <td className="py-4 px-5 font-mono font-bold text-slate-400">
                        #{index + 1}
                      </td>
                      
                      {/* Name/Avatar info */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 bg-gradient-to-br ${cand.avatarBg} rounded-lg flex items-center justify-center text-white font-extrabold text-[11px]`}>
                            {cand.avatarInitials}
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-800 block text-xs sm:text-sm">{cand.name}</span>
                            <span className="text-[10px] text-slate-400 block">{cand.role}</span>
                          </div>
                        </div>
                      </td>

                      {/* Exp */}
                      <td className="py-4 px-5">
                        <span className="text-slate-700 font-semibold">{cand.experienceYears} Years</span>
                        <span className="text-[9px] text-slate-400 block">{cand.recentCompany}</span>
                      </td>

                      {/* Score */}
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[#2563EB] font-mono">{cand.matchScore}%</span>
                          <span className={`text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                            cand.matchScore >= 90 ? 'bg-emerald-50 text-emerald-700' :
                            cand.matchScore >= 80 ? 'bg-blue-50 text-blue-700' :
                            'bg-amber-50 text-amber-700'
                          }`}>
                            {cand.matchGrade.split(' ')[0]}
                          </span>
                        </div>
                      </td>

                      {/* Confidence */}
                      <td className="py-4 px-5 font-mono font-bold text-purple-600">
                        {cand.confidence}%
                      </td>

                      {/* Action Node */}
                      <td className="py-4 px-5 text-right">
                        <button className="px-3 py-1.5 border border-slate-200 hover:border-slate-300 rounded-lg text-[10px] font-bold text-slate-700 bg-white transition-colors">
                          Analyze Match
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Explainability Side-Panel (4 cols) */}
        <div className="lg:col-span-4 sticky top-24">
          {inspectedCandidate ? (
            <div className="bg-white border border-slate-200 rounded-[24px] overflow-hidden shadow-xl text-left flex flex-col justify-between">
              
              {/* Sidebar Header */}
              <div className="bg-slate-900 text-white p-6 relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_120%_120%,rgba(99,102,241,0.15),transparent)] pointer-events-none" />
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-[#7C3AED] bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                    Explainability Node
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{inspectedCandidate.id}</span>
                </div>
                
                <h3 className="text-lg font-bold font-display text-white mt-2">{inspectedCandidate.name}</h3>
                <p className="text-xs text-slate-400 font-normal">{inspectedCandidate.role}</p>

                {/* Score Indicators inside the header */}
                <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-800">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest block">Match Index</span>
                    <span className="text-xl font-black text-[#2563EB] font-mono">{inspectedCandidate.matchScore}%</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-widest block">AI Confidence</span>
                    <span className="text-xl font-black text-[#7C3AED] font-mono">{inspectedCandidate.confidence}%</span>
                  </div>
                </div>
              </div>

              {/* Sidebar Body */}
              <div className="p-6 space-y-6 max-h-[440px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                
                {/* Confidence Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    <span>Alignment confidence gauge</span>
                    <span className="text-purple-600 font-extrabold">{inspectedCandidate.confidence}% Confidence</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-[#7C3AED]" style={{ width: `${inspectedCandidate.confidence}%` }} />
                  </div>
                </div>

                {/* Explainable Rationale */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Decision Explanation (Gemini)</span>
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4">
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {inspectedCandidate.explanation}
                    </p>
                  </div>
                </div>

                {/* Overlaps / Strengths */}
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider block flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    Identified Strengths
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {inspectedCandidate.strengths.map((str, idx) => (
                      <div key={idx} className="bg-emerald-50/50 border border-emerald-100/50 rounded-lg px-3 py-2 text-xs text-slate-700 font-medium">
                        {str}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gaps Analysis */}
                <div className="space-y-2.5">
                  <span className="text-[10px] uppercase font-bold text-amber-600 tracking-wider block flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    Gaps & Skills Deficit
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {inspectedCandidate.missingSkills.map((ms, idx) => (
                      <div key={idx} className="bg-amber-50/30 border border-amber-100/45 rounded-lg px-3 py-2 text-xs text-slate-600 font-medium">
                        {ms}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Sidebar Action Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-400">FAISS Search Matching</span>
                <button 
                  onClick={() => window.open(`mailto:${inspectedCandidate.email}`)}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer flex items-center gap-1"
                >
                  Contact Candidate
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-[24px] p-12 text-center text-slate-400">
              Select a candidate in the matrix table to open their explainable decision panel.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
