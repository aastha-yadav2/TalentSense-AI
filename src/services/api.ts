import axios from 'axios';
import { Candidate, JobDescription, ActivityLog } from '../types';
import { INITIAL_CANDIDATES, INITIAL_JOBS, INITIAL_LOGS } from '../data/mockData';

// Configurable base URL via localStorage (settable in Settings)
const getApiUrl = () => {
  return localStorage.getItem('TALENTSENSE_BACKEND_URL') || '/api';
};

export const apiClient = axios.create({
  baseURL: getApiUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Sync base URL if modified in Settings
export const updateApiBaseUrl = (newUrl: string) => {
  localStorage.setItem('TALENTSENSE_BACKEND_URL', newUrl);
  apiClient.defaults.baseURL = newUrl;
};

// In-Memory state for interactive demonstration fallback
let localCandidates: Candidate[] = [...INITIAL_CANDIDATES];
let localJobs: JobDescription[] = [...INITIAL_JOBS];
let localLogs: ActivityLog[] = [...INITIAL_LOGS];

export const apiService = {
  // Candidate Endpoints
  async getCandidates(): Promise<Candidate[]> {
    try {
      const response = await apiClient.get('/candidates');
      if (response.data && Array.isArray(response.data)) {
        return response.data;
      }
      return localCandidates;
    } catch (e) {
      console.warn('Backend /candidates offline, falling back to cached local dataset.', e);
      return localCandidates;
    }
  },

  async getCandidateById(id: string): Promise<Candidate | null> {
    try {
      const response = await apiClient.get(`/candidates/${id}`);
      return response.data;
    } catch (e) {
      console.warn(`Backend candidate retrieval failed for ID ${id}, using local mock.`, e);
      return localCandidates.find(c => c.id === id) || null;
    }
  },

  async addCandidate(candidate: Omit<Candidate, 'id' | 'matchScore' | 'confidence' | 'matchGrade' | 'avatarBg' | 'avatarInitials'>): Promise<Candidate> {
    const initials = candidate.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const bgList = [
      'from-blue-500 to-indigo-600',
      'from-[#7C3AED] to-pink-600',
      'from-cyan-500 to-emerald-600',
      'from-orange-500 to-red-600'
    ];
    const randomBg = bgList[Math.floor(Math.random() * bgList.length)];
    
    const newCandidate: Candidate = {
      ...candidate,
      id: `cand_${Date.now()}`,
      matchScore: Math.floor(Math.random() * 25) + 70, // 70 - 95
      confidence: Math.floor(Math.random() * 15) + 80, // 80 - 95
      matchGrade: "Strong Fit",
      avatarBg: randomBg,
      avatarInitials: initials,
      strengths: candidate.strengths.length > 0 ? candidate.strengths : ["Core Problem Solving", "Analytical Thinking"],
      missingSkills: candidate.missingSkills.length > 0 ? candidate.missingSkills : ["Specific enterprise architecture experience"],
      explanation: candidate.explanation || "This candidate matches the key semantic indicators.",
    };

    try {
      const response = await apiClient.post('/candidates', newCandidate);
      if (response.data) {
        localCandidates.unshift(response.data);
        return response.data;
      }
    } catch (e) {
      console.warn('Backend candidate registration offline, caching locally.', e);
    }

    localCandidates.unshift(newCandidate);
    this.addLog('system', `Candidate profile registered: ${newCandidate.name} (${newCandidate.role})`, 'success');
    return newCandidate;
  },

  // Job Description Endpoints
  async getJobs(): Promise<JobDescription[]> {
    try {
      const response = await apiClient.get('/jobs');
      if (response.data && Array.isArray(response.data)) {
        return response.data;
      }
      return localJobs;
    } catch (e) {
      console.warn('Backend /jobs offline, returning local job specifications.', e);
      return localJobs;
    }
  },

  async addJob(job: Omit<JobDescription, 'id' | 'dateCreated' | 'status'>): Promise<JobDescription> {
    const newJob: JobDescription = {
      ...job,
      id: `job_${Date.now()}`,
      dateCreated: new Date().toISOString().split('T')[0],
      status: 'Active',
    };

    try {
      const response = await apiClient.post('/jobs', newJob);
      if (response.data) {
        localJobs.unshift(response.data);
        return response.data;
      }
    } catch (e) {
      console.warn('Backend job posting offline, caching locally.', e);
    }

    localJobs.unshift(newJob);
    this.addLog('system', `New job requirement registered: ${newJob.title}`, 'info');
    return newJob;
  },

  // AI Matching and Ranking Trigger (FAISS & Sentence Transformers trigger)
  async triggerRanking(jobId: string, customThreshold?: number): Promise<Candidate[]> {
    const threshold = customThreshold || 75;
    this.addLog('search', `FAISS similarity database scanning against active weights...`, 'info');
    
    try {
      const response = await apiClient.post(`/rank`, { jobId, threshold });
      if (response.data && Array.isArray(response.data)) {
        // Update local memory if live backend processed it
        localCandidates = response.data;
        return response.data;
      }
    } catch (e) {
      console.warn('Backend ranking services offline, executing local simulation heuristics.', e);
    }

    // High fidelity simulated ranking logic based on job-match
    const targetJob = localJobs.find(j => j.id === jobId);
    if (targetJob) {
      localCandidates = localCandidates.map(cand => {
        // Calculate dynamic matches based on skills overlap
        const matchedSkills = cand.skills.filter(s => 
          targetJob.skillsRequired.some(req => req.toLowerCase().includes(s.name.toLowerCase()))
        );
        const matchPercent = Math.min(
          99,
          Math.max(
            50,
            Math.floor((matchedSkills.length / targetJob.skillsRequired.length) * 40) + 55 + Math.floor(Math.random() * 8)
          )
        );
        
        let grade = "Developing Fit";
        if (matchPercent >= 92) grade = "Exceptional Fit";
        else if (matchPercent >= 85) grade = "Strong Fit";
        else if (matchPercent >= 75) grade = "Highly Compatible";

        return {
          ...cand,
          matchScore: matchPercent,
          matchGrade: grade,
          confidence: Math.floor(Math.random() * 10) + 88,
        };
      }).sort((a, b) => b.matchScore - a.matchScore);
    }

    this.addLog('rank', `Ranking matrix computed. Found ${localCandidates.filter(c => c.matchScore >= threshold).length} matches above threshold.`, 'success');
    return localCandidates;
  },

  // Activity Logs Endpoints
  async getLogs(): Promise<ActivityLog[]> {
    try {
      const response = await apiClient.get('/logs');
      if (response.data && Array.isArray(response.data)) {
        localLogs = response.data;
        return response.data;
      }
    } catch (e) {
      console.warn('Backend /logs offline, returning local activity log.', e);
    }
    return localLogs;
  },

  addLog(type: ActivityLog['type'], message: string, status: ActivityLog['status'] = 'info'): ActivityLog {
    const newLog: ActivityLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      type,
      message,
      status
    };
    
    localLogs.unshift(newLog);
    if (localLogs.length > 25) localLogs.pop(); // Capacity limit

    // Fire and forget post to server
    apiClient.post('/logs', newLog).catch(err => {
      console.warn('Backend log sync offline:', err.message);
    });

    return newLog;
  }
};
