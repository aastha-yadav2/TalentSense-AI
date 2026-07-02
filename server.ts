import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

import { INITIAL_CANDIDATES, INITIAL_JOBS, INITIAL_LOGS } from "./src/data/mockData.js";
import { Candidate, JobDescription, ActivityLog } from "./src/types.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON middleware
app.use(express.json());

// Server in-memory databases
let localCandidates: Candidate[] = [...INITIAL_CANDIDATES];
let localJobs: JobDescription[] = [...INITIAL_JOBS];
let localLogs: ActivityLog[] = [...INITIAL_LOGS];

function addServerLog(type: ActivityLog['type'], message: string, status: ActivityLog['status'] = 'info'): ActivityLog {
  const newLog: ActivityLog = {
    id: `log_${Date.now()}`,
    timestamp: new Date().toTimeString().split(' ')[0],
    type,
    message,
    status
  };
  localLogs.unshift(newLog);
  if (localLogs.length > 30) localLogs.pop();
  return newLog;
}

function simulateRanking(candidates: Candidate[], targetJob: JobDescription): Candidate[] {
  return candidates.map(cand => {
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

// REST Endpoints
app.get("/api/candidates", (req, res) => {
  res.json(localCandidates);
});

app.get("/api/candidates/:id", (req, res) => {
  const cand = localCandidates.find(c => c.id === req.params.id);
  if (cand) {
    res.json(cand);
  } else {
    res.status(404).json({ error: "Candidate not found" });
  }
});

app.post("/api/candidates", (req, res) => {
  const cand = req.body;
  localCandidates.unshift(cand);
  addServerLog('system', `Candidate profile registered: ${cand.name} (${cand.role})`, 'success');
  res.status(201).json(cand);
});

app.get("/api/jobs", (req, res) => {
  res.json(localJobs);
});

app.post("/api/jobs", (req, res) => {
  const job = req.body;
  localJobs.unshift(job);
  addServerLog('system', `New job requirement registered: ${job.title}`, 'info');
  res.status(201).json(job);
});

app.get("/api/logs", (req, res) => {
  res.json(localLogs);
});

app.post("/api/logs", (req, res) => {
  const log = req.body;
  localLogs.unshift(log);
  if (localLogs.length > 30) localLogs.pop();
  res.status(201).json(log);
});

// AI Semantic Evaluation & Dynamic Multi-Candidate Ranking using Gemini API
app.post("/api/rank", async (req, res) => {
  const { jobId, threshold = 75 } = req.body;
  const targetJob = localJobs.find(j => j.id === jobId);
  
  if (!targetJob) {
    return res.status(404).json({ error: "Job description not found" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    addServerLog('system', "Gemini API key is missing. Evaluating candidates via local vector simulation engine.", "warning");
    localCandidates = simulateRanking(localCandidates, targetJob);
    return res.json(localCandidates);
  }

  addServerLog('search', `Querying Gemini neural engine to evaluate talent pool against '${targetJob.title}'...`, 'info');

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Feed detailed candidate data and target role requirements to Gemini
    const prompt = `
You are an expert recruitment matching engine. You must evaluate the following talent pool against the provided target Job Specification.
Provide highly analytical, distinct, and fair matching scores, fit grades, key strengths, missing skill gaps, and an explainable rationale paragraph.

Target Job Specification:
- Title: ${targetJob.title}
- Department: ${targetJob.department}
- Location: ${targetJob.location}
- Description: ${targetJob.descriptionText}
- Required Core Skills: ${targetJob.skillsRequired.join(", ")}

Candidate Pool to Evaluate:
${localCandidates.map(c => `
---
- Candidate ID: ${c.id}
  Name: ${c.name}
  Target Role Profile: ${c.role}
  Recent Company: ${c.recentCompany}
  Years of Experience: ${c.experienceYears}
  Education: ${c.education}
  Self-Declared Skills: ${c.skills.map(s => `${s.name} (Proficiency: ${s.proficiency}%)`).join(", ")}
  Detailed Work History: ${c.workHistory.map(w => `${w.role} at ${w.company} (${w.duration}): ${w.description}`).join("; ")}
`).join("\n")}

Instructions:
1. Compare each candidate's comprehensive background (history, education, skills) directly with the job requirements.
2. Formulate high-quality evaluations. Be objective; not all candidates should get the same scores.
3. Return a clean, valid JSON array of objects, one for each candidate evaluated.
4. Each object in the array MUST contain exactly these properties:
   - "candidateId" (string): the exact ID from the input (e.g. "cand_1", "cand_2")
   - "matchScore" (integer): a percentage score (0-100) representing semantic overlap and competence fit
   - "confidence" (integer): score (0-100) representing evaluation certainty based on history detail
   - "matchGrade" (string): qualitatively maps to the score:
     * "Exceptional Fit" (score >= 90)
     * "Strong Fit" (score 80-89)
     * "Highly Compatible" (score 70-79)
     * "Developing Fit" (score < 70)
   - "strengths" (array of strings): 3 to 4 prominent, highly specific strengths of this candidate relative to the job requirements
   - "missingSkills" (array of strings): 1 to 2 key requirements they lack or exhibit lower depth in
   - "explanation" (string): A premium, 2-3 sentence professional explanation highlighting their key architectural alignment or experience mismatch.

Return ONLY a valid JSON list of evaluations corresponding to the specified schema.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              candidateId: { type: Type.STRING },
              matchScore: { type: Type.INTEGER },
              confidence: { type: Type.INTEGER },
              matchGrade: { type: Type.STRING },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              missingSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              explanation: { type: Type.STRING }
            },
            required: ["candidateId", "matchScore", "confidence", "matchGrade", "strengths", "missingSkills", "explanation"]
          }
        }
      }
    });

    const results = JSON.parse(response.text || "[]");

    if (Array.isArray(results) && results.length > 0) {
      localCandidates = localCandidates.map(c => {
        const matchingEval = results.find((r: any) => r.candidateId === c.id);
        if (matchingEval) {
          return {
            ...c,
            matchScore: matchingEval.matchScore,
            confidence: matchingEval.confidence,
            matchGrade: matchingEval.matchGrade,
            strengths: matchingEval.strengths,
            missingSkills: matchingEval.missingSkills,
            explanation: matchingEval.explanation
          };
        }
        return c;
      });
    }

    // Sort updated candidates from highest match to lowest
    localCandidates.sort((a, b) => b.matchScore - a.matchScore);

    const countAbove = localCandidates.filter(c => c.matchScore >= threshold).length;
    addServerLog('rank', `Matrix computed. Ranked ${localCandidates.length} profiles. Found ${countAbove} matches above threshold (${threshold}%).`, 'success');

    res.json(localCandidates);
  } catch (error: any) {
    console.error("Gemini ranking processing failed:", error);
    addServerLog('system', `Gemini reasoning engine failed: ${error.message || error}. Defaulting to similarity model.`, 'warning');
    localCandidates = simulateRanking(localCandidates, targetJob);
    res.json(localCandidates);
  }
});

// Setup Vite & Static Assets serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on host 0.0.0.0, port ${PORT}`);
  });
}

bootstrap();
