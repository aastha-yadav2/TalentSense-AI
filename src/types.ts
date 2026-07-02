export interface Candidate {
  id: string;
  name: string;
  role: string;
  matchScore: number;
  confidence: number; // 0-100
  email: string;
  phone: string;
  location: string;
  experienceYears: number;
  education: string;
  matchGrade: string; // "Exceptional Fit", "Strong Fit", "Highly Compatible", "Developing Fit"
  avatarBg: string;
  avatarInitials: string;
  strengths: string[];
  missingSkills: string[];
  explanation: string;
  summary: string;
  recentCompany: string;
  skills: { name: string; proficiency: number }[];
  workHistory: {
    role: string;
    company: string;
    duration: string;
    description: string;
  }[];
}

export interface JobDescription {
  id: string;
  title: string;
  department: string;
  location: string;
  dateCreated: string;
  status: 'Active' | 'Completed' | 'Pending';
  descriptionText: string;
  skillsRequired: string[];
}

export interface RankingResult {
  candidateId: string;
  score: number;
  confidence: number;
  rank: number;
  strengths: string[];
  missingSkills: string[];
  explanation: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: 'search' | 'rank' | 'export' | 'system';
  message: string;
  status: 'success' | 'warning' | 'info';
}
