export const DATA = {
  name: "Doğanay Balaban",
  cvUrl: { tr: "/cv-tr.pdf", en: "/cv.pdf" },
  github: "https://github.com/DoganayBalaban",
  linkedin: "https://www.linkedin.com/in/doganay-balaban/",
  email: "balabandoganay@gmail.com",
  githubUsername: "DoganayBalaban",
  mediumUsername: "balabandoganay",
  skills: {
    "AI / LLM":         ["RAG", "LangChain", "LangGraph", "LlamaIndex", "Agentic AI", "OpenAI API", "Claude API", "Vector DB", "Embeddings", "Prompt Engineering"],
    Backend:            ["Python", "FastAPI", "Node.js", "NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ"],
    Frontend:           ["React", "Next.js", "Tailwind CSS"],
    Diller:             ["Python", "TypeScript", "JavaScript"],
    "DevOps & Araçlar": ["Docker", "AWS", "Vercel", "Railway"],
    "AI Dev Tools":     ["Claude Code", "Cursor", "GitHub Copilot", "OpenAI Codex"],
  } as Record<string, string[]>,
  experience: [
    {
      company: "Türk Telekom",
      period: "Mayıs 2026 — Devam ediyor",
      location: "İstanbul",
      tags: ["Python", "LangChain", "LangGraph", "RAG", "Vector DB", "OpenAI API", "FastAPI", "Docker"],
    },
    {
      company: "Kafein Teknoloji",
      period: "Haziran 2025 — Eylül 2025",
      location: "İstanbul",
      tags: ["React", "ReactFlow", "Zustand", "FastAPI", "Python", "Docker", "PostgreSQL", "Supabase"],
      github: "https://github.com/kafein-technology/KAI-Flow",
      demo: "https://www.kaiflow.io/tr/",
    },
  ] as {
    company: string;
    period: string;
    location: string;
    tags: string[];
    github?: string;
    demo?: string;
  }[],
  education: [
    {
      school: "Kırklareli Üniversitesi",
      period: "Eylül 2022 — Haziran 2026",
      gpa: "3.25 / 4.00",
    },
  ],
};

export const T = {
  tr: {
    /* Nav */
    navAbout: "Hakkımda",
    navProjects: "Projeler",
    navSkills: "Yetenekler",
    navExp: "Deneyim",
    navEdu: "Eğitim",
    navBlog: "Blog",
    navContact: "İletişim",
    /* Hero */
    bio: "Türk Telekom'da AI Engineer olarak LLM tabanlı üretim sistemleri geliştiriyorum. RAG pipeline'ları ve çok adımlı agent mimarileri tasarlıyor; LangChain, LangGraph, vektör veritabanları ve Python ile kurumsal ölçekte çalışıyorum. Yanında Next.js ve TypeScript ile full-stack ürünler üretiyorum.",
    heroCtaProjects: "Projelerimi Gör",
    heroCtaCV: "CV İndir",
    /* Sections */
    secProjects: "Projeler",
    secSkills: "Yetenekler",
    secExp: "Deneyim",
    secEdu: "Eğitim",
    secBlog: "Blog",
    secContact: "İletişim",
    /* Contact */
    contactTitle: "Birlikte bir şeyler",
    contactAccent: "inşa edelim.",
    contactDesc: "AI / LLM Engineer pozisyonları için görüşmeye açığım. RAG, agent sistemleri ya da LLM ürünleri üzerine bir fikriniz veya teklifiniz varsa duymak isterim.",
    /* Misc */
    copied: "✓ Kopyalandı!",
    backToTop: "Yukarı",
    ghActivity: "GitHub Aktivitesi",
    ghLastCommit: "Son Commit",
    loading: "Yükleniyor...",
    loadFail: "Yüklenemedi.",
    allRepos: "Tüm repoları GitHub'da gör",
    liveDemo: "Canlı Demo",
    /* Experience */
    experience: [
      {
        role: "AI Engineer",
        desc: "LLM tabanlı kurumsal ürünler geliştiriyorum. Retrieval-Augmented Generation (RAG) pipeline'ları ve çok adımlı agent mimarileri tasarlıyor; LangChain ve LangGraph ile LLM orchestration, vektör veritabanları ve embedding modelleriyle üretim ölçeğinde sistemler kuruyorum.",
      },
      {
        role: "Full-Stack Developer Intern",
        desc: "4 kişilik agile ekipte drag-and-drop görsel workflow builder mimarisi kurdum; 255 commit ve 143K+ satır kod katkısı sağladım. Server-Sent Events (SSE) ile gerçek zamanlı workflow takibi, React.memo/lazy loading ile frontend performans optimizasyonu ve Dockerized PostgreSQL backend geliştirdim.",
      },
    ],
    /* Education */
    education: [
      {
        dept: "Yazılım Mühendisliği — B.Sc.",
        note: "Mezun — Haziran 2026",
      },
    ],
  },
  en: {
    /* Nav */
    navAbout: "About",
    navProjects: "Projects",
    navSkills: "Skills",
    navExp: "Experience",
    navEdu: "Education",
    navBlog: "Blog",
    navContact: "Contact",
    /* Hero */
    bio: "AI Engineer at Türk Telekom building LLM-powered production systems. I design RAG pipelines and multi-step agent architectures with LangChain, LangGraph, vector databases, and Python at enterprise scale — alongside full-stack products with Next.js and TypeScript.",
    heroCtaProjects: "View Projects",
    heroCtaCV: "Download CV",
    /* Sections */
    secProjects: "Projects",
    secSkills: "Skills",
    secExp: "Experience",
    secEdu: "Education",
    secBlog: "Blog",
    secContact: "Contact",
    /* Contact */
    contactTitle: "Let's build something",
    contactAccent: "together.",
    contactDesc: "I'm open to AI / LLM Engineer roles. If you have an idea or an offer around RAG, agent systems, or LLM products, I'd love to hear it.",
    /* Misc */
    copied: "✓ Copied!",
    backToTop: "Top",
    ghActivity: "GitHub Activity",
    ghLastCommit: "Latest Commit",
    loading: "Loading...",
    loadFail: "Could not load.",
    allRepos: "See all repos on GitHub",
    liveDemo: "Live Demo",
    /* Experience */
    experience: [
      {
        role: "AI Engineer",
        desc: "Building LLM-powered enterprise products. I design Retrieval-Augmented Generation (RAG) pipelines and multi-step agent architectures, doing LLM orchestration with LangChain and LangGraph, and shipping production-scale systems backed by vector databases and embedding models.",
      },
      {
        role: "Full-Stack Developer Intern",
        desc: "Architected a drag-and-drop visual workflow builder in a 4-person agile team, contributing 255 commits and 143K+ lines of code. Built real-time workflow tracking with Server-Sent Events (SSE), optimized frontend performance with React.memo and lazy loading, and developed a Dockerized PostgreSQL backend.",
      },
    ],
    /* Education */
    education: [
      {
        dept: "Software Engineering — B.Sc.",
        note: "Graduated — June 2026",
      },
    ],
  },
} as const;

export type Lang = keyof typeof T;
export type Translations = (typeof T)[Lang];

export const SEARCH_INDEX = [
  ...Object.entries(DATA.skills).flatMap(([cat, items]) =>
    items.map((s) => ({
      type: "skill" as const,
      label: s,
      sub: cat,
      href: "#skills",
    }))
  ),
  { type: "page" as const, label: "Hakkımda / About", href: "#about" },
  { type: "page" as const, label: "Projeler / Projects", href: "#projects" },
  { type: "page" as const, label: "Deneyim / Experience", href: "#experience" },
  { type: "page" as const, label: "Eğitim / Education", href: "#education" },
  { type: "page" as const, label: "İletişim / Contact", href: "#contact" },
  { type: "page" as const, label: "Blog", href: "#blog" },
];
