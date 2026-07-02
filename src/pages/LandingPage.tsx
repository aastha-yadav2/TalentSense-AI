import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  FileJson, 
  Brain, 
  Cpu, 
  Database, 
  Code, 
  CheckCircle, 
  Github, 
  Terminal, 
  ChevronRight, 
  UserCheck, 
  Sliders,
  FileText,
  Activity,
  Award
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (route: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  // Mock interactive state for the Hero Visual Area
  const [activeCandidate, setActiveCandidate] = useState(0);

  const mockCandidates = [
    {
      name: "Sophia Martinez",
      role: "Lead Machine Learning Engineer",
      matchScore: 98,
      matchGrade: "Exceptional Fit",
      avatarBg: "from-blue-500 to-indigo-600",
      avatarInitials: "SM",
      explanation: "Sophia possesses deep expertise in Transformer architectures and vector databases, aligning with your high-scale semantic pipeline requirements. She possesses a proven track record of deploying robust PyTorch models in production environments.",
      strengths: ["Transformer Architectures", "Vector Similarity (FAISS/Pinecone)", "PyTorch & JAX"],
      gap: "Less experience with frontend React integrations (optional)."
    },
    {
      name: "Alex Chen",
      role: "Senior Full-Stack AI Engineer",
      matchScore: 92,
      matchGrade: "Strong Fit",
      avatarBg: "from-[#7C3AED] to-pink-600",
      avatarInitials: "AC",
      explanation: "Alex exhibits a perfect synergy between FastAPI backend construction and modern React UI. His integration of Sentence-Transformers into semantic applications aligns directly with the TalentSense product blueprint.",
      strengths: ["FastAPI & Python Core", "Tailwind CSS & React 19", "Semantic Embeddings"],
      gap: "Fewer academic publications in pure AI research."
    },
    {
      name: "Elena Rostova",
      role: "Senior Data Scientist",
      matchScore: 89,
      matchGrade: "Highly Compatible",
      avatarBg: "from-cyan-500 to-emerald-600",
      avatarInitials: "ER",
      explanation: "Elena brings strong foundational statistical knowledge and production experience with tabular and NLP pipelines. Her expertise in explainable AI mechanisms will significantly advance the transparency modules.",
      strengths: ["Explainable AI (SHAP/LIME)", "Statistical Modeling", "FAISS Clustering"],
      gap: "Limited experience with TypeScript-typed configurations."
    }
  ];

  const currentCand = mockCandidates[activeCandidate];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-500 selection:text-white font-sans antialiased overflow-x-hidden">
      
      {/* Sticky Navbar */}
      <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100/80 transition-all">
        <div className="max-w-[1280px] mx-auto px-8 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-xl flex items-center justify-center shadow-md shadow-blue-500/10 hover:rotate-6 transition-all duration-300">
              <Brain className="w-5.5 h-5.5 text-white animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#0F172A] leading-tight font-display">TalentSense AI</span>
              <span className="text-[10px] text-[#7C3AED] font-semibold uppercase tracking-wider">Explainable Hiring</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
            <a href="#hero" className="text-[#2563EB] hover:text-blue-700 transition-colors">Home</a>
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#workflow" className="hover:text-slate-900 transition-colors">Workflow</a>
            <a href="#technology" className="hover:text-slate-900 transition-colors">Technology</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-slate-900 transition-colors">
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('/dashboard')}
              className="px-6 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded-full shadow-lg shadow-blue-500/15 hover:bg-blue-700 hover:shadow-blue-500/25 active:scale-98 transition-all cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-12 pb-24 overflow-hidden">
        {/* Abstract Background Gradients */}
        <div className="absolute top-1/4 left-1/10 w-[500px] h-[500px] bg-blue-400/5 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/10 w-[600px] h-[600px] bg-purple-400/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100/50 w-fit"
              >
                <span className="flex h-2.5 w-2.5 rounded-full bg-[#2563EB] relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#2563EB]">Powered by Gemini AI</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-[#0F172A] font-display"
              >
                Hire Beyond Keywords with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#7C3AED] relative">Explainable AI<span className="absolute bottom-1 left-0 w-full h-[6px] bg-blue-100 -z-10 rounded-full"></span></span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-slate-500 leading-relaxed max-w-xl font-normal"
              >
                TalentSense AI intelligently understands Job Descriptions using Gemini AI, retrieves candidates through semantic search, ranks them using Hybrid AI Ranking, and explains every hiring decision.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap items-center gap-4 mt-4"
              >
                <button 
                  onClick={() => onNavigate('/dashboard')}
                  className="px-8 py-4 bg-[#0F172A] text-white rounded-xl font-bold shadow-xl shadow-slate-900/10 flex items-center gap-2.5 hover:bg-slate-800 hover:translate-y-[-2px] active:translate-y-0 transition-all cursor-pointer group"
                >
                  Start AI Ranking
                  <ArrowRight className="w-5 h-5 text-blue-400 group-hover:translate-x-1 transition-transform" />
                </button>
                <a 
                  href="#technology"
                  className="px-8 py-4 border border-slate-200 text-slate-700 bg-white rounded-xl font-bold hover:bg-slate-50 hover:text-slate-950 transition-all flex items-center gap-2"
                >
                  View Architecture
                </a>
              </motion.div>
            </div>

            {/* Interactive Premium Mockup Area */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="w-full aspect-[4/5] sm:aspect-square md:aspect-square lg:aspect-[4/5] xl:aspect-square bg-slate-50 rounded-[32px] border border-slate-200/60 p-6 relative overflow-hidden shadow-2xl flex flex-col justify-between">
                
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
                
                {/* Simulated Header */}
                <div className="flex justify-between items-center bg-white/60 backdrop-blur border border-slate-200/50 p-3 rounded-2xl shadow-xs z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="text-xs font-mono text-slate-400">FAISS Search Matching Pipeline</div>
                  <div className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px] font-bold">LIVE STATUS</div>
                </div>

                {/* Candidate Quick Switcher */}
                <div className="my-3 z-10">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 text-center">
                    Select Candidate to Inspect Decision Node
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {mockCandidates.map((cand, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveCandidate(idx)}
                        className={`px-2 py-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                          activeCandidate === idx 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10' 
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {cand.name.split(' ')[0]} ({cand.matchScore}%)
                      </button>
                    ))}
                  </div>
                </div>

                {/* Profile Card & Scoring details */}
                <motion.div 
                  key={activeCandidate}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-lg flex-1 flex flex-col justify-between z-10"
                >
                  {/* Candidate Primary Details */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 bg-gradient-to-tr ${currentCand.avatarBg} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                        {currentCand.avatarInitials}
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-slate-800 text-sm">{currentCand.name}</h3>
                        <p className="text-xs text-slate-400">{currentCand.role}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 font-mono">
                        {currentCand.matchScore}%
                      </div>
                      <span className="text-[9px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-full">
                        {currentCand.matchGrade}
                      </span>
                    </div>
                  </div>

                  {/* AI Explanation Box */}
                  <div className="mt-4 p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex-1 flex flex-col justify-between text-left">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-[#7C3AED] tracking-wider mb-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                        Gemini AI Explanation
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed font-normal">
                        {currentCand.explanation}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-slate-200/50">
                      <div className="text-[9px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">Key Match Criteria</div>
                      <div className="flex flex-wrap gap-1">
                        {currentCand.strengths.map((str, sIdx) => (
                          <span key={sIdx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                            {str}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Connecting lines background decoration */}
                <div className="absolute bottom-2 right-2 w-48 h-48 opacity-[0.06] pointer-events-none">
                  <svg viewBox="0 0 200 200" className="w-full h-full text-[#0F172A]">
                    <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6"/>
                    <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3"/>
                    <path d="M100 10v180M10 100h180" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="100" cy="20" r="6" fill="currentColor"/>
                    <circle cx="180" cy="100" r="6" fill="currentColor"/>
                  </svg>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-slate-50 py-12 border-y border-slate-150">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            
            <div className="flex flex-col items-center text-center p-4">
              <span className="text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mb-1">100K+</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Candidate Profiles</span>
            </div>

            <div className="flex flex-col items-center text-center p-4 border-l border-slate-200/80">
              <span className="text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mb-1">95%</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Ranking Accuracy</span>
            </div>

            <div className="flex flex-col items-center text-center p-4 border-l border-slate-200/80">
              <span className="text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mb-1">Top 100</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Ranked Candidates</span>
            </div>

            <div className="flex flex-col items-center text-center p-4 border-l border-slate-200/80">
              <span className="text-4xl font-extrabold text-[#0F172A] tracking-tight font-display mb-1">&lt; 2s</span>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Semantic Search</span>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-8 text-center">
          
          {/* Section Header */}
          <div className="max-w-2xl mx-auto mb-16 flex flex-col items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] bg-blue-50 px-3.5 py-1 rounded-full">
              Full Spectrum Intelligence
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] font-display">
              Advanced Candidate Evaluation Architecture
            </h2>
            <div className="h-1 w-16 bg-blue-600 rounded-full my-2" />
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Every step of our retrieval and matching process is driven by state-of-the-art representation models, engineered to discover matches that standard keyword filters routinely overlook.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Feature 1 */}
            <div className="bg-slate-50/60 hover:bg-white border border-slate-200/50 hover:border-blue-200 p-8 rounded-[20px] text-left transition-all duration-300 shadow-xs hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#2563EB] mb-6 group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-300">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">Gemini Job Intelligence</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Deeply analyzes complex job requirements, parses implicit skills, and converts multi-paragraph job specifications into key semantic concept criteria.
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-50/60 hover:bg-white border border-slate-200/50 hover:border-blue-200 p-8 rounded-[20px] text-left transition-all duration-300 shadow-xs hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-[#7C3AED] mb-6 group-hover:bg-[#7C3AED] group-hover:text-white transition-colors duration-300">
                  <UserCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">Candidate Intelligence Engine</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Normalizes and structures raw resumes, mapping temporal trends, responsibility weightings, and specialized engineering certifications automatically.
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-50/60 hover:bg-white border border-slate-200/50 hover:border-blue-200 p-8 rounded-[20px] text-left transition-all duration-300 shadow-xs hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-[#06B6D4] mb-6 group-hover:bg-[#06B6D4] group-hover:text-white transition-colors duration-300">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">Semantic Search</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Leverages sentence transformers and dense FAISS vector tables to run mathematical similarity queries, pulling candidates fitting conceptual intents instantly.
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-[#06B6D4] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-50/60 hover:bg-white border border-slate-200/50 hover:border-blue-200 p-8 rounded-[20px] text-left transition-all duration-300 shadow-xs hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">Hybrid Ranking</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Balances deep neural relevance and high-dimensional semantic scores with exact skill-match parameters, delivering highly balanced candidate matrices.
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>

            {/* Feature 5 */}
            <div className="bg-slate-50/60 hover:bg-white border border-slate-200/50 hover:border-blue-200 p-8 rounded-[20px] text-left transition-all duration-300 shadow-xs hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600 mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors duration-300">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">Explainable AI</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Bypasses black-box operations. Generates explicit human-understandable narratives parsing strengths, capability gaps, and contextual alignment.
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>

            {/* Feature 6 */}
            <div className="bg-slate-50/60 hover:bg-white border border-slate-200/50 hover:border-blue-200 p-8 rounded-[20px] text-left transition-all duration-300 shadow-xs hover:shadow-xl hover:translate-y-[-4px] flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  <FileJson className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#0F172A] mb-3">Submission Generator</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Automatically structures finalized lists into standard compliant CSV or JSON blueprints, ready for seamless deployment into ATS workflows.
                </p>
              </div>
              <div className="mt-6 flex items-center text-xs font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn more <ChevronRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-24 bg-slate-50 border-y border-slate-150 relative">
        <div className="max-w-[1280px] mx-auto px-8">
          
          {/* Section Header */}
          <div className="max-w-2xl mx-auto text-center mb-20 flex flex-col items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED] bg-purple-50 px-3.5 py-1 rounded-full">
              Seamless Integration Flow
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] font-display">
              End-to-End Evaluation Workflow
            </h2>
            <div className="h-1 w-16 bg-[#7C3AED] rounded-full my-2" />
            <p className="text-slate-500 text-sm">
              Discover how raw hiring profiles and job requirements move seamlessly through our cognitive processing pipeline.
            </p>
          </div>

          {/* Timeline Layout */}
          <div className="relative">
            {/* Main connecting track */}
            <div className="absolute top-[28px] left-[5%] right-[5%] h-1 bg-gradient-to-r from-blue-500 via-[#7C3AED] to-emerald-500 hidden lg:block rounded-full opacity-40" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-8 relative">
              
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center text-blue-600 font-bold shadow-md shadow-blue-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <FileText className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">1. Job Specs</h4>
                  <p className="text-[11px] text-slate-400">Paste job requirements</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-blue-500 flex items-center justify-center text-blue-600 font-bold shadow-md shadow-blue-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <Brain className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">2. AI Analysis</h4>
                  <p className="text-[11px] text-slate-400">Gemini criteria mapping</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-[#7C3AED] flex items-center justify-center text-[#7C3AED] font-bold shadow-md shadow-purple-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <UserCheck className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">3. Candidate DB</h4>
                  <p className="text-[11px] text-slate-400">Structure resume profiles</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-[#7C3AED] flex items-center justify-center text-[#7C3AED] font-bold shadow-md shadow-purple-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <Cpu className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">4. Embeddings</h4>
                  <p className="text-[11px] text-slate-400">Generate neural vectors</p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-[#7C3AED] flex items-center justify-center text-[#7C3AED] font-bold shadow-md shadow-purple-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <Search className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">5. FAISS Search</h4>
                  <p className="text-[11px] text-slate-400">Retrieve semantic matches</p>
                </div>
              </div>

              {/* Step 6 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center text-emerald-600 font-bold shadow-md shadow-emerald-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <Layers className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">6. AI Ranking</h4>
                  <p className="text-[11px] text-slate-400">Hybrid scoring pass</p>
                </div>
              </div>

              {/* Step 7 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center text-emerald-600 font-bold shadow-md shadow-emerald-500/10 group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <Sparkles className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">7. Explanations</h4>
                  <p className="text-[11px] text-slate-400">Actionable textual rationales</p>
                </div>
              </div>

              {/* Step 8 */}
              <div className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-[#0F172A] border-2 border-[#0F172A] flex items-center justify-center text-white font-bold shadow-md group-hover:scale-110 transition-transform duration-300 relative z-10">
                  <FileJson className="w-5.5 h-5.5" />
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-extrabold text-[#0F172A] uppercase tracking-wider mb-1">8. Submission</h4>
                  <p className="text-[11px] text-slate-400">Export structured bundles</p>
                </div>
              </div>

            </div>
          </div>

          {/* Detailed Callout */}
          <div className="mt-16 p-8 bg-white border border-slate-200/60 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-[#7C3AED]">
                <Activity className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm md:text-base">Ready to evaluate candidates dynamically?</h4>
                <p className="text-xs text-slate-400 mt-0.5">Explore how our hybrid pipelines compute embeddings and similarity indices under 2 seconds.</p>
              </div>
            </div>
            <button 
              onClick={() => onNavigate('/dashboard')}
              className="px-6 py-3 bg-[#0F172A] text-white hover:bg-slate-800 text-xs font-bold rounded-xl shadow-md transition-all whitespace-nowrap cursor-pointer flex items-center gap-2"
            >
              Access Dashboard
              <ArrowRight className="w-4 h-4 text-blue-400" />
            </button>
          </div>

        </div>
      </section>

      {/* Technology Stack Section */}
      <section id="technology" className="py-24 bg-white relative">
        <div className="max-w-[1280px] mx-auto px-8">
          
          {/* Section Header */}
          <div className="max-w-2xl mx-auto text-center mb-16 flex flex-col items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#06B6D4] bg-cyan-50 px-3.5 py-1 rounded-full">
              Built on Modern Standards
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] font-display">
              The Technology Stack
            </h2>
            <div className="h-1 w-16 bg-[#06B6D4] rounded-full my-2" />
            <p className="text-slate-500 text-sm">
              We leverage production-ready, highly parallel algorithms and cognitive API platforms to achieve responsive, high-precision outcomes.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            
            {/* Tech 1 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-[#2563EB]">
                <Code className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">React 19</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Frontend Core</span>
            </div>

            {/* Tech 2 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-[#7C3AED]">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">TypeScript</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Typed Verification</span>
            </div>

            {/* Tech 3 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-[#06B6D4]">
                <Sliders className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">Tailwind v4</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Design System</span>
            </div>

            {/* Tech 4 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-emerald-600">
                <Terminal className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">FastAPI</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Backend REST</span>
            </div>

            {/* Tech 5 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-pink-600">
                <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">Gemini AI</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Cognitive reasoning</span>
            </div>

            {/* Tech 6 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-orange-600">
                <Brain className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">Sentence Trans.</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Vector Embeddings</span>
            </div>

            {/* Tech 7 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-indigo-600">
                <Database className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">FAISS</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Similarity Index</span>
            </div>

            {/* Tech 8 */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:border-blue-200 transition-all duration-300">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md mb-4 text-blue-600">
                <CheckCircle className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-[#0F172A]">Python 3.11</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-1">Data Pipeline</span>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0F172A] text-white relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-8 relative z-10 text-center">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
            <div className="w-12 h-12 bg-blue-500/25 border border-blue-500/35 rounded-2xl flex items-center justify-center mb-2">
              <Award className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight font-display">
              National AI Hackathon Entry
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              We designed TalentSense AI to represent the absolute pinnacle of explainable hiring technology. Our fully integrated frontend is optimized for immediate evaluation.
            </p>
            <button 
              onClick={() => onNavigate('/dashboard')}
              className="mt-4 px-8 py-4 bg-[#2563EB] text-white hover:bg-blue-600 text-sm font-extrabold rounded-xl shadow-lg shadow-blue-500/25 hover:translate-y-[-2px] transition-all cursor-pointer flex items-center gap-2"
            >
              Launch Interactive Sandbox
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-[1280px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400 font-medium">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[#0F172A] text-white rounded-md flex items-center justify-center text-[10px] font-bold">
              TS
            </div>
            <span>© 2026 TalentSense AI. Created for National AI Hackathon. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-slate-600 transition-colors">Features</a>
            <a href="#workflow" className="hover:text-slate-600 transition-colors">Workflow</a>
            <a href="#technology" className="hover:text-slate-600 transition-colors">Architecture</a>
            <span className="text-[#0F172A] font-bold">Built with Gemini AI & FastAPI</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
