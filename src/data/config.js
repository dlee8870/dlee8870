const CONFIG = {
  name: "Daniel Lee",
  tagline: "Computer Science @ University of Toronto",
  subtitle: "Full-Stack Developer · ML Researcher",
  email: "danielh.lee@mail.utoronto.ca",
  phone: "905-920-5912",
  location: "Toronto, ON",
  github: "https://github.com/dlee8870",
  linkedin: "https://www.linkedin.com/in/dhyunslee/",
  resumeLink: "/Resume.pdf",
  photo: null,

  about: `I specialize in developing data-driven solutions and scalable applications using tools and technologies like Python, JavaScript, and PyTorch. My experience includes building full-stack web applications, optimizing algorithms, and applying machine learning techniques to solve complex problems.`,

  personal: `Outside of work, I enjoy playing games, golfing, and going to the gym.`,

  education: {
    school: "University of Toronto",
    degree: "Honours BSc, Computer Science",
    date: "Sept 2022 – June 2027",
    location: "Toronto, ON",
  },

  skills: {
    Languages: ["Python", "Java", "JavaScript", "C", "C#", "SQL", "R", "HTML/CSS", "Bash"],
    Frameworks: ["React", "Next.js", "Node.js", "ASP.NET", "TailwindCSS", "Prisma"],
    "Data & ML": ["PyTorch", "Scikit-learn", "BoTorch", "NumPy", "Pandas", "Matplotlib"],
    Tools: ["Azure Cloud", "Docker", "MongoDB", "Git", "Postman"],
  },

  experience: [
    {
      role: "Software Engineering Intern",
      company: "Ventus Analytique Inc.",
      date: "May 2025 – May 2026",
      location: "Toronto, ON",
      tech: ["Azure", "ASP.NET", "React", "Python", "C#"],
      bullets: [
        "Designed a scalable Azure cloud architecture to support international buoy deployments, improving system uptime and redundancy across 3+ global regions.",
        "Built and deployed an ASP.NET Web API backend integrated with Azure Communication Services, enabling remote command delivery through Iridium satellite systems.",
        "Designed a React-based GUI and Python CLI to provide user-friendly and programmatic interfaces for buoy command and monitoring workflows.",
      ],
    },
    {
      role: "Machine Learning Research Assistant",
      company: "University of Toronto",
      date: "Sept 2024 – May 2025",
      location: "Toronto, ON",
      tech: ["Python", "PyTorch", "BoTorch", "NumPy", "Pandas"],
      bullets: [
        "Developed a Bayesian Optimization algorithm utilizing Python, PyTorch, NumPy, and Pandas to increase polystyrene recycling efficiency by 50% and reduce experiments required by 70%.",
        "Developed and automated an ML-driven experimental pipeline, leveraging the BO algorithm as the key decision-maker for selecting the next best experiment.",
        "Collaborated with chemists and researchers to analyze and present findings, guiding further optimization and ensuring robust algorithmic performance.",
      ],
    },
  ],

  projects: [
    {
      name: "Pulse",
      icon: "P",
      tech: ["React", "FastAPI", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
      description: "A community intelligence platform for live-service games that ingests Reddit feedback, scores sentiment with a pre-trained RoBERTa model plus gaming-specific corrections, and classifies posts by category. It clusters repeated complaints into severity-ranked issues that teams can review in a React dashboard backed by microservices, PostgreSQL, and Redis.",
      github: "https://pulse-community.vercel.app",
      screenshot: null,
      gradient: "linear-gradient(135deg, #0f766e, #0369a1)",
      date: "Apr 2026",
    },
    {
      name: "Personal Portfolio",
      icon: "🌐",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      description: "This website — a responsive, animated portfolio built from scratch with light/dark theming and a component-driven architecture.",
      github: "https://github.com/dlee8870",
      screenshot: null,
      gradient: "linear-gradient(135deg, #0d9488, #06b6d4)",
      date: "Feb 2025",
    },
    {
      name: "Scriptorium",
      icon: "📝",
      tech: ["Next.js", "Prisma", "React", "TailwindCSS", "Docker"],
      description: "A full-stack code execution platform with sandboxed multi-language support, JWT auth, and Docker deployment.",
      github: "https://github.com/dlee8870",
      screenshot: null,
      gradient: "linear-gradient(135deg, #7c3aed, #a78bfa)",
      date: "Sept – Dec 2024",
    },
    {
      name: "AI-Message",
      icon: "💬",
      tech: ["Java", "MongoDB", "GPT-4", "Swing"],
      description: "A GPT-4 integrated messaging system with MongoDB backend, built with Clean Architecture and SOLID principles.",
      github: "https://github.com/dlee8870/AI-Message",
      screenshot: null,
      gradient: "linear-gradient(135deg, #2563eb, #60a5fa)",
      date: "Oct – Nov 2023",
    },
    {
      name: "Steam Waiter",
      icon: "🎮",
      tech: ["Python", "Tkinter", "Beautiful Soup"],
      description: "A game recommendation engine that scrapes Steam user data and uses a decision tree algorithm for personalized suggestions.",
      github: "https://github.com/dlee8870/steam_scraper",
      screenshot: null,
      gradient: "linear-gradient(135deg, #059669, #34d399)",
      date: "Mar – Apr 2023",
    },
  ],
};

export default CONFIG;

