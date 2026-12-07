export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface StatItem {
  value: string;
  label: string;
  code: string;
}

export interface DisciplineItem {
  number: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  contribution?: string;
  tech: string[];
  category: "AI & RAG" | "Full-Stack" | "Backend & Systems" | "Tools & UI";
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  /**
   * TODO: Replace the abstract placeholder SVG path with your real screenshot
   * placed under /public/images/projects/ (recommended 1600x1000 WebP/PNG).
   */
  image: string;
  imageAlt: string;
  accentTone: "crimson" | "coral" | "emerald" | "amber" | "violet" | "cyan";
  /**
   * Detail view fields shown in the project modal on Home and /projects.
   * TODO: Customize problem & approach details for archive projects as needed.
   */
  problem: string;
  approach: string;
}

export interface StackCategory {
  category: string;
  code: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  summary: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  statusOrInstitution: string;
  code: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  code: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export interface PortfolioData {
  site: {
    /** TODO: Update with your production domain once deployed on Vercel */
    url: string;
    title: string;
    description: string;
    /** TODO: Place a 1200x630 open-graph image at /public/og-image.png */
    ogImage: string;
    copyrightOwner: string;
  };
  nav: {
    logo: string;
    items: NavItem[];
    resumeLabel: string;
    /** TODO: Place your resume PDF at /public/resume.pdf */
    resumeHref: string;
  };
  hero: {
    name: string;
    availabilityBadge: string;
    roleLine: string;
    rotatingRoles: string[];
    primaryStatement: string;
    secondaryStatement: string;
    locationTag: string;
    coordinates: string;
    calloutCode: string;
    calloutHeading: string;
    calloutHighlight: string;
    calloutBody: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    currentlyLabel: string;
    currentlyText: string;
    stats: StatItem[];
  };
  whatIDo: {
    label: string;
    heading: string;
    items: DisciplineItem[];
  };
  work: {
    label: string;
    heading: string;
    viewAllLabel: string;
    viewAllHref: string;
    githubLabel: string;
    githubHref: string;
    projects: ProjectItem[];
  };
  stack: {
    label: string;
    heading: string;
    categories: StackCategory[];
  };
  experience: {
    label: string;
    heading: string;
    items: ExperienceItem[];
  };
  education: {
    label: string;
    heading: string;
    items: EducationItem[];
  };
  certifications: {
    label: string;
    heading: string;
    items: CertificationItem[];
  };
  beyondScreen: {
    label: string;
    heading: string;
    intro: string;
    items: string[];
  };
  currentlyExploring: {
    label: string;
    heading: string;
    items: string[];
  };
  testimonials: {
    label: string;
    heading: string;
    /**
     * Hidden by default when empty. Add entries here to automatically reveal
     * the Testimonials section on the home page.
     */
    items: TestimonialItem[];
  };
  contact: {
    label: string;
    heading: string;
    sub: string;
    description: string;
    email: string;
    githubLabel: string;
    githubUrl: string;
    linkedinLabel: string;
    linkedinUrl: string;
    location: string;
    ctaLabel: string;
    /**
     * TODO: Point formEndpoint to your Formspree URL (e.g. "https://formspree.io/f/xxxxxxx")
     * or keep "/api/contact" and wire an email provider inside app/api/contact/route.ts.
     */
    formEndpoint: string;
  };
  footer: {
    builtWith: string;
    backToTop: string;
  };
}

export const portfolio: PortfolioData = {
  site: {
    // TODO: Replace with your live custom domain or Vercel URL
    url: "https://ashwinaa.vercel.app",
    title: "Ashwin A A. — Software Developer · AI Enthusiast · Builder",
    description:
      "Personal portfolio of Ashwin A A., a Computer Science graduate and aspiring AI-native software engineer from Coimbatore, India.",
    // TODO: Add /public/og-image.png (1200x630) for rich social previews
    ogImage: "/og-image.png",
    copyrightOwner: "Ashwin A A.",
  },
  nav: {
    logo: "Ashwin A A.",
    items: [
      { label: "About", href: "/#about", sectionId: "about" },
      { label: "Work", href: "/#work", sectionId: "work" },
      { label: "Stack", href: "/#stack", sectionId: "stack" },
      { label: "Experience", href: "/#experience", sectionId: "experience" },
      { label: "Contact", href: "/#contact", sectionId: "contact" },
    ],
    resumeLabel: "Resume",
    // TODO: Add your PDF file at /public/resume.pdf
    resumeHref: "/resume.pdf",
  },
  hero: {
    name: "ASHWIN A A.",
    availabilityBadge: "Open to opportunities",
    roleLine: "Software Developer · AI Enthusiast · Builder",
    rotatingRoles: [
      "Software Developer · AI Enthusiast · Builder",
      "Full-Stack Engineer · RAG & LLM Systems",
      "Backend Architect · Product Builder",
    ],
    primaryStatement:
      "I turn ideas into digital experiences through code, creativity, and continuous learning.",
    secondaryStatement:
      "Currently exploring the intersection of software engineering and artificial intelligence.",
    locationTag: "// COIMBATORE, INDIA",
    coordinates: "11.0168° N 76.9558° E",
    calloutCode: "(N°001)",
    calloutHeading: "Engineering with",
    calloutHighlight: "clarity and intent.",
    calloutBody:
      "Full-stack web systems, backend workflows, and practical AI-powered applications.",
    primaryCta: {
      label: "Explore My Work",
      href: "/#work",
    },
    secondaryCta: {
      label: "Let's Connect",
      href: "/#contact",
    },
  },
  about: {
    label: "ABOUT ME",
    heading:
      "Building things. Breaking things. Learning something new every day.",
    paragraphs: [
      "I'm Ashwin, a Computer Science graduate and aspiring AI-native software engineer from Coimbatore, India.",
      "I enjoy building software that solves real-world problems, experimenting with modern technologies, and transforming ideas into functional digital products.",
      "My journey started with a curiosity about how software works. That curiosity gradually turned into a passion for web development, backend engineering, and artificial intelligence.",
      "Today, I'm focused on becoming a well-rounded software engineer who understands not just how to write code, but how to design, build, optimize, and deploy reliable applications.",
      "I believe the best way to learn technology is to build something with it.",
    ],
    currentlyLabel: "Currently:",
    currentlyText:
      "Pursuing M.Sc. Computer Science and developing my skills in full-stack engineering and AI-powered applications.",
    stats: [
      {
        code: "01",
        value: "4",
        label: "4 featured projects",
      },
      {
        code: "02",
        value: "Live",
        label: "Live product shipped",
      },
      {
        code: "03",
        value: "AI + FS",
        label: "AI + Full-Stack focus",
      },
    ],
  },
  whatIDo: {
    label: "WHAT I DO",
    heading: "More than just writing code.",
    items: [
      {
        number: "01.",
        title: "Full-Stack Development",
        description:
          "Building responsive, scalable web applications with modern frontend and backend technologies.",
      },
      {
        number: "02.",
        title: "Backend Engineering",
        description:
          "Designing APIs, database structures, authentication systems, and application workflows.",
      },
      {
        number: "03.",
        title: "AI & Generative AI",
        description:
          "Exploring LLMs, prompt engineering, RAG systems, vector databases, and AI-powered applications.",
      },
      {
        number: "04.",
        title: "Product Development",
        description:
          "Turning ideas into usable products through problem-solving, experimentation, and iterative development.",
      },
    ],
  },
  work: {
    label: "SELECTED WORK",
    heading: "Ideas turned into working products.",
    viewAllLabel: "View All Projects",
    viewAllHref: "/projects",
    githubLabel: "GitHub",
    githubHref: "https://github.com/AshwinAA10",
    projects: [
      {
        id: "jobwatch-ai",
        number: "01.",
        title: "JobWatch AI",
        summary:
          "An AI-powered job discovery platform designed to collect, organize, and match job opportunities with user profiles.",
        tech: ["Python", "FastAPI", "PostgreSQL", "AI/LLM APIs"],
        category: "AI & RAG",
        featured: true,
        // TODO: Add GitHub or Live link once public
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/jobwatch-ai.png
        image: "/images/projects/jobwatch-ai.svg",
        imageAlt: "Abstract visual preview for JobWatch AI platform",
        accentTone: "coral",
        problem:
          "Job seekers spend hours filtering fragmented listings across portals without clear alignment to their actual skill profile.",
        approach:
          "Built a FastAPI + PostgreSQL ingestion and matching pipeline paired with AI/LLM APIs to normalize listings and rank opportunities against user profiles.",
      },
      {
        id: "knowledgehub",
        number: "02.",
        title: "KnowledgeHub",
        summary:
          "An AI-powered document question-answering system that uses retrieval-augmented generation to help users interact with their knowledge base.",
        tech: ["Python", "PostgreSQL", "pgvector", "Embeddings", "OpenAI API"],
        category: "AI & RAG",
        featured: true,
        // TODO: Add repository or live demo link when ready
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/knowledgehub.png
        image: "/images/projects/knowledgehub.svg",
        imageAlt: "Abstract visual preview for KnowledgeHub RAG system",
        accentTone: "emerald",
        problem:
          "Searching through dense technical documents and internal notes by keyword misses semantic intent and context.",
        approach:
          "Implemented chunking, vector embeddings stored in PostgreSQL with pgvector, and OpenAI-powered retrieval-augmented generation for grounded Q&A.",
      },
      {
        id: "zenvlo",
        number: "03.",
        title: "Zenvlo",
        summary:
          "A CRM platform designed to simplify customer relationship management and sales workflows.",
        contribution:
          "Software development, frontend improvements, workflow testing, and product development as part of the team.",
        tech: ["React", "Redux Toolkit", "Node.js ecosystem", "PostgreSQL"],
        category: "Full-Stack",
        featured: true,
        liveUrl: "https://zenvlo.com/",
        isPrivateRepo: true,
        // TODO: Replace with real screenshot at /public/images/projects/zenvlo.png
        image: "/images/projects/zenvlo.svg",
        imageAlt: "Abstract visual preview for Zenvlo CRM platform",
        accentTone: "crimson",
        problem:
          "Sales and customer teams need streamlined CRM workflows without bloated interfaces slowing down daily execution.",
        approach:
          "Contributed to React and Redux Toolkit frontend improvements, critical workflow testing, and cross-team product refinement backed by a Node.js and PostgreSQL architecture.",
      },
      {
        id: "zenvlo-engage",
        number: "04.",
        title: "Zenvlo Engage",
        summary:
          "A multi-tenant engagement platform exploring scalable backend architecture, messaging workflows, and asynchronous processing.",
        tech: ["NestJS", "TypeORM", "PostgreSQL", "Redis", "BullMQ"],
        category: "Backend & Systems",
        featured: true,
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/zenvlo-engage.png
        image: "/images/projects/zenvlo-engage.svg",
        imageAlt: "Abstract visual preview for Zenvlo Engage architecture",
        accentTone: "amber",
        problem:
          "Multi-tenant customer engagement requires strict tenant isolation and reliable asynchronous message dispatch under load.",
        approach:
          "Structured modular NestJS services with TypeORM and PostgreSQL for multi-tenancy, paired with Redis and BullMQ job queues for resilient background messaging.",
      },
      // Additional projects shown on /projects
      {
        id: "storemind",
        number: "05.",
        title: "StoreMind",
        summary:
          "Smart inventory and retail operations workspace designed for streamlined stock tracking and decision workflows.",
        tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
        category: "Full-Stack",
        featured: false,
        // TODO: Add exact repo URL & live URL if available
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/storemind.png
        image: "/images/projects/storemind.svg",
        imageAlt: "Abstract visual preview for StoreMind",
        accentTone: "violet",
        problem:
          "Small retail operators struggle with scattered spreadsheets for tracking stock levels, reorders, and daily movement.",
        approach:
          "Designed a clean full-stack inventory dashboard focusing on clear stock states, structured relational schemas, and fast workflow actions.",
      },
      {
        id: "personal-scheduler",
        number: "06.",
        title: "PersonalScheduler",
        summary:
          "Focused task and time-block scheduling application built around calm planning and daily execution.",
        tech: ["JavaScript", "React.js", "REST APIs", "CSS3"],
        category: "Tools & UI",
        featured: false,
        // TODO: Add exact repo URL & live URL if available
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/personal-scheduler.png
        image: "/images/projects/personal-scheduler.svg",
        imageAlt: "Abstract visual preview for PersonalScheduler",
        accentTone: "cyan",
        problem:
          "Conventional calendars mix high-level reminders with granular work blocks, creating friction during daily planning.",
        approach:
          "Built a lightweight schedule interface pairing clean timeline blocks with straightforward task prioritization.",
      },
      {
        id: "crop-advisory",
        number: "07.",
        title: "crop_advisory",
        summary:
          "Advisory application helping surface contextual crop recommendations and agricultural guidance.",
        tech: ["Python", "FastAPI", "AI/LLM APIs", "SQL"],
        category: "AI & RAG",
        featured: false,
        // TODO: Add exact repo URL & live URL if available
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/crop-advisory.png
        image: "/images/projects/crop-advisory.svg",
        imageAlt: "Abstract visual preview for crop_advisory",
        accentTone: "emerald",
        problem:
          "Accessing actionable, localized crop guidance in plain language remains difficult across fragmented advisory portals.",
        approach:
          "Combined structured agricultural inputs with Python backend APIs and AI-assisted guidance generation.",
      },
      {
        id: "moviemate-ai",
        number: "08.",
        title: "MovieMate-AI",
        summary:
          "AI-assisted film discovery experience matching viewing moods and preferences with curated recommendations.",
        tech: ["Python", "LLM APIs", "React.js", "REST APIs"],
        category: "AI & RAG",
        featured: false,
        // TODO: Add exact repo URL & live URL if available
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/moviemate-ai.png
        image: "/images/projects/moviemate-ai.svg",
        imageAlt: "Abstract visual preview for MovieMate-AI",
        accentTone: "crimson",
        problem:
          "Standard genre filters fail to capture nuanced mood, pacing, or thematic preferences when choosing a movie.",
        approach:
          "Used prompt-engineered LLM recommendation flows paired with a responsive web interface to explain why each title fits.",
      },
      {
        id: "medialert",
        number: "09.",
        title: "MediAlert",
        summary:
          "Medication and health reminder system built to support timely adherence and clear daily schedules.",
        tech: ["React.js", "Node.js", "MongoDB", "Express.js"],
        category: "Full-Stack",
        featured: false,
        // TODO: Add exact repo URL & live URL if available
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/medialert.png
        image: "/images/projects/medialert.svg",
        imageAlt: "Abstract visual preview for MediAlert",
        accentTone: "coral",
        problem:
          "Missed doses and complex schedules make consistent medication adherence difficult without structured reminders.",
        approach:
          "Created a full-stack reminder workflow with clear dosage timelines and persistent storage in MongoDB.",
      },
      {
        id: "pathfinding-visualizer",
        number: "10.",
        title: "Pathfinding Visualizer",
        summary:
          "Interactive algorithm visualization tool demonstrating shortest-path traversal and grid heuristics step by step.",
        tech: ["JavaScript", "HTML5", "CSS3", "Algorithms"],
        category: "Tools & UI",
        featured: false,
        // TODO: Add exact repo URL & live URL if available
        githubUrl: "https://github.com/AshwinAA10",
        // TODO: Replace with real screenshot at /public/images/projects/pathfinding-visualizer.png
        image: "/images/projects/pathfinding-visualizer.svg",
        imageAlt: "Abstract visual preview for Pathfinding Visualizer",
        accentTone: "amber",
        problem:
          "Graph search algorithms can feel abstract when studied purely on paper without seeing frontier expansion in real time.",
        approach:
          "Built an interactive grid canvas animating node exploration, obstacles, and reconstructed shortest paths.",
      },
    ],
  },
  stack: {
    label: "MY TECH STACK",
    heading: "Tools I use to bring ideas to life.",
    categories: [
      {
        category: "Languages",
        code: "01",
        items: ["JavaScript", "Python", "SQL"],
      },
      {
        category: "Frontend",
        code: "02",
        items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
      },
      {
        category: "Backend",
        code: "03",
        items: ["Node.js", "Express.js", "FastAPI", "NestJS", "REST APIs"],
      },
      {
        category: "Databases",
        code: "04",
        items: ["PostgreSQL", "MongoDB", "Redis", "pgvector"],
      },
      {
        category: "AI & Machine Learning",
        code: "05",
        items: [
          "LLM APIs",
          "Prompt Engineering",
          "RAG",
          "Embeddings",
          "Vector Search",
        ],
      },
      {
        category: "Tools & Platforms",
        code: "06",
        items: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Vercel"],
      },
    ],
  },
  experience: {
    label: "EXPERIENCE",
    heading: "Building in real product teams.",
    items: [
      {
        role: "Software Developer Intern",
        company: "Zenvlo",
        summary:
          "Contributing to the development and improvement of a CRM product.",
        bullets: [
          "Working on frontend development and application workflows.",
          "Improving user experiences and product functionality.",
          "Testing critical application flows and identifying issues.",
          "Exploring third-party integrations and backend workflows.",
          "Collaborating with the development team on product improvements.",
        ],
      },
    ],
  },
  education: {
    label: "EDUCATION",
    heading: "Academic foundation.",
    items: [
      {
        code: "01",
        degree: "Master of Science – Computer Science",
        statusOrInstitution: "Currently Pursuing",
      },
      {
        code: "02",
        degree: "Bachelor of Science – Computer Science",
        statusOrInstitution: "Completed · Sri Krishna Arts and Science College",
      },
    ],
  },
  certifications: {
    label: "CERTIFICATIONS",
    heading: "Verified learning & credentials.",
    items: [
      {
        code: "01",
        title: "Full Stack Development with MERN",
        issuer: "Certification",
      },
      {
        code: "02",
        title: "Google Data Analytics Professional Certificate",
        issuer: "Google",
      },
      {
        code: "03",
        title: "AWS Cloud Technical Essentials",
        issuer: "Amazon Web Services",
      },
      {
        code: "04",
        title: "Oracle Cloud Databases",
        issuer: "Oracle",
      },
      {
        code: "05",
        title: "MongoDB",
        issuer: "MongoDB",
      },
      {
        code: "06",
        title: "UI/UX Design Specialization",
        issuer: "CalArts / Coursera",
      },
    ],
  },
  beyondScreen: {
    label: "BEYOND THE SCREEN",
    heading: "A developer with interests outside development.",
    intro: "When I'm not building something, you'll probably find me:",
    items: [
      "Playing football.",
      "Exploring new technologies and AI tools.",
      "Experimenting with side projects.",
      "Learning how products and businesses work.",
      "Discovering new places and experiences.",
    ],
  },
  currentlyExploring: {
    label: "CURRENTLY EXPLORING",
    heading: "Where my curiosity is focused right now.",
    items: [
      "Building production-ready AI applications.",
      "Advanced backend architecture and system design.",
      "Retrieval-Augmented Generation (RAG).",
      "LLM integrations and AI agents.",
      "Scalable full-stack application development.",
    ],
  },
  testimonials: {
    label: "TESTIMONIALS",
    heading: "Words from collaborators.",
    // Add quote objects here when available to automatically display the Testimonials section:
    // { quote: "...", author: "Name", role: "Role, Company" }
    items: [],
  },
  contact: {
    label: "CONTACT",
    heading: "LET'S BUILD SOMETHING.",
    sub: "Have an idea? Let's turn it into reality.",
    description:
      "I'm always interested in connecting with developers, exploring interesting opportunities, and collaborating on meaningful projects.",
    email: "ashwinaa1006@gmail.com",
    githubLabel: "github.com/AshwinAA10",
    githubUrl: "https://github.com/AshwinAA10",
    linkedinLabel: "linkedin.com/in/ashwinaa10/",
    linkedinUrl: "https://www.linkedin.com/in/ashwinaa10/",
    location: "Coimbatore, India",
    ctaLabel: "Get In Touch",
    // TODO: Replace with your Formspree endpoint (e.g., "https://formspree.io/f/your-id")
    // or configure RESEND_API_KEY / SMTP inside /app/api/contact/route.ts
    formEndpoint: "/api/contact",
  },
  footer: {
    builtWith: "Built with Next.js",
    backToTop: "Back to top",
  },
};
