import { Candidate, JobDescription, ActivityLog } from '../types';

export const INITIAL_CANDIDATES: Candidate[] = [
  {
    id: "cand_1",
    name: "Sophia Martinez",
    role: "Lead Machine Learning Engineer",
    matchScore: 98,
    confidence: 96,
    email: "sophia.martinez@ai-talent.io",
    phone: "+1 (555) 342-9081",
    location: "San Francisco, CA (Hybrid)",
    experienceYears: 8,
    education: "M.S. in Computer Science - Stanford University",
    matchGrade: "Exceptional Fit",
    avatarBg: "from-blue-500 to-indigo-600",
    avatarInitials: "SM",
    strengths: [
      "Transformer Architectures",
      "Vector Similarity (FAISS/Pinecone)",
      "PyTorch & JAX Production Pipelines",
      "Explainable AI frameworks"
    ],
    missingSkills: [
      "Next.js 15 (Optional)",
      "Rust Core WebAssembly Integration"
    ],
    explanation: "Sophia possesses deep expertise in transformer architectures and high-scale vector similarity indexes. She has previously engineered semantic search engines handling over 10M vectors with sub-10ms response latencies. Her background in statistical neural evaluation perfectly meets your explainability needs.",
    summary: "High-performing Machine Learning Architect with 8+ years of industry experience deploying distributed transformer systems, custom embeddings, and explainable statistical models. Proven ability to translate complex research concepts into lightning-fast, production-ready REST APIs.",
    recentCompany: "NeuralFlow Technologies",
    skills: [
      { name: "PyTorch", proficiency: 95 },
      { name: "FAISS", proficiency: 98 },
      { name: "Transformers", proficiency: 94 },
      { name: "FastAPI", proficiency: 90 },
      { name: "Python", proficiency: 97 },
      { name: "Docker", proficiency: 85 }
    ],
    workHistory: [
      {
        role: "Lead ML Engineer",
        company: "NeuralFlow Technologies",
        duration: "2022 - Present",
        description: "Architected and managed the core semantic search product. Replaced legacy keyword-search with custom Sentence-Transformer embedding vectors indexed via FAISS, increasing search click-through rate by 42% and reducing search latency to under 15ms."
      },
      {
        role: "Senior AI Researcher",
        company: "Cortex Labs",
        duration: "2019 - 2022",
        description: "Researched and integrated explainability metrics (SHAP and LIME values) into credit scoring models, reducing compliance bottlenecks by 60% while maintaining stellar predictive accuracy."
      }
    ]
  },
  {
    id: "cand_2",
    name: "Alex Chen",
    role: "Senior Full-Stack AI Engineer",
    matchScore: 92,
    confidence: 90,
    email: "alex.chen@devforge.com",
    phone: "+1 (555) 789-1234",
    location: "Seattle, WA (Remote)",
    experienceYears: 7,
    education: "B.S. in Software Engineering - University of Washington",
    matchGrade: "Strong Fit",
    avatarBg: "from-purple-500 to-pink-600",
    avatarInitials: "AC",
    strengths: [
      "FastAPI & Async Python core",
      "React 19 & Tailwind CSS v4",
      "Sentence-Transformer integrations",
      "Vector Embeddings Generation"
    ],
    missingSkills: [
      "Distributed FAISS Clustering",
      "C++ Parallel Processing CUDA bindings"
    ],
    explanation: "Alex exhibits a brilliant synthesis of FastAPI backend mechanics and modern React single-page setups. He possesses extensive practical experience wrapping neural model predictions in lightweight, scalable JSON streams. Fits the exact developer profile for productionizing TalentSense UI.",
    summary: "Senior Full-Stack Developer specialized in AI-augmented applications. 7+ years of experience bridging deep learning models and intuitive user experiences. Expert in high-performance Python backends and modular, atomic component architectures in React.",
    recentCompany: "Synthesis Cloud Corp",
    skills: [
      { name: "React 19", proficiency: 95 },
      { name: "FastAPI", proficiency: 92 },
      { name: "Python", proficiency: 88 },
      { name: "Tailwind CSS", proficiency: 96 },
      { name: "TypeScript", proficiency: 90 },
      { name: "PostgreSQL", proficiency: 85 }
    ],
    workHistory: [
      {
        role: "Senior Full-Stack AI Engineer",
        company: "Synthesis Cloud Corp",
        duration: "2021 - Present",
        description: "Built the developer experience platform connecting LLM completions directly to code playgrounds. Optimized client bundle sizes by 30% and introduced server-sent event streams for real-time model suggestions."
      },
      {
        role: "Backend Engineer",
        company: "Apex Data Systems",
        duration: "2018 - 2021",
        description: "Engineered robust RESTful microservices in FastAPI. Managed database migrations and designed secondary caching layers using Redis, scaling throughput to 5,000 requests per second."
      }
    ]
  },
  {
    id: "cand_3",
    name: "Elena Rostova",
    role: "Senior Data Scientist",
    matchScore: 89,
    confidence: 94,
    email: "elena.rostova@datastratos.org",
    phone: "+1 (555) 456-7812",
    location: "New York, NY (On-site)",
    experienceYears: 6,
    education: "Ph.D. in Applied Mathematics - Columbia University",
    matchGrade: "Highly Compatible",
    avatarBg: "from-cyan-500 to-emerald-600",
    avatarInitials: "ER",
    strengths: [
      "Explainable AI algorithms",
      "FAISS clustering & Partitioning",
      "Statistical Hypothesis Testing",
      "Advanced NLP pipeline building"
    ],
    missingSkills: [
      "React/TypeScript GUI development",
      "OAuth 2.0 flow integrations"
    ],
    explanation: "Elena brings world-class mathematical foundations and research-grade experience in semantic representation. Her deep knowledge of Explainable AI (XAI) algorithms and FAISS clustering methods will significantly reinforce our core trust engine.",
    summary: "Ph.D. Mathematician and Data Scientist with 6 years of industry experience. Passionate about statistical machine learning, dense vector index optimizations, and neural feature extraction. Frequent contributor to popular open-source NLP notebooks.",
    recentCompany: "Stratos Analytics",
    skills: [
      { name: "Python", proficiency: 98 },
      { name: "TensorFlow", proficiency: 88 },
      { name: "FAISS Clustering", proficiency: 92 },
      { name: "NLP Pipelines", proficiency: 95 },
      { name: "SQL", proficiency: 90 },
      { name: "Explainability (SHAP)", proficiency: 96 }
    ],
    workHistory: [
      {
        role: "Lead Data Scientist",
        company: "Stratos Analytics",
        duration: "2022 - Present",
        description: "Designed statistical validation pipelines for clinical NLP extraction tools. Enhanced cluster partitioning in dense semantic databases, reducing lookup overhead by 35%."
      },
      {
        role: "ML Specialist",
        company: "Inference Tech Solutions",
        duration: "2020 - 2022",
        description: "Constructed deep learning sentiment trackers for high-frequency financial news feeds. Managed multi-GPU clusters using Slurm and designed automated validation dashboards."
      }
    ]
  },
  {
    id: "cand_4",
    name: "Marcus Vance",
    role: "AI Product Engineer",
    matchScore: 84,
    confidence: 85,
    email: "marcus.vance@productai.com",
    phone: "+1 (555) 123-5678",
    location: "Austin, TX (Remote)",
    experienceYears: 5,
    education: "B.S. in Computer Science - UT Austin",
    matchGrade: "Strong Fit",
    avatarBg: "from-orange-500 to-red-600",
    avatarInitials: "MV",
    strengths: [
      "Prompt Engineering pipelines",
      "TypeScript & Node microservices",
      "User Research & Wireframing",
      "Semantic Search Client wrappers"
    ],
    missingSkills: [
      "Sentence-Transformer Model Fine-Tuning",
      "CUDA memory optimization"
    ],
    explanation: "Marcus is stellar at packaging AI models into high-utility products. His strength lies in orchestrating Gemini workflows and evaluating retrieval parameters from an end-user standpoint, though he is less of a pure model scientist.",
    summary: "Product-oriented software developer specializing in artificial intelligence integrations. 5 years of experience prototyping web user interfaces, constructing lightweight Node.js wrappers, and configuring structured JSON parsers for AI pipelines.",
    recentCompany: "DesignNodes Corp",
    skills: [
      { name: "React", proficiency: 92 },
      { name: "TypeScript", proficiency: 88 },
      { name: "Node.js", proficiency: 85 },
      { name: "Gemini SDK", proficiency: 90 },
      { name: "Tailwind CSS", proficiency: 94 },
      { name: "Figma UI Prototyping", proficiency: 85 }
    ],
    workHistory: [
      {
        role: "AI Product Engineer",
        company: "DesignNodes Corp",
        duration: "2023 - Present",
        description: "Partnered with design and research teams to launch cognitive workspace utilities. Formulated dynamic system instructions for LLM parsers, increasing response coherence from 65% to 94%."
      },
      {
        role: "Frontend Developer",
        company: "AppLaunch Studio",
        duration: "2021 - 2023",
        description: "Styled high-fidelity responsive dashboards with Tailwind and React. Engineered reusable UI packages used across 12 product squads."
      }
    ]
  },
  {
    id: "cand_5",
    name: "Dr. Rachel Zhang",
    role: "Principal AI Research Scientist",
    matchScore: 78,
    confidence: 98,
    email: "rachel.zhang@deepintel.edu",
    phone: "+1 (555) 998-1122",
    location: "Boston, MA (On-site)",
    experienceYears: 12,
    education: "Ph.D. in Artificial Intelligence - MIT",
    matchGrade: "Developing Fit",
    avatarBg: "from-emerald-500 to-teal-700",
    avatarInitials: "RZ",
    strengths: [
      "Advanced Deep Learning theory",
      "Mathematical proof of convergence",
      "Custom vector embedding algorithms",
      "Academic publishing history"
    ],
    missingSkills: [
      "Modern Web frameworks (React, Express, FastAPI)",
      "Production CI/CD containerization"
    ],
    explanation: "Dr. Zhang is a world-class AI researcher with outstanding credentials. However, her direct hands-on web integration skills (such as FastAPI and React) are underdeveloped for this hybrid position, presenting a training investment curve.",
    summary: "Distinguished AI researcher with 12+ years of postgraduate academic and industrial expertise. Published over 20 peer-reviewed papers on neural alignment, semantic mapping, and high-dimensional vector spaces at NeurIPS, ICML, and CVPR.",
    recentCompany: "DeepIntel Systems Lab",
    skills: [
      { name: "Theoretical AI", proficiency: 100 },
      { name: "Mathematics", proficiency: 100 },
      { name: "Python Research", proficiency: 95 },
      { name: "TensorFlow/JAX", proficiency: 92 },
      { name: "FAISS", proficiency: 75 },
      { name: "C++ Programming", proficiency: 80 }
    ],
    workHistory: [
      {
        role: "Principal AI Scientist",
        company: "DeepIntel Systems Lab",
        duration: "2018 - Present",
        description: "Directed research on sparse mathematical projection in high-dimensional vector spaces. Reduced transformer model parameter size by 40% with zero loss in target task accuracy."
      },
      {
        role: "Associate Professor",
        company: "MIT AI Lab",
        duration: "2014 - 2018",
        description: "Taught advanced machine learning courses and supervised doctoral thesis work in representation learning and semantic vector graphs."
      }
    ]
  }
];

export const INITIAL_JOBS: JobDescription[] = [
  {
    id: "job_1",
    title: "Senior AI & Semantic Search Engineer",
    department: "AI & Search Division",
    location: "San Francisco, CA (Hybrid / Remote)",
    dateCreated: "2026-06-28",
    status: "Active",
    descriptionText: "We are seeking a Senior AI & Semantic Search Engineer to architect the next generation of our intelligent candidate discovery platform. In this role, you will implement advanced embedding pipelines using sentence-transformers, optimize dense vector indices in FAISS, and write robust FastAPI endpoints that interface directly with Gemini AI models. A strong focus on Explainable AI and explainable ranking is highly desired.",
    skillsRequired: ["Python", "FastAPI", "FAISS", "Sentence-Transformers", "Explainable AI", "React", "TypeScript"]
  },
  {
    id: "job_2",
    title: "Lead Machine Learning Platform Engineer",
    department: "Platform Infrastructure",
    location: "Seattle, WA (Remote)",
    dateCreated: "2026-06-30",
    status: "Active",
    descriptionText: "Join our infrastructure group to build scalable pipelines hosting multi-million parameter embedding tables. This role focuses on CUDA optimizations, distributed vector indexes, and high-throughput model streaming interfaces using FastAPI. Experience with continuous model testing and neural parameter analysis is crucial.",
    skillsRequired: ["Python", "PyTorch", "FAISS", "CUDA", "FastAPI", "Docker", "Kubernetes"]
  },
  {
    id: "job_3",
    title: "Full Stack AI Application Developer",
    department: "Product Engineering",
    location: "Austin, TX (Remote)",
    dateCreated: "2026-07-01",
    status: "Pending",
    descriptionText: "We need an engineer who can bridge deep learning systems with beautiful, responsive, and tactile web interfaces. You will build user experiences in React 19, craft highly optimized styles in Tailwind CSS v4, and tie them together with lightweight, fast async services in Python/FastAPI. Direct integration with Gemini models is a major plus.",
    skillsRequired: ["React 19", "Tailwind CSS", "TypeScript", "FastAPI", "Python", "Gemini SDK"]
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: "log_1",
    timestamp: "00:01:22",
    type: "system",
    message: "FAISS dense vector index loaded successfully. 104,281 candidate profiles active in local memory.",
    status: "success"
  },
  {
    id: "log_2",
    timestamp: "00:03:05",
    type: "search",
    message: "Semantic lookup triggered for Job: 'Senior AI & Semantic Search Engineer'. Retrieving top candidates.",
    status: "info"
  },
  {
    id: "log_3",
    timestamp: "00:03:06",
    type: "rank",
    message: "Hybrid AI Ranking Engine computed 98.4% alignment score for Sophia Martinez using Explainable AI guidelines.",
    status: "success"
  },
  {
    id: "log_4",
    timestamp: "00:04:15",
    type: "system",
    message: "Gemini API token capacity healthy. Ready for high-volume explainable insights processing.",
    status: "info"
  }
];
