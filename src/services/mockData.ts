export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  rating: number;
  duration: string;
  instructor: string;
  lectures: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  iconName: string;
  details: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string;
  author: string;
  date: string;
  category: string;
  thumbnail: string;
  readTime: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  category: string;
  client: string;
  date: string;
  image: string;
  link: string;
  tags: string[];
  details: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  socialLinks: { github?: string; twitter?: string; linkedin?: string };
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "Next.js 15+ & React 19 Masterclass",
    description: "Build enterprise-level application architectures using Server Actions, App Router, Suspense, and edge functions.",
    category: "Frontend Development",
    price: 149,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=60",
    rating: 4.9,
    duration: "24h 45m",
    instructor: "Alex Rivers",
    lectures: 96,
  },
  {
    id: "c2",
    title: "Rust Core & Systems Engineering",
    description: "Master memory safety, concurrency, build high-performance web servers, and develop microservices in Rust.",
    category: "Backend Architecture",
    price: 199,
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2020?w=800&auto=format&fit=crop&q=60",
    rating: 4.8,
    duration: "32h 15m",
    instructor: "Sarah Vance",
    lectures: 120,
  },
  {
    id: "c3",
    title: "Docker, Kubernetes & AWS GitOps",
    description: "Establish automated continuous integration and continuous deployment pipelines using AWS, Docker, K8s, and Terraform.",
    category: "DevOps Bootcamps",
    price: 179,
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&auto=format&fit=crop&q=60",
    rating: 4.7,
    duration: "28h 10m",
    instructor: "David Kross",
    lectures: 88,
  },
  {
    id: "c4",
    title: "Figma UI/UX Advanced Design Systems",
    description: "Learn to design responsive variables, dark modes, component hierarchies, and interactive prototypes like Apple/Linear.",
    category: "UI/UX Design Systems",
    price: 99,
    thumbnail: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&auto=format&fit=crop&q=60",
    rating: 4.9,
    duration: "18h 30m",
    instructor: "Elena Rostova",
    lectures: 64,
  },
];

export const MOCK_SERVICES: Service[] = [
  {
    id: "s1",
    title: "Enterprise Web Platforms",
    description: "High-performance, secure, and SEO-optimized web systems tailored for tech startups and corporate clients.",
    price: 4999,
    iconName: "Globe",
    details: ["Next.js & React Architectures", "Tailwind CSS & Design System", "Search Engine Optimization", "CMS & Database Integrations"],
  },
  {
    id: "s2",
    title: "Mobile App Development",
    description: "Premium native iOS & Android solutions using React Native, Expo, Swift, and Android SDK.",
    price: 7999,
    iconName: "Smartphone",
    details: ["Cross-platform React Native", "Custom Animations & Visuals", "Store Submission & Maintenance", "Offline Capabilities & Syncing"],
  },
  {
    id: "s3",
    title: "Cloud Infrastructure Setup",
    description: "Highly-scalable infrastructure, container deployment, auto-scaling, and secure network setup in AWS/GCP.",
    price: 3499,
    iconName: "Cloud",
    details: ["Kubernetes & Docker Containerization", "Terraform Infrastructure as Code", "Continuous Integration Pipelines", "Auto-scaling & Monitoring Setup"],
  },
];

export const MOCK_PORTFOLIO: PortfolioItem[] = [
  {
    id: "p1",
    title: "Linear-Inspired SaaS Dashboard",
    description: "A dark-themed workspace dashboard featuring keyboard navigation, custom charts, real-time sync, and fluid page transitions.",
    category: "Web Applications",
    client: "Acme Analytics",
    date: "March 2026",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60",
    link: "#",
    tags: ["Next.js", "Tailwind CSS", "Recharts", "Framer Motion"],
    details: "Built with extreme focus on accessibility and fluid performance. Core Web Vitals score is 100/100, page loads in 250ms, leveraging SSR and React Server Components.",
  },
  {
    id: "p2",
    title: "FinTech Crypto iOS App",
    description: "Secure, real-time cryptocurrency wallet and tracker application displaying live ticker lists and interactive charts.",
    category: "Mobile Apps",
    client: "Crypta Inc.",
    date: "January 2026",
    image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=800&auto=format&fit=crop&q=60",
    link: "#",
    tags: ["React Native", "TypeScript", "Tailwind v4", "TanStack Query"],
    details: "Leveraged hardware-accelerated charting frameworks to display 10,000+ points smoothly at 120 FPS. Configured secure local auth (FaceID/TouchID).",
  },
  {
    id: "p3",
    title: "AI Image Processing Infrastructure",
    description: "Cloud-native, zero-downtime batch processing pipeline that handles 50,000+ images per second using serverless GPU computing.",
    category: "Cloud & Devops",
    client: "VividAI",
    date: "November 2025",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=60",
    link: "#",
    tags: ["AWS Lambda", "Terraform", "Docker", "Kubernetes"],
    details: "Configured multi-region cluster fallback and reduced cloud spend by 42% through automated spot instance orchestration and CPU-profile optimizations.",
  },
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "Next.js 15 App Router Best Practices",
    description: "Learn how to optimize server components, manage API data caching, and configure suspense boundaries for loading UX.",
    content: "The App Router represents a massive step forward in the React ecosystem. By defaulting to Server Components, we reduce the client-side JavaScript bundle significantly...",
    author: "Alex Rivers",
    date: "July 12, 2026",
    category: "Technical Guide",
    thumbnail: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=60",
    readTime: "6 min read",
  },
  {
    id: "b2",
    title: "Why We Chose Tailwind CSS 4 for KKIT",
    description: "An in-depth look at CSS-first configuration, improved compiling speed, and container queries support in Tailwind v4.",
    content: "Tailwind CSS v4 is a total rewrite. It removes tailwind.config.js and replaces it with CSS-first configuration via CSS @theme rules, which compiles extremely quickly...",
    author: "Elena Rostova",
    date: "June 28, 2026",
    category: "Design System",
    thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60",
    readTime: "4 min read",
  },
  {
    id: "b3",
    title: "Architecting Micro-Frontends with Module Federation",
    description: "How to decouple massive React client platforms into small, autonomously deployable packages without breaking UI consistency.",
    content: "Micro-frontends solve the scaling problem for big organizations. Decoupling code repositories while keeping standard styling requires Module Federation...",
    author: "Sarah Vance",
    date: "May 15, 2026",
    category: "Enterprise Architecture",
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60",
    readTime: "9 min read",
  },
];

export const MOCK_TEAM: TeamMember[] = [
  {
    id: "t1",
    name: "Alex Rivers",
    role: "Principal Tech Instructor & Web Lead",
    bio: "Ex-Google Staff Engineer with 12+ years experience building highly concurrent frontend platforms.",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=60",
    socialLinks: { github: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "t2",
    name: "Sarah Vance",
    role: "Lead Systems Architect & Core Mentor",
    bio: "Rust expert and open source contributor. Specializes in building distributed cloud database nodes.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60",
    socialLinks: { github: "#", linkedin: "#" },
  },
  {
    id: "t3",
    name: "David Kross",
    role: "DevOps Director & Infrastructure Architect",
    bio: "AWS certified solutions architect. Configured Kubernetes infrastructures for massive tech unicorn systems.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=60",
    socialLinks: { github: "#", twitter: "#", linkedin: "#" },
  },
  {
    id: "t4",
    name: "Elena Rostova",
    role: "Head of Product Design & Brand Experience",
    bio: "Award-winning visual designer. Focused on Apple-style minimal layouts and responsive interaction systems.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=60",
    socialLinks: { twitter: "#", linkedin: "#" },
  },
];

export const MOCK_FAQS: FAQ[] = [
  {
    id: "f1",
    question: "Do the courses include hands-on programming labs?",
    answer: "Yes, all our courses include extensive hands-on labs, downloadable project source codes, and direct access to instructors via QA forums.",
  },
  {
    id: "f2",
    question: "What is your standard workflow for software development clients?",
    answer: "We begin with a discovery phase to establish architectural specs, followed by iterative development (agile sprints), continuous deployment, automated testing, and product handover with detailed documentation.",
  },
  {
    id: "f3",
    question: "Do you offer certifications for completing bootcamps?",
    answer: "Yes. Upon completing a bootcamp and passing all course review milestones, you will receive a verifiable digital certificate linked to your portfolio.",
  },
  {
    id: "f4",
    question: "Is there a custom discount for group employee training?",
    answer: "Absolutely. We offer customized corporate packages, dedicated Slack workspace channels, and custom curriculums tailored to your company's technology stack.",
  },
];
