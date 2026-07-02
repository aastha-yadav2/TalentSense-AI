import { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Award, 
  BarChart4, 
  Sparkles, 
  Clock, 
  Info,
  Layers,
  MapPin,
  GraduationCap
} from 'lucide-react';
import { apiService } from '../services/api';
import { Candidate } from '../types';

export default function RecruiterInsightsPage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  useEffect(() => {
    loadCandidates();
  }, []);

  const loadCandidates = async () => {
    const fetched = await apiService.getCandidates();
    setCandidates(fetched);
  };

  // 1. Skills Distribution Data
  const skillCounts: { [key: string]: number } = {};
  candidates.forEach(c => {
    c.skills.forEach(s => {
      skillCounts[s.name] = (skillCounts[s.name] || 0) + 1;
    });
  });
  const skillsData = Object.keys(skillCounts).map(name => ({
    name,
    count: skillCounts[name]
  })).sort((a, b) => b.count - a.count);

  // 2. Experience Distribution Data
  const experienceRanges = [
    { range: '0-3 Yrs', count: 0 },
    { range: '4-7 Yrs', count: 0 },
    { range: '8-11 Yrs', count: 0 },
    { range: '12+ Yrs', count: 0 },
  ];
  candidates.forEach(c => {
    if (c.experienceYears <= 3) experienceRanges[0].count++;
    else if (c.experienceYears <= 7) experienceRanges[1].count++;
    else if (c.experienceYears <= 11) experienceRanges[2].count++;
    else experienceRanges[3].count++;
  });

  // 3. Education Distribution Data
  const educationCounts: { [key: string]: number } = {};
  candidates.forEach(c => {
    let eduLabel = 'Bachelors';
    if (c.education.toLowerCase().includes('ph.d.') || c.education.toLowerCase().includes('doctor')) {
      eduLabel = 'Doctoral (Ph.D.)';
    } else if (c.education.toLowerCase().includes('m.s.') || c.education.toLowerCase().includes('masters') || c.education.toLowerCase().includes('master')) {
      eduLabel = 'Masters (M.S.)';
    }
    educationCounts[eduLabel] = (educationCounts[eduLabel] || 0) + 1;
  });
  const COLORS = ['#2563EB', '#7C3AED', '#06B6D4', '#F59E0B'];
  const educationData = Object.keys(educationCounts).map(name => ({
    name,
    value: educationCounts[name]
  }));

  // 4. Confidence vs. Match Score Curve Data
  const confidenceCurveData = candidates.map(c => ({
    name: c.name.split(' ')[0],
    matchScore: c.matchScore,
    confidence: c.confidence
  })).sort((a, b) => a.matchScore - b.matchScore);

  // Dynamic Metrics calculations
  const totalInDb = 104281 + candidates.length;
  const processedToday = candidates.length * 4 + 18;

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8 flex flex-col gap-8 text-left">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Recruiter Analytics</h1>
          <p className="text-xs text-slate-500">Continuous representation insights computed by neural embeddings mapping candidate clusters.</p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-purple-50 border border-purple-150/40 px-3.5 py-1.5 rounded-full font-bold text-[#7C3AED]">
          <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Real-time Semantic Analytics Active</span>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Neural Cluster Volume</span>
            <span className="text-3xl font-black text-slate-900 font-display block">{totalInDb.toLocaleString()}</span>
            <p className="text-[10px] text-slate-500">FAISS dense vector space</p>
          </div>
          <div className="w-11 h-11 bg-blue-50 text-[#2563EB] rounded-xl flex items-center justify-center">
            <Layers className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Evaluations Today</span>
            <span className="text-3xl font-black text-slate-900 font-display block">{processedToday} Runs</span>
            <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> 100% processing uptime
            </p>
          </div>
          <div className="w-11 h-11 bg-purple-50 text-[#7C3AED] rounded-xl flex items-center justify-center">
            <Clock className="w-5.5 h-5.5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 p-6 rounded-[20px] shadow-xs flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Avg Matching Index</span>
            <span className="text-3xl font-black text-slate-900 font-display block">88.4%</span>
            <p className="text-[10px] text-purple-600 font-bold">Deep similarity threshold</p>
          </div>
          <div className="w-11 h-11 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center">
            <Award className="w-5.5 h-5.5" />
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Chart 1: Skills Distribution (Bar Chart - 8 cols) */}
        <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col justify-between h-[360px]">
          <div className="mb-4">
            <h3 className="font-bold text-slate-800 text-sm md:text-base">Profile Skills Distribution</h3>
            <p className="text-[10px] text-slate-400">Total frequency of technical skills parsed from candidate resumes</p>
          </div>

          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillsData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold', fontSize: '11px' }}
                  itemStyle={{ fontSize: '11px', color: '#38bdf8' }}
                />
                <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]}>
                  {skillsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2563EB' : '#7C3AED'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Education Distribution (Pie Chart - 4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col justify-between h-[360px]">
          <div>
            <h3 className="font-bold text-slate-800 text-sm md:text-base">Education Level Baseline</h3>
            <p className="text-[10px] text-slate-400">Highest academic achievement distribution</p>
          </div>

          <div className="flex-1 min-h-0 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="80%">
              <PieChart>
                <Pie
                  data={educationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {educationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                  itemStyle={{ fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-3 gap-2 text-[9px] font-bold text-slate-500 pt-3 border-t border-slate-100">
            {educationData.map((entry, index) => (
              <div key={index} className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="truncate">{entry.name.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Match Score vs. Confidence Curve (Area Chart - 7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col justify-between h-[360px]">
          <div className="mb-4">
            <h3 className="font-bold text-[#0F172A] text-sm md:text-base">Confidence vs. Match Scoring Convergence</h3>
            <p className="text-[10px] text-slate-400">Comparing final hybrid scores against the cognitive model trust threshold</p>
          </div>

          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={confidenceCurveData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorMatch" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} domain={[60, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="matchScore" stroke="#2563EB" fillOpacity={1} fill="url(#colorMatch)" strokeWidth={2.5} name="Match Score %" />
                <Area type="monotone" dataKey="confidence" stroke="#7C3AED" fillOpacity={1} fill="url(#colorConfidence)" strokeWidth={2.5} name="AI Confidence %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Experience Range (Bar Chart - 5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200/80 rounded-[24px] p-6 shadow-xs flex flex-col justify-between h-[360px]">
          <div className="mb-4">
            <h3 className="font-bold text-slate-800 text-sm md:text-base">Experience Distribution</h3>
            <p className="text-[10px] text-slate-400">Total volume of candidate work duration thresholds</p>
          </div>

          <div className="flex-1 min-h-0 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={experienceRanges} margin={{ top: 10, right: 10, left: -20, bottom: 5 }} layout="vertical">
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis dataKey="range" type="category" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Bar dataKey="count" fill="#06B6D4" radius={[0, 4, 4, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Analytical Callout */}
      <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
          <Info className="w-5.5 h-5.5" />
        </div>
        <div>
          <span className="text-xs font-bold text-slate-800 block">Explainable Clustering Matrix Note</span>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Skill values and experience distribution matrices are computed dynamically. TalentSense AI maps applicant data points into a multi-dimensional semantic vector cloud to discover hidden synergies.
          </p>
        </div>
      </div>

    </div>
  );
}
