import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Briefcase, 
  Mail, 
  Phone, 
  GraduationCap, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  X,
  FileText,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Brain,
  Sliders,
  Award
} from 'lucide-react';
import { apiService } from '../services/api';
import { Candidate } from '../types';

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('All');
  const [minExp, setMinExp] = useState(0);
  const [selectedCandId, setSelectedCandId] = useState<string | null>("cand_1"); // Default to sophia
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    const fetched = await apiService.getCandidates();
    setCandidates(fetched);
  };

  // Filter candidates based on user selections
  const filteredCandidates = candidates.filter(cand => {
    const matchesSearch = cand.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cand.role.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cand.strengths.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGrade = selectedGrade === 'All' || cand.matchGrade === selectedGrade;
    const matchesExp = cand.experienceYears >= minExp;
    return matchesSearch && matchesGrade && matchesExp;
  });

  // Paginated candidates
  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const paginatedCandidates = filteredCandidates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const selectedCandidate = candidates.find(c => c.id === selectedCandId) || candidates[0];

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 flex flex-col gap-8">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="text-left">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Candidate Directory</h1>
          <p className="text-xs text-slate-500">Explore, search, and analyze indexed talent profiles parsed by the sentence transformer pipeline.</p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-slate-100 border border-slate-200/50 px-3.5 py-1.5 rounded-full font-bold text-slate-500">
          <Database className="w-4 h-4 text-blue-600" />
          <span>{filteredCandidates.length} Matches Found</span>
        </div>
      </div>

      {/* Main Grid: Filters on top, List left (7 cols), Preview right (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Search + Filter Bar + List (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Interactive Filters Panel */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder="Search name, role, skills, strengths..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-blue-500 focus:bg-white"
                />
              </div>

              {/* Match Grade Selector */}
              <div className="relative">
                <select 
                  value={selectedGrade}
                  onChange={(e) => { setSelectedGrade(e.target.value); setCurrentPage(1); }}
                  className="appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-xs focus:outline-none focus:border-blue-500 font-medium text-slate-600 cursor-pointer"
                >
                  <option value="All">All Fit Grades</option>
                  <option value="Exceptional Fit">Exceptional Fit</option>
                  <option value="Strong Fit">Strong Fit</option>
                  <option value="Highly Compatible">Highly Compatible</option>
                  <option value="Developing Fit">Developing Fit</option>
                </select>
                <Filter className="w-3.5 h-3.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Experience Slider Filter */}
            <div className="flex items-center justify-between gap-6 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                <Briefcase className="w-4 h-4 text-[#7C3AED]" />
                <span>Min Experience:</span>
                <span className="text-blue-600 font-extrabold">{minExp} Years</span>
              </div>
              <input 
                type="range"
                min="0"
                max="15"
                value={minExp}
                onChange={(e) => { setMinExp(Number(e.target.value)); setCurrentPage(1); }}
                className="w-48 accent-blue-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Candidates Cards List */}
          <div className="space-y-4">
            {paginatedCandidates.length === 0 ? (
              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-12 text-center text-slate-500">
                <Search className="w-8 h-8 mx-auto mb-3 text-slate-400 animate-bounce" />
                <p className="text-xs font-bold uppercase tracking-wider">No candidates match current criteria</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedGrade('All'); setMinExp(0); }}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              paginatedCandidates.map((cand) => (
                <div 
                  key={cand.id}
                  onClick={() => setSelectedCandId(cand.id)}
                  className={`border p-5 rounded-[20px] transition-all duration-200 cursor-pointer text-left flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                    selectedCandId === cand.id 
                      ? 'bg-blue-50/50 border-blue-500 ring-2 ring-blue-500/15' 
                      : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md'
                  }`}
                >
                  {/* Left content: Avatar + details */}
                  <div className="flex items-center gap-3.5">
                    <div className={`w-12 h-12 bg-gradient-to-br ${cand.avatarBg} rounded-xl flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
                      {cand.avatarInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">{cand.name}</h3>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          cand.matchGrade === 'Exceptional Fit' ? 'bg-emerald-50 text-emerald-700' :
                          cand.matchGrade === 'Strong Fit' ? 'bg-blue-50 text-blue-700' :
                          cand.matchGrade === 'Highly Compatible' ? 'bg-cyan-50 text-cyan-700' :
                          'bg-amber-50 text-amber-700'
                        }`}>
                          {cand.matchGrade}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-500">{cand.role}</p>
                      <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {cand.location} • {cand.experienceYears} Years Exp
                      </p>
                    </div>
                  </div>

                  {/* Right content: Scores */}
                  <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 w-full sm:w-auto shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="text-lg font-black text-[#2563EB] font-mono">{cand.matchScore}%</div>
                      <div className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Semantic Match</div>
                    </div>
                    <div className="h-8 w-px bg-slate-200 hidden sm:block" />
                    <button className="px-3.5 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-bold">
                      View Profile
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <span className="text-xs font-bold text-slate-500">
                Page {currentPage} of {totalPages}
              </span>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 flex items-center gap-1 cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

        {/* Right Side: Professional Resume Preview & AI Highlights (5 cols) */}
        <div className="lg:col-span-5 sticky top-24">
          
          {selectedCandidate ? (
            <div className="bg-white border border-slate-200 rounded-[24px] overflow-hidden shadow-xl flex flex-col text-left">
              
              {/* Preview Header */}
              <div className="bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white p-6 relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_120%_120%,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center font-extrabold text-sm text-white border border-white/20">
                      {selectedCandidate.avatarInitials}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-white font-display">{selectedCandidate.name}</h3>
                      <p className="text-[11px] text-blue-100 font-semibold">{selectedCandidate.role}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black text-white font-mono">{selectedCandidate.matchScore}%</div>
                    <span className="text-[8px] font-bold bg-white/20 text-white uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-xs">
                      {selectedCandidate.matchGrade}
                    </span>
                  </div>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 border-t border-white/10 pt-4 text-[10px] text-blue-50 font-normal">
                  <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 opacity-80" /> {selectedCandidate.email}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 opacity-80" /> {selectedCandidate.phone}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 opacity-80" /> {selectedCandidate.location}</span>
                  <span className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5 opacity-80" /> Mastered</span>
                </div>
              </div>

              {/* Preview Content Body */}
              <div className="p-6 space-y-6 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200">
                
                {/* AI Explanation Callout */}
                <div className="p-4 bg-slate-50 border-l-4 border-blue-500 rounded-r-xl space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#2563EB] tracking-wider">
                    <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
                    Gemini AI Matching Reasoning
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {selectedCandidate.explanation}
                  </p>
                </div>

                {/* Candidate Executive Summary */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Executive Summary</span>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    {selectedCandidate.summary}
                  </p>
                </div>

                {/* Core Skills Profile */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Proficiency Vectors</span>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedCandidate.skills.map((skill, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-[10px] font-semibold text-slate-700">
                          <span>{skill.name}</span>
                          <span>{skill.proficiency}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: `${skill.proficiency}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Strengths & Missing Skills Gap Analysis */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider block flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Core Strengths
                    </span>
                    <ul className="space-y-1.5">
                      {selectedCandidate.strengths.slice(0, 3).map((st, i) => (
                        <li key={i} className="text-[11px] text-slate-600 font-normal flex items-start gap-1">
                          <span className="text-emerald-500 mt-0.5 font-bold">•</span>
                          {st}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> Missing Vectors
                    </span>
                    <ul className="space-y-1.5">
                      {selectedCandidate.missingSkills.slice(0, 2).map((ms, i) => (
                        <li key={i} className="text-[11px] text-slate-500 font-normal flex items-start gap-1">
                          <span className="text-amber-500 mt-0.5 font-bold">•</span>
                          {ms}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Work History */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Employment Timeline</span>
                  {selectedCandidate.workHistory.map((work, index) => (
                    <div key={index} className="space-y-1 text-xs">
                      <div className="flex justify-between font-bold text-slate-800">
                        <span>{work.role}</span>
                        <span className="text-slate-400 font-normal">{work.duration}</span>
                      </div>
                      <div className="text-[11px] text-blue-600 font-semibold">{work.company}</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-normal pt-1">{work.description}</p>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-400">FAISS index node: {selectedCandidate.id}</span>
                <button 
                  onClick={() => window.open(`mailto:${selectedCandidate.email}`)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer"
                >
                  Schedule Interview
                </button>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-[24px] p-12 text-center text-slate-400">
              Select a candidate card to review their professional resume profile.
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

// Helper local icon component to resolve any local compile gaps
function Database({ className }: { className?: string }) {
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
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}
