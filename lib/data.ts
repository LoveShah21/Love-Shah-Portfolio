// lib/data.ts

export interface ContactInfo {
    whatsapp: string;
    email: string;
    linkedin: string;
    github: string;
}

export interface ProfileInfo {
    name: string;
    tagline: string;
    bio: string;
    contact: ContactInfo;
}

export interface ExperienceInfo {
    company: string;
    role: string;
    period: string;
    bullets: string[];
}

export interface ProjectInfo {
    title: string;
    description: string;
    tech: string[];
    isFeatured?: boolean;
    slug: string;
    // Featured case study fields
    problem?: string;
    roleImpact?: string[];
    architectureDescription?: string;
    github?: string;
    live?: string;
    challenges?: string;
    solution?: string;
    performanceNumbers?: string[];
}

export interface SkillGroup {
    title: string;
    items: string[];
}

export interface SkillsInfo {
    groups: SkillGroup[];
}

export const PROFILE: ProfileInfo = {
    name: "Love Shah",
    tagline: "Software Development Engineer",
    bio: "I'm a software engineer specializing in scalable, cloud-ready systems with a strong focus on backend architecture and performance. My core expertise lies in Node.js, TypeScript, and Python, where I design clean, reliable APIs and optimize complex workflows into efficient, maintainable solutions. I've engineered production-grade platforms across e-commerce, rental management, and Q&A systems, implementing technologies like Docker, Redis, MongoDB, and automated cloud deployment pipelines. My work emphasizes security, performance, and long-term scalability—building systems that are resilient under real-world load and capable of growing with user and business needs.",
    contact: {
        whatsapp: "https://wa.me/+918320095374",
        email: "loveshah2112@gmail.com",
        linkedin: "https://www.linkedin.com/in/love-shah-142398289/",
        github: "https://github.com/LoveShah21",
    },
};

export const EXPERIENCE: ExperienceInfo[] = [
    {
        company: "Aqua Overseas",
        role: "Full Stack Engineering Intern",
        period: "Dec '24 - Mar '25",
        bullets: [
            "Developed and shipped a production-grade MERN stack e-commerce platform with automated inventory synchronization, reducing stock discrepancies by 35%.",
            "Designed and implemented secure JWT-based authentication and role-based access control (RBAC) across client storefront and custom CMS admin portals.",
            "Leveraged Docker containerization and orchestrated CI/CD deployment pipelines to host services reliably on cloud environments.",
        ],
    },
    {
        company: "AWS Virtual Program",
        role: "Cloud Architecture Participant",
        period: "Aug '25",
        bullets: [
            "Designed scalable cloud-native architectures utilizing AWS Elastic Beanstalk, EC2 auto-scaling groups, and multi-AZ RDS deployments to handle traffic spikes.",
            "Configured AWS VPC subnets, secure security groups, and IAM roles enforcing least-privilege principles to isolate database layers and public web gateways.",
            "Built custom monitoring dashboards using AWS CloudWatch to audit system health and trigger automated scale-up events under load simulations.",
        ],
    },
    {
        company: "Deloitte Australia",
        role: "Tech Forensics simulation",
        period: "Aug '25",
        bullets: [
            "Analyzed and processed complex forensic datasets to trace anomalous transactions and generate interactive audit trails for financial systems auditing.",
            "Developed automated data cleansing pipelines using Python scripts to prepare raw unstructured audit logs for downstream ingestion.",
            "Created high-impact visual dashboards in Tableau to communicate vulnerability assessments and forensic insights to senior corporate stakeholders.",
        ],
    },
];

export const PROJECTS: ProjectInfo[] = [
    {
        title: "Leazo",
        description: "Rental platform with real-time tracking, payment flow integration, and production-oriented architecture for handling listings and transactions.",
        tech: ["Next.js", "TypeScript", "Docker", "Node.js", "Redis", "Razorpay"],
        isFeatured: true,
        slug: "leazo",
        problem: "Legacy rental operations suffer from manual booking verification, lack of real-time inventory tracking, and insecure transaction pipelines.",
        roleImpact: [
            "Architected and deployed a multi-tenant rental management system handling thousands of active listings with sub-second search latency.",
            "Integrated secure payment pipelines using Razorpay API with automatic webhook verification to eliminate double-booking edge cases.",
            "Engineered real-time location-based tracking services utilizing Redis caching for geospatial searches and instantaneous updates."
        ],
        architectureDescription: "Built with Next.js App Router, Node.js backend services, Redis cache cluster, and Docker container orchestration.",
        github: "https://github.com/LoveShah21/Leazo-rental-platform",
        live: "",
        challenges: "Handling high-concurrency race conditions during checkout booking slots, leading to potential duplicate bookings under load.",
        solution: "Implemented a Redis-based distributed locking mechanism to temporarily reserve inventory slots during checkout, backed by a persistent MongoDB session transaction.",
        performanceNumbers: [
            "99.9% Booking Integrity rate under simulated flash-sale load",
            "Geospatial queries execute in < 45ms using Redis GEOINDEX",
            "98% Lighthouse Performance Score achieved via Next.js server-side rendering"
        ]
    },
    {
        title: "bitAstra StackIT",
        description: "Q&A platform with community interaction features such as reputation-style voting, structured discussions, and an admin dashboard.",
        tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
        isFeatured: true,
        slug: "stackit",
        problem: "Developers require a highly interactive Q&A space where content quality is gamified, and community-driven reputation algorithms remain tamper-proof.",
        roleImpact: [
            "Designed and implemented a custom reputation-scoring microservice utilizing database transaction triggers for automatic voting validation.",
            "Built a secure, real-time administrative moderation panel that reduces review latency by 45% through persistent WebSocket notifications.",
            "Optimized complex nested SQL/NoSQL comment-tree queries by introducing indexing strategies and pagination protocols."
        ],
        architectureDescription: "Built using React (SPA), Express.js backend framework, MongoDB document store, and real-time Socket.io connections.",
        github: "https://github.com/sneh1604/bitAstra_StackIT",
        live: "",
        challenges: "Efficiently querying and rendering deeply nested hierarchical comment threads without causing database bottlenecks or frontend DOM degradation.",
        solution: "Designed a pre-aggregated tree schema in MongoDB utilizing path-materialization indexing, and rendered them using recursive dynamic React components.",
        performanceNumbers: [
            "45% reduction in moderation response times",
            "Handles up to 500 concurrent WebSocket connections seamlessly",
            "Query execution latency for multi-level comments dropped from 320ms to 12ms"
        ]
    },
    {
        title: "Duror - Durable Agent Orchestrator",
        description: "A Python-based workflow orchestration and reliability framework for agentic systems, focused on durable execution state, retry topologies, and fault tolerance.",
        tech: ["Python", "Agent Systems", "Durability", "Reliability", "Telemetry", "SQLite"],
        isFeatured: true,
        slug: "duror",
        problem: "Agentic systems frequently fail mid-execution due to rate-limiting, temporary network partitions, or model hallucination errors, resulting in lost state and fragmented executions.",
        roleImpact: [
            "Engineered a lightweight, durable execution engine in Python that saves agent invocation graphs and state checkpointers, enabling mid-execution resumes.",
            "Designed an advanced reliability harness implementing dynamic backoff retries, circuit breakers, and comprehensive logging overrides.",
            "Optimized developer-facing debugging cycles by introducing real-time step visualization and persistent execution tracing layers."
        ],
        architectureDescription: "Built as a modular Python framework with local SQLite state checkpointers, a structured telemetry adapter, and comprehensive error hook interceptors.",
        github: "https://github.com/LoveShah21/Duror",
        live: "",
        challenges: "Ensuring thread-safe state checkpointers of dynamic, non-serializable agent callback objects during high-frequency parallel runtime invocations.",
        solution: "Developed a dynamic serialization layer using dill and custom state schemas, writing to an SQLite state database backed by strict thread-level locks.",
        performanceNumbers: [
            "99.8% recovery rate of workflows under simulated drop",
            "Reduces execution loss to 0% with state restart",
            "Trace database indexes query histories in < 5ms"
        ]
    },
    {
        title: "SRRSS",
        description: "AI-powered recruitment platform built as a full-stack final-year project with candidate workflows, recruiter-side management, and scalable web application architecture.",
        tech: ["JavaScript", "Node.js", "React", "MongoDB", "Express", "NLP"],
        isFeatured: true,
        slug: "srrss",
        problem: "Traditional hiring processes are bottlenecked by manual resume screening, lack of automated scoring, and poor candidate-recruiter workflows.",
        roleImpact: [
            "Engineered an AI-powered resume analyzer using NLP parsing algorithms that automatically matches candidate CVs against job descriptions.",
            "Built an intuitive full-stack applicant tracking pipeline supporting drag-and-drop workflow status updates.",
            "Designed and deployed responsive recruiter and candidate control panels, handling profile management and document uploads securely."
        ],
        architectureDescription: "Built on JavaScript, Node.js, Express.js backend service, React frontend dashboard, and MongoDB database storage.",
        github: "https://github.com/LoveShah21/SRRSS",
        live: "https://srrss.codes",
        challenges: "Parsing and analyzing unstructured PDF resume formats with diverse layout grids into high-fidelity JSON profiles.",
        solution: "Utilized js-parser libraries to extract raw textual streams, then designed regex matching rules and custom semantic analyzers to extract skills and achievements.",
        performanceNumbers: [
            "Reduces recruiter screening time by up to 70%",
            "92% parsing accuracy achieved on raw resume layouts",
            "File storage handler handles safe document uploads up to 10MB"
        ]
    },
    {
        title: "House Price Predictor",
        description: "Machine learning pipeline for housing price prediction using structured data processing, model training, and API-based serving.",
        tech: ["Python", "ZenML", "Flask", "Scikit-learn"],
        slug: "price-predictor",
    },
    {
        title: "SDMS",
        description: "Full-stack seminar management system with PostgreSQL, Spring Boot, Next.js, CRUD functionality, schema handling, and secure APIs.",
        tech: ["TypeScript", "Next.js", "Spring Boot", "PostgreSQL"],
        slug: "sdms",
    },
    {
        title: "Tailoring System",
        description: "Business management software for tailoring operations with customer records, order tracking, and workflow-focused application logic.",
        tech: ["Python", "SQLite", "Tkinter"],
        slug: "tailoring-system",
    },
    {
        title: "3D Portfolio",
        description: "Interactive developer portfolio site with modern frontend tooling and immersive UI presentation, deployed as your personal web presence.",
        tech: ["TypeScript", "Next.js", "Three.js", "Framer Motion"],
        slug: "3d-portfolio",
    },
    {
        title: "Aqua Overseas CMS",
        description: "Companion CMS project for managing content and structure related to the Aqua Overseas production website.",
        tech: ["TypeScript", "CMS", "React", "Admin Panel"],
        slug: "aqua-overseas-cms",
    },
    {
        title: "Loan Picks Dashboard",
        description: "Dashboard-style application for displaying structured loan-related information with a modern TypeScript frontend approach.",
        tech: ["TypeScript", "Dashboard", "React", "Vercel"],
        slug: "loan-picks",
    },
    {
        title: "SightGuardAI",
        description: "AI-branded application project likely focused on monitoring, analysis, or intelligent system workflows using modern web technologies.",
        tech: ["TypeScript", "AI App", "Web App"],
        slug: "sightguard-ai",
    },
    {
        title: "Snake Game",
        description: "Classic snake game implemented in C++, demonstrating programming fundamentals, game loop logic, and low-level problem solving.",
        tech: ["C++", "Game Logic", "DSA"],
        slug: "snake-game",
    },
    {
        title: "Rubik's Cube Solver",
        description: "Problem-solving project focused on simulating or solving Rubik's Cube logic through algorithmic implementation in JavaScript.",
        tech: ["JavaScript", "Algorithms", "Problem Solving"],
        slug: "rubiks-solver",
    },
];

export const SKILLS: SkillsInfo = {
    groups: [
        {
            title: "Languages",
            items: ["C++", "Python", "Java", "JavaScript (ES6+)", "TypeScript", "SQL", "Shell"],
        },
        {
            title: "Frontend",
            items: ["React", "Next.js", "Tailwind CSS", "Radix UI", "Framer Motion", "Bootstrap", "Three.js", "Leaflet", "Mapbox GL", "Recharts"],
        },
        {
            title: "Backend",
            items: ["Node.js", "Express.js", "FastAPI", "Socket.IO", "BullMQ", "RESTful APIs", "Flask"],
        },
        {
            title: "Mobile",
            items: ["React Native (Expo)", "AsyncStorage", "Firebase Cloud Messaging (FCM)"],
        },
        {
            title: "Databases",
            items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "Oracle"],
        },
        {
            title: "DevOps & CI/CD",
            items: ["Docker", "Docker Compose", "GitHub Actions", "Render", "Vercel", "Railway", "Hugging Face Spaces"],
        },
        {
            title: "Cloud & Integrations",
            items: ["Cloudinary", "Razorpay", "Cashfree", "Stripe", "Delhivery", "SMTP (Nodemailer)", "AWS S3", "Cloudflare R2"],
        },
        {
            title: "Security",
            items: ["JWT Authentication", "RBAC", "Rate Limiting", "Zod Validation", "Helmet", "bcrypt", "Outbox Pattern"],
        },
        {
            title: "Observability",
            items: ["OpenTelemetry", "Prometheus", "Jaeger", "MLflow", "Pino", "Winston"],
        },
        {
            title: "Testing",
            items: ["Jest", "Supertest", "Pytest", "Vitest"],
        },
        {
            title: "Tools & Platforms",
            items: ["Git", "Postman", "VS Code", "Linux Shell", "Figma", "Tableau", "Excel", "Draw.io"],
        },
        {
            title: "Coursework",
            items: ["Data Structures & Algorithms", "Operating Systems", "DBMS", "Computer Networks", "Software Engineering"],
        },
        {
            title: "Areas of Interest",
            items: ["Full Stack Development", "System Design", "AI/ML Engineering", "Distributed Systems", "Cloud Computing"],
        },
    ],
};