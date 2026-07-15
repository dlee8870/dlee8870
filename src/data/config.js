const CONFIG = {
  name: "Daniel Lee",
  tagline: "Computer Science @ University of Toronto",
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
      tech: [".NET 8", "Azure Functions", "React", "MySQL", "Azure AD"],
      bullets: [
        "Architected a multi-tenant Azure platform using .NET 8, MySQL, and Azure AD for 15 engineers managing five systems deployed internationally.",
        "Engineered a serverless Azure Functions backend that relays commands to remote IoT systems over satellite, replacing an error-prone six-step email process with a single dispatch.",
        "Built a React web console with end-to-end workflows for device registration, deployment provisioning, tenant-specific user management, and command dispatch.",
      ],
    },
    {
      role: "Machine Learning Research Assistant",
      company: "University of Toronto",
      date: "Sept 2024 – May 2025",
      location: "Toronto, ON",
      tech: ["Python", "PyTorch", "BoTorch", "NumPy", "Pandas"],
      bullets: [
        "Developed an end-to-end Bayesian Optimization pipeline in PyTorch that improved polystyrene recycling efficiency by 50% and reduced the experiments required by 70%.",
        "Connected the optimization algorithm to a physical laboratory loop where model suggestions guided experiments and measured results informed the next recommendation.",
      ],
    },
  ],

  projects: [
    {
      name: "Pulse",
      icon: "P",
      tech: ["React", "FastAPI", "Spring Boot", "PostgreSQL", "Redis", "Docker"],
      description: "A community intelligence platform that turns player feedback into categorized, severity-ranked issues for live-service game teams.",
      highlights: [
        "Zero-shot classification and RoBERTa sentiment scoring",
        "Gaming-specific corrections and model cross-checking",
        "Five backend services behind a rate-limited API gateway",
      ],
      github: "https://github.com/dlee8870/pulse",
      live: "https://pulse-community.vercel.app",
      screenshot: null,
      gradient: "linear-gradient(135deg, #0f766e, #0369a1)",
      date: "Apr 2026",
    },
    {
      name: "Personal Portfolio",
      icon: "🌐",
      tech: ["React", "Vite", "CSS", "GitHub Actions"],
      description: "A responsive portfolio for presenting my projects, experience, skills, and contact information from one maintainable content source.",
      highlights: [
        "Reusable React components and centralized configuration",
        "Scroll-triggered transitions with light and dark themes",
        "Automated Vite deployment through GitHub Actions",
      ],
      github: "https://github.com/dlee8870/dlee8870.github.io",
      live: "https://dlee8870.github.io",
      screenshot: null,
      gradient: "linear-gradient(135deg, #0d9488, #06b6d4)",
      date: "Feb 2025",
    },
    {
      name: "Scriptorium",
      icon: "📝",
      tech: ["Next.js", "Prisma", "React", "TailwindCSS", "Docker"],
      description: "A collaborative code-learning application for writing, executing, saving, and discussing code across 11 programming languages.",
      highlights: [
        "Searchable templates that users can save and fork",
        "Profiles, discussions, voting, reports, and moderation",
        "HTTP-only JWT authentication and isolated code execution",
      ],
      github: "https://github.com/dlee8870/Scriptorium",
      live: "https://scriptorium-red.vercel.app",
      screenshot: null,
      gradient: "linear-gradient(135deg, #7c3aed, #a78bfa)",
      date: "Sept – Dec 2024",
    },
    {
      name: "AI-Message",
      icon: "💬",
      tech: ["Java", "MongoDB", "GPT-4", "Swing"],
      description: "A Java desktop messaging application that integrates GPT-4 features into conversations while storing users and messages in MongoDB.",
      highlights: [
        "Suggested replies, translation, and text-to-speech",
        "Contact, account, and conversation management",
        "Clean Architecture across use cases and adapters",
      ],
      github: "https://github.com/dlee8870/aimessage",
      screenshot: null,
      gradient: "linear-gradient(135deg, #2563eb, #60a5fa)",
      date: "Oct – Nov 2023",
    },
    {
      name: "Steam Waiter",
      icon: "🎮",
      tech: ["Python", "Tkinter", "Beautiful Soup"],
      description: "A desktop recommendation tool that uses Steam profile data and stated preferences to rank games a user may enjoy.",
      highlights: [
        "Scrapes play history and related player libraries",
        "Builds a weighted graph of game recommendations",
        "Decision tree returns five preference-matched results",
      ],
      github: "https://github.com/dlee8870/steam_scraper",
      screenshot: null,
      gradient: "linear-gradient(135deg, #059669, #34d399)",
      date: "Mar – Apr 2023",
    },
  ],
};

export default CONFIG;

