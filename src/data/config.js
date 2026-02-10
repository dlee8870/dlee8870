const CONFIG = {
  name: "Daniel Lee",
  tagline: "Computer Science @ University of Toronto",
  subtitle: "Full-Stack Developer · ML Researcher",
  email: "danielh.lee@mail.utoronto.ca",
  phone: "905-920-5912",
  location: "Toronto, ON",
  github: "https://github.com/dlee8870",
  linkedin: "https://www.linkedin.com/in/dhyunslee/",
  resumeLink: "#",
  photo: null,

  about: `I'm a Computer Science student at the University of Toronto with a passion for building full-stack applications and applying machine learning to real-world problems. From designing scalable cloud architectures to developing ML-driven optimization pipelines, I love working across the entire stack. I'm currently seeking opportunities where I can combine my software engineering skills with my research experience to build impactful products.`,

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
      date: "May 2025 – Present",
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
      name: "Personal Portfolio",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      description: "This website — a responsive, animated portfolio built from scratch to showcase my work and skills. Designed for clean aesthetics and easy content management.",
      github: "https://github.com/dlee8870",
      date: "Feb 2025",
    },
    {
      name: "Scriptorium",
      tech: ["Next.js", "Prisma", "React", "TailwindCSS", "Docker"],
      description: "A full-stack web app for writing, executing, and sharing code securely across multiple programming languages with real-time sandboxed execution. Built with a RESTful backend, JWT authentication, and streamlined Docker deployment.",
      github: "https://github.com/dlee8870",
      date: "Sept – Dec 2024",
    },
    {
      name: "AI-Message",
      tech: ["Java", "MongoDB", "GPT-4", "Swing"],
      description: "A messaging system integrated with GPT-4 for AI-enhanced conversations. Features MongoDB backend for managing contacts and message history, built with Clean Architecture and SOLID principles.",
      github: "https://github.com/dlee8870/AI-Message",
      date: "Oct – Nov 2023",
    },
    {
      name: "Steam Waiter",
      tech: ["Python", "Tkinter", "Beautiful Soup"],
      description: "An interactive recommendation engine that uses Steam user data and gaming history to suggest new video games via web scraping and a decision tree algorithm.",
      github: "https://github.com/dlee8870/steam_scraper",
      date: "Mar – Apr 2023",
    },
  ],
};

export default CONFIG;
