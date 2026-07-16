export const portfolioData = {
  personalInfo: {
    name: "Yash Gaur",
    title: "Computer Science & Analytics Developer",
    subtitle: "Fusing data-driven algorithms with interactive game physics and full-stack software architecture.",
    bio: "I am a Computer Science and Engineering undergraduate at IIIT Sonepat specializing in Data Science & Analytics. With a deep passion for coding and game development, I build database-driven platforms, predictive time-series models, and immersive 3D gaming systems. My experience spans corporate environments via an IT internship, backend scalability, and fluid user interfaces.",
    location: "India // Kuwait",
    email: "gauryash206@gmail.com",
    github: "https://github.com/KuroYg",
    linkedin: "https://linkedin.com/in/yash-gaur-6a9580275",
    stats: [
      { value: "B.Tech", label: "CSE (Data Science)" },
      { value: "6+", label: "Complex Projects" },
      { value: "IT Intern", label: "Al Shaya Group" },
      { value: "100%", label: "Drive & Dedication" }
    ]
  },
  skills: [
    // Languages & Web
    { name: "Python", category: "Core", level: 95 },
    { name: "C / C++", category: "Core", level: 85 },
    { name: "SQL", category: "Core", level: 90 },
    { name: "JavaScript", category: "Web", level: 85 },
    { name: "HTML5 / CSS3", category: "Web", level: 90 },
    { name: "React.js", category: "Web", level: 80 },

    // Libraries & Databases
    { name: "SQLAlchemy", category: "Database", level: 85 },
    { name: "Pandas & NumPy", category: "Data Science", level: 90 },
    { name: "Scikit-Learn", category: "Data Science", level: 75 },
    { name: "Matplotlib & Seaborn", category: "Data Science", level: 80 },
    
    // Tools & Game Dev
    { name: "Unreal Engine 4", category: "Game Dev", level: 75 },
    { name: "Git & GitHub", category: "Tools", level: 85 },
    { name: "VS Code & VS", category: "Tools", level: 90 }
  ],
  projects: [
    {
      id: 1,
      title: "TBEPlanner",
      description: "A complete Travel Budget Manager and Expense Tracker supporting multi-currency budgets (EUR, USD, GBP, INR, JPY, KWD), expense categorization, and local persistence.",
      tags: ["HTML5", "CSS3", "JavaScript", "Local Storage", "Responsive Design"],
      github: "https://github.com/KuroYg",
      demo: "https://tbe-planner.vercel.app/",
      previewImage: "/tbe_preview.jpg",
      color: "from-blue-600 to-cyan-400"
    },
    {
      id: 2,
      title: "ALFA Finder",
      description: "A premium fintech stock intelligence dashboard displaying AI-powered market moving BSE/NSE alerts with Three.js visualizations.",
      tags: ["Next.js", "TypeScript", "Three.js", "React Three Fiber", "Fintech"],
      github: "https://github.com/KuroYg",
      demo: "https://alfa-finder.vercel.app/",
      previewImage: "/alfa_preview.jpg",
      color: "from-emerald-600 to-teal-400"
    },
    {
      id: 3,
      title: "Airline Reservation",
      description: "A database-driven reservation platform featuring flight searches, transaction-safe bookings, and dynamic reporting. Uses SQLite/MySQL and SQLAlchemy.",
      tags: ["Python", "SQLAlchemy", "SQLite", "MySQL", "Database Design"],
      github: "https://github.com/KuroYg/AirlineReservations",
      demo: "https://github.com/KuroYg/AirlineReservations",
      color: "from-purple-600 to-indigo-400"
    },
    {
      id: 4,
      title: "Sales Forecast Engine",
      description: "An end-to-end time-series revenue forecasting pipeline using Prophet and Pandas to clean data and predict 30/90/180-day revenue trends.",
      tags: ["Python", "Prophet", "Pandas", "NumPy", "Time-Series"],
      github: "https://github.com/KuroYg/dataset-forecast",
      demo: "https://github.com/KuroYg/dataset-forecast",
      color: "from-pink-600 to-rose-400"
    },
    {
      id: 5,
      title: "JARVIS AI Voice Assistant",
      description: "A command-based speech-recognition assistant capable of web searches, weather updates, and operating system file automations.",
      tags: ["Python", "SpeechRecognition", "pyttsx3", "API Integrations"],
      github: "https://github.com/KuroYg/Jarvis",
      demo: "https://github.com/KuroYg/Jarvis",
      color: "from-blue-600 to-indigo-400"
    },
    {
      id: 6,
      title: "Explore Kuwait",
      description: "A responsive media-rich tourism hub showcasing locations in Kuwait, complete with video players, image galleries, and interactive transitions.",
      tags: ["HTML5", "CSS3", "JavaScript", "Multimedia API", "Glow UI"],
      github: "https://github.com/KuroYg/explore-kuwait",
      demo: "https://github.com/KuroYg/explore-kuwait",
      color: "from-pink-600 to-purple-400"
    }
  ],
  timeline: [
    {
      year: "Jul 2025 – Aug 2025",
      role: "IT Intern",
      company: "Al Shaya Group (Kuwait)",
      description: "Supported enterprise IT operations, automated testing workflows, and worked with massive retail reporting datasets. Documented algorithms and resolved software discrepancies."
    },
    {
      year: "2024 – Present",
      role: "B.Tech in Computer Science & Engineering",
      company: "IIIT Sonepat (India)",
      description: "Specializing in Data Science & Analytics. Studying core subjects: Algorithms, OOP, Database Systems, Operating Systems, and Advanced Statistics. Expected Graduation: May 2028."
    },
    {
      year: "2023 – 2024",
      role: "Creative Programmer & Game Architect",
      company: "Open Source Projects",
      description: "Engineered voice-enabled intelligence apps, built multi-currency financial interfaces, and designed mechanics for Unreal Engine projects."
    }
  ]
};

