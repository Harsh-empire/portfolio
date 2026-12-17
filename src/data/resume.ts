export const resumeData = {
  name: "Harsh Kumar",
  title: "AI Engineer & Full-Stack / Backend Developer",
  email: "harahkr2004@gmail.com",
  phone: "+91 6200852927",
  location: "Bangalore, India",
  linkedin: "linkedin.com/in/harsh-kumar-7605bb219",
  github: "github.com/Harsh-empire",
  summary:
    "Computer Science (AI & ML) student building LLM-powered apps, AI automation workflows, ML pipelines, mobile apps, and REST backends in Python, Java, and Dart/Flutter. Hands-on with local LLMs (Ollama), on-device TFLite, model benchmarking, FastAPI/Flask/Spring Boot, and well-tested, security-minded code.",
  education: [
    {
      institution: "Presidency University",
      location: "Bangalore, India",
      degree: "B.Tech, Computer Science and Engineering (AI and ML)",
      duration: "Aug 2023 – May 2027",
    },
  ],
  skills: {
    languages: ["Python", "Java", "Dart", "SQL", "HTML", "CSS"],
    backend_mobile: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Spring Boot",
      "Flutter",
      "Apache Kafka",
      "SQLAlchemy",
      "SQLite",
    ],
    ai_ml_frameworks: [
      "scikit-learn",
      "XGBoost",
      "Hugging Face Transformers",
      "Sentence-BERT",
      "TensorFlow Lite",
      "ML Kit",
      "pandas",
      "NumPy",
      "Ollama (local LLMs)",
    ],
    tools: ["Git", "GitHub Actions", "Docker", "pytest", "Streamlit"],
  },
  experience: [
    {
      role: "Java Developer Intern",
      company: "EliteTech",
      location: "Remote",
      duration: "Jun 2025 – Aug 2025",
      achievements: [
        "Built a real-time multi-client chat app using Java sockets and multithreading (one handler thread per client, messages broadcast to all clients).",
        "Built a user-based product recommender with Apache Mahout and Pearson similarity.",
      ],
    },
  ],
  projects: [
    {
      name: "AEGIS: Adversarial Builder/Hacker IDE",
      company: "Python, FastAPI, Flask, Ollama, pytest, GitHub Actions",
      duration: "2026",
      type: "Flagship Project",
      achievements: [
        "Built a local-first web IDE where an LLM generates Flask apps, a rule-based fuzzer probes them, and a Verified Patch Gate accepts a fix only if the exact exploit stops reproducing and valid routes still work; failed patches are rolled back.",
        "Wrote 100+ automated tests (Linux/Windows CI); fixed path-traversal, cross-site WebSocket, and unsafe dependency-install issues in the IDE itself.",
      ],
    },
    {
      name: "IT Support Ticket Triage",
      company: "Python, scikit-learn, XGBoost, Transformers, Sentence-BERT",
      duration: "2026",
      type: "ML Benchmarking",
      achievements: [
        "Benchmarked six models (TF-IDF + LR/XGBoost, Sentence-BERT + XGBoost, DistilBERT, BERT, hybrid DistilBERT + Sentence-BERT) on 53K synthetic English/German support tickets routed into 52 queues.",
        "Hybrid model reached 74.2% accuracy and 93.6% top-3 accuracy vs. 55.3% for the best single baseline; built the evaluation pipeline (accuracy, weighted F1, top-3, latency).",
      ],
    },
    {
      name: "ChargeGuard AI",
      company: "Python, FastAPI, Streamlit, SQLite, Ollama",
      duration: "2026",
      type: "RazorpayAI Builder Challenge",
      achievements: [
        "Built a chargeback-dispute assistant: pulls transaction, shipping, and login evidence with SQL and drafts bank-ready dispute letters with a local LLM, with template fallback and an analyst approval step.",
        "Constrained the LLM to format only SQL-retrieved evidence, limiting invented facts in the letter.",
      ],
    },
    {
      name: "DermaBot-AI (DermaLab)",
      company: "Flutter, Dart, TFLite, ML Kit, OpenAI API, GitHub Actions",
      duration: "Dec 2026",
      type: "On-Device Mobile AI",
      achievements: [
        "Built an Android skincare wellness app with on-device TFLite analysis (MobileNetV3Small), ML Kit face detection, barcode product matching, and an OpenAI-powered Derma-Bot assistant with offline fallback.",
        "Added salted PBKDF2 auth, API keys in flutter_secure_storage, 'not medical advice' notices, and 9 unit/widget tests with GitHub Actions CI.",
      ],
    },
  ],
  virtual_experience: [
    "JPMorgan Chase (Software Eng. Simulation): Kafka and REST API integration.",
    "Walmart Global Tech (Advanced Software Eng., Jan 2026): Optimized relational database systems using data structures.",
    "Deloitte (Cyber Security, Feb 2026): Identity governance, vulnerability management, and cloud integration workflows.",
    "TATA (GenAI Data Analytics & Cybersecurity, Nov 2025): AI-driven risk profiling, delinquency prediction, and reporting.",
    "Goldman Sachs (Operations Job Simulation): High Net Worth Transaction Facilitation.",
  ],
  certifications: [
    "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    "Gen AI Engineering Mastermind – Outskill",
    "Software Engineering Simulation: Kafka and REST API Integration – JPMorgan Chase & Co.",
    "Operations Job Simulation: High Net Worth Transaction Facilitation – Goldman Sachs",
    "Cybersecurity Analyst Job Simulation – Forage / TATA",
    "Advanced Software Engineering Job Simulation – Forage / Walmart Global Tech",
    "Cyber Security Simulation – Deloitte",
  ],
};
