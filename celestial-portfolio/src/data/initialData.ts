import {
  Profile,
  Education,
  Skill,
  Experience,
  Project,
  Certificate,
  ResumeItem,
  MediaItem,
  ContactMessage,
} from '../types';

export const initialProfile: Profile = {
  id: 'p-1',
  name: 'Dhinesh Kumar David',
  title: 'Full-Stack Engineer & Distributed Systems Architect',
  tagline: 'Crafting high-throughput cloud architectures, intelligent AI workflows, and cinematic web experiences.',
  bio: 'Passionate software engineer and computer science researcher dedicated to architecting resilient distributed systems, modern reactive web platforms, and generative AI pipelines. Experienced in bridging high-scale cloud infrastructure with fluid, human-centric user interfaces.',
  aboutHighlights: [
    '5+ years building and deploying scalable web services handling millions of daily events.',
    'Specialized in TypeScript/React/Next.js ecosystem, Go/Node.js microservices, and PostgreSQL/Redis.',
    'Deep experience in cloud orchestration (AWS, GCP, Docker, Kubernetes) and serverless architectures.',
    'Active open-source contributor and technical mentor with a passion for clean software engineering.'
  ],
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  resumeUrl: '#resume',
  status: 'Open to full-time engineering roles & high-impact contracts',
  location: 'San Francisco, CA / Remote Worldwide',
  email: 'dhineshkumardavid@gmail.com',
  githubUrl: 'https://github.com/dhineshkumardavid',
  linkedinUrl: 'https://linkedin.com/in/dhineshkumardavid',
  twitterUrl: 'https://twitter.com/dhinesh_dev',
  leetcodeUrl: 'https://leetcode.com',
  stats: {
    yearsExperience: 5,
    projectsCompleted: 34,
    certificatesEarned: 8,
    githubContributions: 1420
  }
};

export const initialProjects: Project[] = [
  {
    id: 'proj-1',
    title: 'NovaStream: Distributed Real-Time Inference Platform',
    shortDescription: 'Sub-50ms distributed LLM inference pipeline with dynamic batching, multi-region failover, and live WebSocket telemetry.',
    fullDescription: 'NovaStream is a production-grade distributed inference orchestration system designed to stream high-concurrency generative AI responses across edge nodes. Features dynamic request batching, intelligent token rate-limiting, edge caching with Redis, and a cinematic real-time monitoring HUD.',
    category: 'AI & ML',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Next.js 15', 'TypeScript', 'Node.js', 'Go', 'Redis', 'WebSockets', 'Tailwind CSS', 'Docker'],
    githubUrl: 'https://github.com/dhineshkumardavid/novastream-platform',
    demoUrl: 'https://novastream.dev',
    featured: true,
    keyFeatures: [
      'Sub-50ms TTFT (Time to First Token) dynamic token streaming pipeline',
      'Multi-region load balancing with automatic failover and circuit breaker',
      'Real-time WebSocket telemetry HUD with latency percentiles (p50, p95, p99)',
      'Token consumption analytics and role-based API key management'
    ],
    architectureNotes: 'Built on top of Go microservices communicating via gRPC with an edge-caching layer using Redis cluster. The frontend utilizes React Server Components and WebSocket streams for real-time visualization.',
    completionDate: '2025-02',
    displayOrder: 1
  },
  {
    id: 'proj-2',
    title: 'Aether Cloud: Kubernetes Event-Driven Orchestrator',
    shortDescription: 'Zero-config multi-tenant cloud container deployer with automated TLS, branch preview environments, and instant rollbacks.',
    fullDescription: 'An enterprise cloud deployment orchestrator that hooks into GitHub webhooks to provision containerized preview clusters in under 8 seconds. Includes automated SSL certificate rotation, live deployment logs via SSE, and zero-downtime rolling updates.',
    category: 'Cloud & DevOps',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Kubernetes', 'Go', 'PostgreSQL', 'Docker', 'React', 'Tailwind CSS', 'AWS EKS'],
    githubUrl: 'https://github.com/dhineshkumardavid/aether-orchestrator',
    demoUrl: 'https://aethercloud.io',
    featured: true,
    keyFeatures: [
      'Automated Git-push preview deployments with isolated namespaces',
      'Integrated Prometheus metrics and log tailing via Server-Sent Events',
      'One-click instant rollbacks with zero data loss',
      'Cost optimization engine analyzing idle container resource allocation'
    ],
    architectureNotes: 'Custom Kubernetes Operator written in Go interfacing with AWS EKS and cert-manager for automated wildcard SSL generation.',
    completionDate: '2024-11',
    displayOrder: 2
  },
  {
    id: 'proj-3',
    title: 'Chronos: High-Frequency Algorithmic Backtester',
    shortDescription: 'Nanosecond-precision financial market simulation engine with interactive WebGL order-book depth visualizer.',
    fullDescription: 'Chronos executes high-speed historical trade re-plays across terabytes of L2/L3 order book data. Built for algorithmic trading strategy development with real-time Monte Carlo risk simulations and portfolio optimization algorithms.',
    category: 'Full-Stack',
    imageUrl: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1200&q=80',
    technologies: ['TypeScript', 'Rust (Wasm)', 'React', 'Three.js / WebGL', 'Tailwind CSS', 'DuckDB'],
    githubUrl: 'https://github.com/dhineshkumardavid/chronos-engine',
    demoUrl: 'https://chronos-backtest.dev',
    featured: true,
    keyFeatures: [
      'WebAssembly-compiled simulation core executing 1M+ order ticks/sec in-browser',
      'Interactive 3D order-book heatmap visualization with WebGL',
      'Custom Sharpe, Sortino, and Maximum Drawdown analysis matrices',
      'Exportable strategy reports with interactive parameter sweeps'
    ],
    architectureNotes: 'Employs Rust compiled to Wasm running inside Web Workers for non-blocking multi-threaded mathematical calculations.',
    completionDate: '2024-08',
    displayOrder: 3
  },
  {
    id: 'proj-4',
    title: 'Synapse Graph: Collaborative Mind-Map & Knowledge Base',
    shortDescription: 'Real-time collaborative canvas powered by CRDTs (Yjs), bidirectional markdown wiki-links, and semantic search.',
    fullDescription: 'A modern knowledge exploration engine linking markdown notes into a visual semantic graph. Features multiplayer live cursor editing, vector-based similarity search via embeddings, and offline-first encrypted sync.',
    category: 'Open Source',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    technologies: ['React 19', 'Yjs / CRDTs', 'WebSockets', 'Supabase', 'Tailwind CSS', 'D3.js'],
    githubUrl: 'https://github.com/dhineshkumardavid/synapse-graph',
    demoUrl: 'https://synapsegraph.app',
    featured: false,
    keyFeatures: [
      'Conflict-free Replicated Data Type (CRDT) collaborative state engine',
      'Interactive D3 force-directed physics graph with 10,000+ nodes',
      'Local-first end-to-end encrypted storage with IndexedDB sync',
      'Semantic document cluster discovery using vector embeddings'
    ],
    architectureNotes: 'Peer-to-peer WebRTC fallback when available with central WebSocket relay for persistent Supabase document synchronization.',
    completionDate: '2024-04',
    displayOrder: 4
  },
  {
    id: 'proj-5',
    title: 'OmniVibe: Spatial Audio Synthesis Workstation',
    shortDescription: 'In-browser WebAudio digital audio workstation featuring 3D binaural spatialization and generative synthesizer nodes.',
    fullDescription: 'A futuristic sound design suite built on Web Audio API and Web Workers. Allows music producers and game developers to position multi-track audio in 3D binaural soundfields with custom DSP reverb convolution.',
    category: 'Full-Stack',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Web Audio API', 'TypeScript', 'React', 'Canvas API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/dhineshkumardavid/omnivibe-audio',
    demoUrl: 'https://omnivibe.studio',
    featured: false,
    keyFeatures: [
      'Binaural HRTF 3D sound positioning with real-time listener coordinates',
      'Modular node-based synth patch builder with polyphonic oscillators',
      'High-frame-rate oscilloscope and spectrum FFT visualizer',
      'Lossless WAV/FLAC audio rendering and multi-track export'
    ],
    architectureNotes: 'Custom AudioWorklet nodes running in dedicated audio threads for zero-jitter DSP rendering.',
    completionDate: '2023-12',
    displayOrder: 5
  },
  {
    id: 'proj-6',
    title: 'Prism: High-Performance Cross-Platform CLI Tooling',
    shortDescription: 'Lightning-fast terminal utility for repository auditing, secret scanning, and automated AST migrations.',
    fullDescription: 'Command-line developer utility built with Go and Rust that parses TypeScript/Python/Go codebases at 100,000 LOC/second to identify vulnerable tokens, dead code paths, and deprecated API signatures.',
    category: 'Open Source',
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    technologies: ['Go', 'Rust', 'Tree-sitter', 'GitHub Actions', 'CLI'],
    githubUrl: 'https://github.com/dhineshkumardavid/prism-cli',
    demoUrl: 'https://github.com/dhineshkumardavid/prism-cli/releases',
    featured: false,
    keyFeatures: [
      'Tree-sitter AST parsing engine for 14 programming languages',
      'Custom regex and entropy secret leak scanner with zero false positives',
      'Auto-fixing code transformer with interactive diff confirmation',
      'Native binaries for Linux, macOS (Apple Silicon + Intel), and Windows'
    ],
    architectureNotes: 'Leverages multi-threaded Go routines with memory-mapped file I/O for instantaneous scanning across massive monorepos.',
    completionDate: '2023-09',
    displayOrder: 6
  }
];

export const initialSkills: Skill[] = [
  // Frontend
  { id: 'sk-1', name: 'React / Next.js 15', category: 'Frontend', proficiency: 96, experienceYears: 5, featured: true, displayOrder: 1, description: 'Server Components, SSR, Suspense, App Router, Hooks Architecture' },
  { id: 'sk-2', name: 'TypeScript', category: 'Frontend', proficiency: 95, experienceYears: 5, featured: true, displayOrder: 2, description: 'Advanced generics, type gymnastics, strict mode architectural guarantees' },
  { id: 'sk-3', name: 'Tailwind CSS & Design Systems', category: 'Frontend', proficiency: 98, experienceYears: 5, featured: true, displayOrder: 3, description: 'Custom styling tokens, accessible UI, dark/light themes, micro-interactions' },
  { id: 'sk-4', name: 'Framer Motion & Animations', category: 'Frontend', proficiency: 92, experienceYears: 4, featured: true, displayOrder: 4, description: 'Layout animations, gesture physics, parallax, canvas particle systems' },
  { id: 'sk-5', name: 'Three.js / WebGL / Canvas', category: 'Frontend', proficiency: 85, experienceYears: 3, featured: false, displayOrder: 5, description: '3D scene rendering, custom shaders, dynamic particle physics' },

  // Backend & Systems
  { id: 'sk-6', name: 'Node.js / Express / Bun', category: 'Backend & Systems', proficiency: 94, experienceYears: 5, featured: true, displayOrder: 6, description: 'High-concurrency RESTful APIs, WebSockets, event loop optimization' },
  { id: 'sk-7', name: 'Go (Golang)', category: 'Backend & Systems', proficiency: 90, experienceYears: 3, featured: true, displayOrder: 7, description: 'Goroutines, gRPC microservices, high-throughput network daemons' },
  { id: 'sk-8', name: 'Rust & WebAssembly', category: 'Backend & Systems', proficiency: 80, experienceYears: 2, featured: false, displayOrder: 8, description: 'Systems programming, memory safety, client-side Wasm performance compute' },
  { id: 'sk-9', name: 'GraphQL & gRPC', category: 'Backend & Systems', proficiency: 88, experienceYears: 4, featured: false, displayOrder: 9, description: 'Schema stitching, Protocol Buffers, efficient cross-service RPC contracts' },

  // Cloud & DevOps
  { id: 'sk-10', name: 'Docker & Kubernetes', category: 'Cloud & DevOps', proficiency: 92, experienceYears: 4, featured: true, displayOrder: 10, description: 'Containerization, Helm charts, EKS/GKE cluster orchestration, ingress' },
  { id: 'sk-11', name: 'AWS & Google Cloud Platform', category: 'Cloud & DevOps', proficiency: 90, experienceYears: 4, featured: true, displayOrder: 11, description: 'ECS, S3, CloudFront, Lambda, Cloud Run, Pub/Sub, IAM security policies' },
  { id: 'sk-12', name: 'CI/CD & Infrastructure as Code', category: 'Cloud & DevOps', proficiency: 91, experienceYears: 4, featured: false, displayOrder: 12, description: 'GitHub Actions, Terraform, automated testing pipelines, zero-downtime rollout' },

  // Databases
  { id: 'sk-13', name: 'PostgreSQL & Supabase', category: 'Databases', proficiency: 95, experienceYears: 5, featured: true, displayOrder: 13, description: 'Complex indexing, RLS policies, materialized views, triggers, connection pooling' },
  { id: 'sk-14', name: 'Redis & Caching Strategies', category: 'Databases', proficiency: 92, experienceYears: 4, featured: true, displayOrder: 14, description: 'In-memory pub/sub, rate limiting, session stores, distributed locks' },
  { id: 'sk-15', name: 'Vector DBs (pgvector / Pinecone)', category: 'Databases', proficiency: 87, experienceYears: 2, featured: false, displayOrder: 15, description: 'High-dimensional embeddings index, similarity search, hybrid search' },

  // AI & Machine Learning
  { id: 'sk-16', name: 'LLM Orchestration & RAG', category: 'AI & Machine Learning', proficiency: 91, experienceYears: 3, featured: true, displayOrder: 16, description: 'Gemini API, OpenAI SDK, LangChain, semantic retrieval pipelines, function calling' },
  { id: 'sk-17', name: 'PyTorch & Hugging Face', category: 'AI & Machine Learning', proficiency: 82, experienceYears: 2, featured: false, displayOrder: 17, description: 'Model fine-tuning, embeddings generation, tokenization pipelines' },

  // Tools & Architecture
  { id: 'sk-18', name: 'System Design & Architecture', category: 'Tools & Architecture', proficiency: 94, experienceYears: 5, featured: true, displayOrder: 18, description: 'Event-driven design, CAP theorem trade-offs, microservices, reliability engineering' },
  { id: 'sk-19', name: 'Git & Monorepo Tooling', category: 'Tools & Architecture', proficiency: 96, experienceYears: 5, featured: false, displayOrder: 19, description: 'Turborepo, pnpm workspaces, complex branch workflows, semantic versioning' },
  { id: 'sk-20', name: 'Web Security & OAuth 2.0 / JWT', category: 'Tools & Architecture', proficiency: 90, experienceYears: 4, featured: false, displayOrder: 20, description: 'CORS, CSP headers, XSS/CSRF mitigations, PKCE token auth flows' }
];

export const initialExperience: Experience[] = [
  {
    id: 'exp-1',
    company: 'Nexus HyperCloud Systems',
    role: 'Lead Full-Stack & Infrastructure Engineer',
    employmentType: 'Full-time',
    location: 'San Francisco, CA (Hybrid)',
    startDate: '2023-03',
    endDate: 'Present',
    isCurrent: true,
    description: 'Leading the core platform team architecting next-generation cloud developer tooling, edge caching infrastructure, and AI workflow accelerators.',
    achievements: [
      'Architected and launched real-time developer preview clusters reducing average deployment latency by 64%.',
      'Scaled PostgreSQL and Redis caching layers to sustain 45,000+ RPS during peak traffic without performance degradation.',
      'Mentored 8 engineers across frontend, backend, and DevOps practices while introducing automated CI/CD canary deployments.',
      'Spearheaded the integration of distributed LLM inference microservices with multi-region failover.'
    ],
    technologies: ['Next.js 15', 'TypeScript', 'Go', 'PostgreSQL', 'Redis', 'Kubernetes', 'AWS', 'Docker'],
    companyLogoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
    companyUrl: 'https://nexuscloud.example.com',
    displayOrder: 1
  },
  {
    id: 'exp-2',
    company: 'Vanguard Quantum Technologies',
    role: 'Senior Software Engineer',
    employmentType: 'Full-time',
    location: 'Boston, MA (Remote)',
    startDate: '2021-06',
    endDate: '2023-02',
    isCurrent: false,
    description: 'Engineered high-performance real-time simulation dashboards and data visualization tools for enterprise scientific researchers.',
    achievements: [
      'Built a WebAssembly-powered WebGL canvas engine supporting over 100,000 concurrent data points at 60 FPS.',
      'Authored robust end-to-end WebSocket communication protocol with automatic reconnection and message deduplication.',
      'Decreased frontend bundle size by 42% through aggressive tree-shaking, code splitting, and dynamic chunk loading.'
    ],
    technologies: ['React', 'TypeScript', 'Rust (Wasm)', 'WebSockets', 'GraphQL', 'Tailwind CSS', 'Docker'],
    companyLogoUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=200&q=80',
    companyUrl: 'https://vanguardquantum.example.com',
    displayOrder: 2
  },
  {
    id: 'exp-3',
    company: 'Apex Digital Labs',
    role: 'Full-Stack Software Engineer',
    employmentType: 'Full-time',
    location: 'Austin, TX',
    startDate: '2019-08',
    endDate: '2021-05',
    isCurrent: false,
    description: 'Developed modern SaaS web applications, REST/GraphQL microservices, and database management utilities for high-growth tech startups.',
    achievements: [
      'Designed and shipped 12+ production client web portals with 99.98% uptime SLA.',
      'Implemented automated billing and subscription pipelines handling over $2M in annual recurring transactions via Stripe.',
      'Refactored legacy monolithic backend into decoupled containerized microservices.'
    ],
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker', 'Stripe API'],
    companyLogoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=200&q=80',
    companyUrl: 'https://apexdigitallabs.example.com',
    displayOrder: 3
  }
];

export const initialEducation: Education[] = [
  {
    id: 'edu-1',
    institution: 'University of California, Berkeley',
    degree: 'Master of Science (M.S.)',
    fieldOfStudy: 'Computer Science (Distributed Systems & AI)',
    startYear: '2020',
    endYear: '2022',
    gradeOrGpa: '3.94 / 4.0 (Dean’s Honors)',
    location: 'Berkeley, California',
    description: 'Specialized in Distributed Operating Systems, High-Performance Cloud Computing, Machine Learning Systems, and Advanced Algorithms. Published graduate research on consensus protocols and edge computation scheduling.',
    coursework: [
      'Distributed Systems & Cloud Architecture',
      'Advanced Database Management Systems',
      'Deep Learning & Neural Networks',
      'Computer Systems Security & Cryptography',
      'Concurrent & Parallel Programming'
    ],
    logoUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=200&q=80',
    displayOrder: 1
  },
  {
    id: 'edu-2',
    institution: 'University of Washington',
    degree: 'Bachelor of Science (B.S.)',
    fieldOfStudy: 'Computer Science & Software Engineering',
    startYear: '2016',
    endYear: '2020',
    gradeOrGpa: '3.89 / 4.0 (Magna Cum Laude)',
    location: 'Seattle, Washington',
    description: 'Comprehensive curriculum spanning Data Structures, Operating Systems, Computer Networks, Software Engineering Principles, and Algorithm Design. President of the Association for Computing Machinery (ACM) student chapter.',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems Architecture',
      'Computer Networks & Protocols',
      'Object-Oriented Design Patterns',
      'Web Application Engineering'
    ],
    logoUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=200&q=80',
    displayOrder: 2
  }
];

export const initialCertificates: Certificate[] = [
  {
    id: 'cert-1',
    title: 'AWS Certified Solutions Architect – Professional (SAP-C02)',
    issuingOrganization: 'Amazon Web Services (AWS)',
    issueDate: '2024-05',
    expirationDate: '2027-05',
    credentialId: 'AWS-PSA-94827103',
    credentialUrl: 'https://aws.amazon.com/verification',
    imageUrl: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=600&q=80',
    skillsCovered: ['Multi-Tier Cloud Architecture', 'High Availability & Disaster Recovery', 'Cost Optimization', 'VPC & Security'],
    displayOrder: 1
  },
  {
    id: 'cert-2',
    title: 'Google Cloud Certified – Professional Cloud Architect',
    issuingOrganization: 'Google Cloud Platform (GCP)',
    issueDate: '2024-02',
    expirationDate: '2026-02',
    credentialId: 'GCP-PCA-88219401',
    credentialUrl: 'https://cloud.google.com/certification',
    imageUrl: 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?auto=format&fit=crop&w=600&q=80',
    skillsCovered: ['Cloud Run & GKE', 'BigQuery & Data Pipelines', 'IAM & Cloud Security', 'Scalable Microservices'],
    displayOrder: 2
  },
  {
    id: 'cert-3',
    title: 'Certified Kubernetes Administrator (CKA)',
    issuingOrganization: 'Cloud Native Computing Foundation (CNCF)',
    issueDate: '2023-10',
    expirationDate: '2026-10',
    credentialId: 'CKA-99201482-LF',
    credentialUrl: 'https://www.cncf.io/certification/cka/',
    imageUrl: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=600&q=80',
    skillsCovered: ['Cluster Architecture', 'Storage & Persistent Volumes', 'Networking & Ingress', 'Troubleshooting & Pod Security'],
    displayOrder: 3
  },
  {
    id: 'cert-4',
    title: 'Meta Certified Senior Front-End Developer',
    issuingOrganization: 'Meta Platforms / Coursera',
    issueDate: '2023-04',
    expirationDate: 'Lifetime',
    credentialId: 'META-FED-771920',
    credentialUrl: 'https://coursera.org/verify/professional-cert',
    imageUrl: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=600&q=80',
    skillsCovered: ['React 18/19 Advanced Patterns', 'Web Performance Optimization', 'State Management', 'Testing & CI/CD'],
    displayOrder: 4
  }
];

export const initialResumes: ResumeItem[] = [
  {
    id: 'res-1',
    title: 'Dhinesh_Kumar_David_Senior_FullStack_Engineer_2026.pdf',
    fileUrl: '#resume-download',
    fileSize: '184 KB',
    uploadedAt: '2026-02-15',
    isActive: true,
    versionNotes: 'Comprehensive resume highlighting distributed systems, full-stack architecture, cloud computing, and AI systems leadership.'
  }
];

export const initialMedia: MediaItem[] = [
  {
    id: 'med-1',
    title: 'Keynote Speaker at KubeCon Global Summit',
    category: 'Conferences',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    caption: 'Delivering keynote on "Edge Orchestration and Real-Time Event Pipelines at Scale" in front of 2,500+ cloud engineers.',
    date: '2024-11',
    tags: ['Keynote', 'Kubernetes', 'Cloud Systems', 'Conference'],
    displayOrder: 1
  },
  {
    id: 'med-2',
    title: '1st Place Grand Champions – Silicon Valley AI Hackathon',
    category: 'Hackathons',
    imageUrl: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    caption: 'Our team engineered an autonomous multi-agent code analysis suite within 48 hours, taking 1st place among 120+ teams.',
    date: '2024-06',
    tags: ['Hackathon', 'AI Agents', 'First Place', 'Innovation'],
    displayOrder: 2
  },
  {
    id: 'med-3',
    title: 'High-Density Engineering Workstation & Lab',
    category: 'Tech Setup',
    imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=1200&q=80',
    caption: 'Ergonomic dual-monitor setup with mechanical split keyboard, M3 Max workstation, and dedicated Linux testing cluster.',
    date: '2025-01',
    tags: ['Workspace', 'Desk Setup', 'Productivity', 'Hardware'],
    displayOrder: 3
  },
  {
    id: 'med-4',
    title: 'Tech Talk: Next.js 15 & High-Scale React Architecture',
    category: 'Talks & Workshops',
    imageUrl: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=80',
    caption: 'Hosted deep-dive workshop for 300+ developers on React Server Components, Streaming SSR, and optimized bundle caching.',
    date: '2024-09',
    tags: ['Workshop', 'React', 'Next.js', 'Mentorship'],
    displayOrder: 4
  }
];

export const initialMessages: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@techventures.io',
    subject: 'Staff Infrastructure Role Inquiry',
    message: 'Hi Dhinesh, I was thoroughly impressed by your NovaStream project architecture. We are scaling our distributed inference cloud and would love to discuss a Staff Engineer opportunity with you.',
    createdAt: '2026-08-20T14:32:00Z',
    isRead: false
  },
  {
    id: 'msg-2',
    name: 'Alexandre Dubois',
    email: 'alex@cloudnativecap.com',
    subject: 'Keynote invitation for European Cloud Summit',
    message: 'Hello! Following your talk on edge Kubernetes orchestration, our steering committee would love to invite you to speak at our autumn summit in Paris.',
    createdAt: '2026-08-18T09:15:00Z',
    isRead: true
  }
];
