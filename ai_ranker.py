#!/usr/bin/env python3
"""
TalentSense AI - Candidate Matching & Ranking Engine
Demonstrates how to apply Gemini LLM (using the modern google-genai SDK)
to rank a talent pool against a job description in Python.

To run this script:
  1. Install the Google GenAI SDK:
     pip install google-genai
  2. Set your Gemini API key:
     export GEMINI_API_KEY="your-api-key-here"
  3. Run the script:
     python ai_ranker.py
"""

import os
import json
from google import genai
from google.genai import types

# ---------------------------------------------------------------------------
# 1. Define Datasets (Mirroring our database schemas)
# ---------------------------------------------------------------------------

JOB_DESCRIPTION = {
    "title": "Senior AI & Semantic Search Engineer",
    "department": "AI & Search Division",
    "location": "San Francisco, CA (Hybrid / Remote)",
    "description": "We are seeking a Senior AI & Semantic Search Engineer to architect the next generation of our intelligent candidate discovery platform. In this role, you will implement advanced embedding pipelines using sentence-transformers, optimize dense vector indices in FAISS, and write robust FastAPI endpoints that interface directly with Gemini AI models. A strong focus on Explainable AI and explainable ranking is highly desired.",
    "skills_required": ["Python", "FastAPI", "FAISS", "Sentence-Transformers", "Explainable AI", "React", "TypeScript"]
}

CANDIDATES_POOL = [
    {
        "id": "cand_1",
        "name": "Sophia Martinez",
        "role": "Lead Machine Learning Engineer",
        "recent_company": "NeuralFlow Technologies",
        "experience_years": 8,
        "education": "M.S. in Computer Science - Stanford University",
        "skills": ["PyTorch", "FAISS", "Transformers", "FastAPI", "Python", "Docker"],
        "work_history": "Architected and managed the core semantic search product. Replaced legacy keyword-search with custom Sentence-Transformer embedding vectors indexed via FAISS, increasing search click-through rate by 42% and reducing search latency to under 15ms."
    },
    {
        "id": "cand_2",
        "name": "Alex Chen",
        "role": "Senior Full-Stack AI Engineer",
        "recent_company": "Synthesis Cloud Corp",
        "experience_years": 7,
        "education": "B.S. in Software Engineering - University of Washington",
        "skills": ["React 19", "FastAPI", "Python", "Tailwind CSS", "TypeScript", "PostgreSQL"],
        "work_history": "Built the developer experience platform connecting LLM completions directly to code playgrounds. Optimized client bundle sizes by 30% and introduced server-sent event streams for real-time model suggestions."
    },
    {
        "id": "cand_5",
        "name": "Dr. Rachel Zhang",
        "role": "Principal AI Research Scientist",
        "recent_company": "DeepIntel Systems Lab",
        "experience_years": 12,
        "education": "Ph.D. in Artificial Intelligence - MIT",
        "skills": ["Theoretical AI", "Mathematics", "Python Research", "TensorFlow/JAX", "FAISS", "C++ Programming"],
        "work_history": "Directed research on sparse mathematical projection in high-dimensional vector spaces. Reduced transformer model parameter size by 40% with zero loss in target task accuracy."
    }
]


# ---------------------------------------------------------------------------
# 2. Main LLM Ranking Function
# ---------------------------------------------------------------------------

def run_ai_ranking():
    # Initialize the Gemini Client
    # It automatically fetches the GEMINI_API_KEY environment variable.
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("[!] ERROR: GEMINI_API_KEY environment variable is not set.")
        print("Please export your key first: export GEMINI_API_KEY=\"AIzaSy...\"")
        return

    print("[-] Initializing Google GenAI Client...")
    client = genai.Client()

    # Formulate the instruction and payload
    prompt = f"""
You are an expert recruitment matching engine. You must evaluate the following talent pool against the provided target Job Specification.
Provide highly analytical, distinct, and fair matching scores, fit grades, key strengths, missing skill gaps, and an explainable rationale paragraph.

Target Job Specification:
- Title: {JOB_DESCRIPTION['title']}
- Department: {JOB_DESCRIPTION['department']}
- Location: {JOB_DESCRIPTION['location']}
- Description: {JOB_DESCRIPTION['description']}
- Required Core Skills: {', '.join(JOB_DESCRIPTION['skills_required'])}

Candidate Pool to Evaluate:
{json.dumps(CANDIDATES_POOL, indent=2)}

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
"""

    print("[-] Querying gemini-3.5-flash with structured JSON response schema...")
    
    # We define the JSON Schema in the Google GenAI configuration
    # to ensure output structure integrity.
    try:
        response = client.models.generate_content(
            model='gemini-3.5-flash',
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=types.Schema(
                    type=types.Type.ARRAY,
                    items=types.Schema(
                        type=types.Type.OBJECT,
                        properties={
                            "candidateId": types.Schema(type=types.Type.STRING),
                            "matchScore": types.Schema(type=types.Type.INTEGER),
                            "confidence": types.Schema(type=types.Type.INTEGER),
                            "matchGrade": types.Schema(type=types.Type.STRING),
                            "strengths": types.Schema(
                                type=types.Type.ARRAY,
                                items=types.Schema(type=types.Type.STRING)
                            ),
                            "missingSkills": types.Schema(
                                type=types.Type.ARRAY,
                                items=types.Schema(type=types.Type.STRING)
                            ),
                            "explanation": types.Schema(type=types.Type.STRING),
                        },
                        required=["candidateId", "matchScore", "confidence", "matchGrade", "strengths", "missingSkills", "explanation"]
                    )
                )
            )
        )

        # Parse and print results
        results = json.loads(response.text)
        
        # Sort results by match score
        results.sort(key=lambda x: x["matchScore"], reverse=True)

        print("\n" + "="*80)
        print(f" AI RANKING MATRIX FOR ROLE: {JOB_DESCRIPTION['title'].upper()}")
        print("="*80)
        
        for index, item in enumerate(results, 1):
            cand_info = next(c for c in CANDIDATES_POOL if c["id"] == item["candidateId"])
            print(f"\n[Rank {index}] {cand_info['name']} - {cand_info['role']}")
            print(f"  └─ Match Score : {item['matchScore']}% ({item['matchGrade']})")
            print(f"  └─ Confidence  : {item['confidence']}%")
            print(f"  └─ Strengths   : {', '.join(item['strengths'])}")
            print(f"  └─ Gaps Found  : {', '.join(item['missingSkills'])}")
            print(f"  └─ Rationale   : {item['explanation']}")
            print("-" * 80)
            
    except Exception as e:
        print(f"\n[!] Error during Gemini evaluation execution: {e}")

if __name__ == "__main__":
    run_ai_ranking()
