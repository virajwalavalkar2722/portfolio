import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectPageClient from "@/components/v2/ProjectPageClient";

// All projects data — single source of truth
const PROJECTS_DATA = [
  {
    id: "nyaymitra",
    number: "01",
    title: "NyayMitra",
    subtitle: "AI Legal Aid Platform",
    year: "2025",
    category: "Web App · AI / ML",
    link: "https://github.com/Viraj2722/NyayMitra",
    liveLink: "https://nyay-mitraa.vercel.app",
    heroImage: "/images/projects/13.webp",
    images: ["/images/projects/13.webp"],
    tech: ["Next.js", "Python Flask", "Gemini 2.5 Flash API", "Firebase", "Google Maps API"],
    overview:
      "NyayMitra is an AI powered multilingual legal aid platform built to bridge the gap between citizens and legal resources in India. It supports Hindi, Marathi and Hinglish with real time legal category classification and plain language rights guidance.",
    impact: [
      "Supports 36 NALSA registered legal aid centers across India with Google Maps based matching",
      "Real time urgency detection routes critical cases to emergency helplines automatically",
      "Multilingual NLP classifies legal queries in Hindi, Marathi and Hinglish without manual tagging",
      "Category aware filtering surfaces the most relevant aid center for each query type",
    ],
    role: "Full Stack Developer",
    duration: "3 months",
    team: "Solo project",
    challenge:
      "Most legal aid platforms are English only and require users to already know legal terminology. NyayMitra removes both barriers by combining AI translation with plain language summaries of their rights.",
  },
  {
    id: "flowforge",
    number: "02",
    title: "FlowForge",
    subtitle: "Workflow and Job Orchestration Engine",
    year: "2026",
    category: "Backend · Systems",
    link: "https://github.com/Viraj2722/FlowForge",
    liveLink: "",
    heroImage: "/images/projects/flowforge.svg",
    images: ["/images/projects/flowforge.svg"],
    tech: ["Java 21", "Spring Boot 4", "PostgreSQL", "Flyway", "Spring Security", "Docker", "Next.js"],
    overview:
      "FlowForge is an enterprise workflow and job orchestration engine. Multi step workflows are defined as a dependency graph, their tasks run concurrently, transient failures are retried with exponential backoff and permanently broken tasks land in a dead letter queue with replay. A Next.js console shows each run as a live dependency graph.",
    impact: [
      "Runs dependency graphs in parallel on a bounded thread pool, benchmarked at roughly 6x speedup for I/O bound tasks at pool size 8",
      "Exponential backoff retries with a dead letter queue and one click replay for tasks that fail permanently",
      "Framework free engine core written in plain Java so the scheduler, retry maths and rule engine are unit tested without booting Spring",
      "Stateless JWT security with four roles, Flyway migrations, optimistic locking, audit trail and Testcontainers integration tests",
    ],
    role: "Backend Engineer",
    duration: "3 weeks",
    team: "Solo project",
    challenge:
      "Most portfolio backends are CRUD apps. FlowForge puts the hard part at the centre: a topological scheduler that honours dependencies while running independent tasks in parallel, with retries, graceful shutdown and a clean split between the framework free core and Spring, JPA and JDBC adapters around it.",
  },
  {
    id: "aeromen",
    number: "03",
    title: "Aeromen Clothing",
    subtitle: "Full Stack E-commerce Platform",
    year: "2025",
    category: "Web App · Freelance",
    link: "https://github.com/Viraj2722/aeromen-website",
    liveLink: "https://www.aeromenclothing.com/",
    heroImage: "/images/projects/10.png",
    images: ["/images/projects/10.png"],
    tech: ["Next.js", "Node.js", "AWS S3", "DynamoDB", "CDN", "Tailwind CSS"],
    overview:
      "A production grade e-commerce website and admin portal built for Aeromen Clothing LLP. The platform handles product listings, order management, media uploads via AWS S3 and CDN accelerated delivery for fast page loads.",
    impact: [
      "Live at aeromenclothing.com serving real customers",
      "AWS S3 and DynamoDB backend scales without manual intervention",
      "CDN delivery reduces image load time by over 60 percent versus origin serving",
      "Admin portal allows nontechnical staff to manage inventory and orders without code changes",
    ],
    role: "Full Stack Software Developer (Freelance)",
    duration: "June 2025 to August 2025",
    team: "Solo freelance engagement",
    challenge:
      "The client needed a low overhead system that a small team could operate without technical knowledge. The admin panel was designed around this constraint with guided workflows for every operation.",
  },
  {
    id: "reimburseflow",
    number: "04",
    title: "ReimburseFlow",
    subtitle: "Expense Reimbursement and Approvals",
    year: "2026",
    category: "Web App · Full Stack",
    link: "https://github.com/Viraj2722/ReimburseFlow",
    liveLink: "",
    heroImage: "/images/projects/reimburseflow.svg",
    images: ["/images/projects/reimburseflow.svg"],
    tech: ["Next.js 16", "TypeScript", "Supabase", "Tailwind CSS", "OCR Parsing", "Exchange Rate API"],
    overview:
      "ReimburseFlow is a multi role expense reimbursement platform for companies. Employees submit claims with receipts, an OCR endpoint pre fills merchant, amount, date and currency, and each claim moves through a configurable chain of approvers with conditional rules.",
    impact: [
      "Configurable multi step approval chains with percentage threshold, specific approver and hybrid conditional rules",
      "Receipt OCR route extracts merchant, amount, date, currency and expense type, preferring grand total lines over tax and noise lines",
      "Live country and exchange rate data converts every claim into the company currency",
      "Route level guards give admins, managers and employees separate workspaces backed by Supabase authentication",
    ],
    role: "Full Stack Developer",
    duration: "Single day sprint",
    team: "Team project with 1 collaborator",
    challenge:
      "Real approval policies are rarely linear. Modelling sequential approvers together with rules such as sixty percent consensus or a mandatory CFO sign off meant designing the approval data model before any UI, so every rule could be evaluated the same way.",
  },
  {
    id: "pulp",
    number: "05",
    title: "PULP",
    subtitle: "Secure Code and Text Sharing",
    year: "2023",
    category: "Web App · Open Source",
    link: "https://github.com/Viraj2722/pulp",
    liveLink: "https://pulpx.vercel.app/",
    heroImage: "/images/projects/1.png",
    images: ["/images/projects/1.png"],
    tech: ["Next.js", "Golang", "Redis", "Node.js", "Tailwind CSS"],
    overview:
      "PULP is a secure platform for sharing text and code snippets using password encryption and one-time access keys. It includes a published VS Code extension on the Microsoft Marketplace and a CLI tool for terminal based sharing.",
    impact: [
      "VS Code extension published on Microsoft Marketplace used by developers daily",
      "Redis caching reduces database reads by 80 percent for frequently accessed snippets",
      "Won 1st place at SFIT Semester 4 Software Engineering Project Competition",
      "CLI tool enables sharing without leaving the terminal",
    ],
    role: "Full Stack Developer",
    duration: "2 months",
    team: "Solo project",
    challenge:
      "Designing a sharing system that is genuinely private required rethinking the typical pastebin model. Access keys are derived from content hashes and never stored in plain text.",
  },
  {
    id: "aegisapi",
    number: "06",
    title: "AegisAPI",
    subtitle: "AI API Security Platform",
    year: "2025",
    category: "Web App · AI / ML",
    link: "https://github.com/Viraj2722/Aegis-API",
    liveLink: "",
    heroImage: "/images/projects/14.jpg",
    images: ["/images/projects/14.jpg"],
    tech: ["Python", "Machine Learning", "Isolation Forest", "Graph Analysis"],
    overview:
      "AegisAPI is an AI driven platform that discovers stale or undocumented APIs in a codebase, detects anomalies in API behavior patterns using Isolation Forest, and surfaces prioritized risks through interactive graph visualization.",
    impact: [
      "Isolation Forest model detects behavioral anomalies with minimal false positives",
      "Graph visualization reveals hidden API dependencies across microservices",
      "Automated scanning reduces manual security audit time significantly",
      "Risk scoring helps teams prioritize remediation by business impact",
    ],
    role: "ML and Backend Developer",
    duration: "2 months",
    team: "Team project",
    challenge:
      "API behavior is highly contextual making rule based anomaly detection unreliable. Using Isolation Forest allowed the system to learn normal patterns per endpoint rather than applying blanket thresholds.",
  },
  {
    id: "aksharaya",
    number: "07",
    title: "Aksharaya",
    subtitle: "Bilingual Headless CMS Website",
    year: "2026",
    category: "Web App · CMS",
    link: "https://github.com/Viraj2722/aksharaya",
    liveLink: "https://www.aksharaya.org/",
    heroImage: "/images/projects/aksharaya.svg",
    images: ["/images/projects/aksharaya.svg"],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "WordPress REST API", "Framer Motion"],
    overview:
      "A bilingual website for Aksharaya, an initiative celebrating Indian scripts, calligraphy and typography. Content is managed in WordPress and delivered through a custom Next.js frontend with events, gallery, blogs, products, team and about pages in English and Marathi.",
    impact: [
      "Headless WordPress integration serves events, media, posts and products through the REST API with hourly incremental revalidation",
      "English and Marathi language toggle persists the visitor preference across sessions",
      "Sanitised rendering and URL rewriting repair legacy CMS content so old images and captions keep working after the domain move",
      "Carousels, gallery grid and detail pages built with Framer Motion for a calm editorial feel",
    ],
    role: "Full Stack Developer",
    duration: "June 2026 to October 2026",
    team: "Solo project",
    challenge:
      "The CMS content was written years before the new site existed, with legacy URLs and stray formatting characters. A thin sanitising layer between WordPress and React let the editors keep their workflow while the frontend stayed clean and fast.",
  },
  {
    id: "erp",
    number: "08",
    title: "ERP System",
    subtitle: "Enterprise Management Platform",
    year: "2024",
    category: "Web App",
    link: "https://github.com/Viraj2722/erp-system",
    liveLink: "",
    heroImage: "/images/projects/9.png",
    images: ["/images/projects/9.png"],
    tech: ["Java", "JSP", "Servlets", "MySQL"],
    overview:
      "A modular ERP system built during my internship at SDAC Infotech using Java Servlets and JSP. It covers inventory management, sales tracking, employee records and automated analytics dashboards with role based access control.",
    impact: [
      "MVC architecture separates business logic cleanly from the presentation layer",
      "Optimized SQL queries reduced report generation time for large datasets",
      "Automated reporting system replaced manual spreadsheet based analytics",
      "Role based dashboards ensure each department sees only relevant data",
    ],
    role: "Full Stack Development Intern",
    duration: "August 2024 to January 2025 at SDAC Infotech",
    team: "Internship project",
    challenge:
      "Working within the constraints of Java Servlet architecture without modern frameworks required deep understanding of the MVC pattern and careful management of session state and database connections.",
  },
  {
    id: "evalez",
    number: "09",
    title: "EVAL-EZ",
    subtitle: "Assignment Management Platform",
    year: "2025",
    category: "Web App",
    link: "https://github.com/Viraj2722/eval-ease",
    liveLink: "https://evalez.netlify.app/",
    heroImage: "/images/projects/11.png",
    images: ["/images/projects/11.png"],
    tech: ["Next.js", "Drizzle ORM", "PostgreSQL", "NextAuth", "Tailwind CSS"],
    overview:
      "EVAL-EZ is a role based assignment management platform for educational institutions. Teachers publish assignments with rubrics, students submit work, and grading with feedback happens in one unified workflow.",
    impact: [
      "Role based access ensures teachers and students see only what is relevant to them",
      "NextAuth integration provides secure single sign on with institution accounts",
      "Drizzle ORM with PostgreSQL provides type safe database queries across the stack",
      "Automated submission tracking eliminates manual grade book management",
    ],
    role: "Full Stack Developer",
    duration: "6 weeks",
    team: "Solo project",
    challenge:
      "Building a grading system that is both flexible for teachers and intuitive for students required extensive user journey mapping before writing a single line of code.",
  },
  {
    id: "finance-api",
    number: "10",
    title: "Finance Dashboard API",
    subtitle: "Role Based Analytics Backend",
    year: "2026",
    category: "Backend · API",
    link: "https://github.com/Viraj2722/finance-dashboard-api",
    liveLink: "",
    heroImage: "/images/projects/finance-api.svg",
    images: ["/images/projects/finance-api.svg"],
    tech: ["Node.js", "TypeScript", "Fastify", "PostgreSQL", "Prisma", "Zod", "JWT"],
    overview:
      "A finance data processing backend with clean layered architecture. It manages users and financial records, enforces viewer, analyst and admin permissions, and exposes dashboard analytics for summaries, category breakdowns, monthly trends and recent activity.",
    impact: [
      "Three role access model enforced in middleware, with inactive users blocked from every protected route",
      "Dashboard analytics built on Prisma aggregates, group by queries and SQL date truncation for a six month trend window",
      "Soft deleted records are excluded from every list and analytics query while staying auditable",
      "Zod validation and a centralised error handler return one consistent response envelope with accurate status codes",
    ],
    role: "Backend Developer",
    duration: "1 day",
    team: "Solo project",
    challenge:
      "Keeping permissions, validation and business logic from leaking into each other required a strict route, controller, service and data layer split, so every rule has exactly one place to live.",
  },
  {
    id: "weather-chat",
    number: "11",
    title: "Weather Chat",
    subtitle: "Streaming AI Agent Interface",
    year: "2026",
    category: "Web App · AI / ML",
    link: "https://github.com/Viraj2722/weather-chat-app",
    liveLink: "https://weather-chat-app-nu.vercel.app",
    heroImage: "/images/projects/weather-chat.svg",
    images: ["/images/projects/weather-chat.svg"],
    tech: ["Next.js 14", "React 18", "TypeScript", "Tailwind CSS", "Streaming API"],
    overview:
      "A conversational interface for a weather AI agent. It streams responses as they are generated and gives users full control over their chat history, from renaming and searching sessions to editing a message and regenerating the reply.",
    impact: [
      "Streaming responses with a loading indicator and a one click stop button that aborts the in flight request",
      "Full chat management: create, rename, search and delete sessions, with history persisted in local storage",
      "Edit any message and regenerate the response from that point",
      "Responsive layout with persistent dark and light themes across mobile, tablet and desktop",
    ],
    role: "Frontend Developer",
    duration: "3 days",
    team: "Solo project",
    challenge:
      "Streaming UIs break easily when users interrupt them. Cancelling requests cleanly, keeping partial messages consistent and letting people edit history mid conversation needed careful state design in a dedicated chat hook.",
  },
  {
    id: "gig-tasks",
    number: "12",
    title: "Gig Task Manager",
    subtitle: "Flutter Task App for Gig Workers",
    year: "2026",
    category: "Mobile",
    link: "https://github.com/Viraj2722/gig_task_manager-app",
    liveLink: "",
    heroImage: "/images/projects/gig-tasks.svg",
    images: ["/images/projects/gig-tasks.svg"],
    tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "BLoC", "get_it"],
    overview:
      "A task management app for gig workers built with Flutter and Firebase. Users sign in, create tasks with a due date and priority, filter by status and priority, and mark work complete, all synced through Cloud Firestore.",
    impact: [
      "Clean architecture with separate data, domain and presentation layers per feature",
      "BLoC state management with get_it and injectable dependency injection",
      "Combinable priority and status filters with tasks sorted by due date",
      "Firebase email authentication with automatic session persistence on iOS and Android",
    ],
    role: "Mobile Developer",
    duration: "1 day",
    team: "Solo project",
    challenge:
      "A small app is the easiest place to skip structure. Applying feature first clean architecture with functional error handling kept the code testable and showed how the same patterns scale to larger mobile products.",
  },
  {
    id: "faq-ir",
    number: "13",
    title: "FAQ Retrieval Engine",
    subtitle: "Classical Information Retrieval System",
    year: "2025",
    category: "AI / ML",
    link: "https://github.com/Viraj2722/IR_mini_project",
    liveLink: "",
    heroImage: "/images/projects/faq-ir.svg",
    images: ["/images/projects/faq-ir.svg"],
    tech: ["Python", "Streamlit", "scikit-learn", "NLTK", "pandas"],
    overview:
      "A search engine for a mental health FAQ dataset that implements the core ideas of information retrieval from scratch. It combines ranked and boolean retrieval with query expansion and relevance feedback, wrapped in an interactive Streamlit app.",
    impact: [
      "Vector space ranking with TF-IDF and cosine similarity alongside boolean AND, OR and NOT retrieval over a hand built inverted index",
      "Query expansion using WordNet and Rocchio relevance feedback that refines results from user judgements",
      "Zone and parametric indexing so questions and answers can be searched separately",
      "Built in evaluation with precision, recall, F1 and mean average precision",
    ],
    role: "ML Developer",
    duration: "September 2025 to October 2025",
    team: "Solo project",
    challenge:
      "Libraries hide how search really works. Implementing the inverted index, boolean model and Rocchio updates directly made the trade offs between recall and precision visible instead of abstract.",
  },
  {
    id: "cancer-ml",
    number: "14",
    title: "Diagnosis ML App",
    subtitle: "Breast Cancer Classification Studio",
    year: "2025",
    category: "AI / ML",
    link: "https://github.com/Viraj2722/ML_mini_project",
    liveLink: "",
    heroImage: "/images/projects/cancer-ml.svg",
    images: ["/images/projects/cancer-ml.svg"],
    tech: ["Python", "Streamlit", "scikit-learn", "pandas", "seaborn"],
    overview:
      "An interactive Streamlit workbench for breast cancer diagnosis prediction on the Wisconsin dataset. Users explore the data, train and tune three classifiers, compare their performance and predict a new case from their own inputs. Built for education and research, not medical use.",
    impact: [
      "Three classifiers trained and compared side by side: Logistic Regression, Random Forest and Gradient Boosting",
      "Evaluation with accuracy, precision, recall, F1, ROC AUC, confusion matrices and performance charts",
      "Multi page exploratory data analysis plus model interpretation views",
      "New case prediction from user supplied measurements, with session state keeping trained models between steps",
    ],
    role: "ML Developer",
    duration: "Course mini project",
    team: "Solo project",
    challenge:
      "A model is only useful if people can interrogate it. Turning the training, tuning and comparison workflow into a guided multi page app made the reasoning behind each metric easy to follow.",
  },
  {
    id: "eduweb",
    number: "15",
    title: "EduWeb",
    subtitle: "Education Platform Website",
    year: "2023",
    category: "Web App",
    link: "https://github.com/Viraj2722/eduweb",
    liveLink: "https://viraj2722.github.io/eduweb/",
    heroImage: "/images/projects/5.png",
    images: ["/images/projects/5.png"],
    tech: ["HTML", "CSS", "JavaScript"],
    overview:
      "EduWeb is a fully responsive education platform landing page showcasing courses, instructors and enrollment flows. Built with clean semantic HTML and handcrafted CSS, it demonstrates strong frontend fundamentals and a clear understanding of UI layout for educational products.",
    impact: [
      "Fully responsive layout works across mobile, tablet and desktop without any framework",
      "Semantic HTML structure improves accessibility and SEO out of the box",
      "Smooth scroll navigation and interactive course cards built with vanilla JavaScript",
      "Published live on GitHub Pages with zero build tooling required",
    ],
    role: "Frontend Developer",
    duration: "2 weeks",
    team: "Solo project",
    challenge:
      "Designing a polished multi section page without any CSS framework forced a deep understanding of flexbox, grid, and responsive design principles from first principles.",
  },
  {
    id: "grilli",
    number: "16",
    title: "Grilli",
    subtitle: "Restaurant Landing Page",
    year: "2024",
    category: "Web App",
    link: "https://github.com/Viraj2722/grilli",
    liveLink: "https://viraj2722.github.io/grilli/",
    heroImage: "/images/projects/7.png",
    images: ["/images/projects/7.png"],
    tech: ["HTML", "CSS", "JavaScript"],
    overview:
      "Grilli is a stylish restaurant website showcasing modern web design with a focus on typography, layout, and smooth user experience. It features menu sections, a reservation flow, customer testimonials and an elegant hero presentation.",
    impact: [
      "Demonstrates strong HTML and CSS fundamentals with a polished production quality design",
      "Smooth hover animations and scroll interactions create a premium feel without any framework overhead",
      "Mobile responsive layout works cleanly across all screen sizes",
      "Published live as a GitHub Pages site",
    ],
    role: "Frontend Developer",
    duration: "2 weeks",
    team: "Solo project",
    challenge:
      "Creating a visually premium experience using only vanilla HTML, CSS and JavaScript meant every animation and layout trick had to be handcrafted rather than pulled from a component library.",
  },
  {
    id: "polyzon",
    number: "17",
    title: "Polyzon",
    subtitle: "Blockchain E-commerce",
    year: "2024",
    category: "Web App · Blockchain",
    link: "https://github.com/Viraj2722/Polyzon",
    liveLink: "https://polyzon.vercel.app/",
    heroImage: "/images/projects/2.png",
    images: ["/images/projects/2.png"],
    tech: ["Next.js", "Polygon", "Web3.js"],
    overview:
      "Polyzon is a decentralized e-commerce platform built on Polygon. Smart contracts handle product listings, purchases and fund escrow removing the need for a centralized payment processor.",
    impact: [
      "Smart contract escrow ensures buyer protection without a centralized intermediary",
      "Polygon network keeps gas fees below a cent per transaction",
      "Sellers receive funds automatically on delivery confirmation",
      "Transparent transaction history builds trust without a ratings system",
    ],
    role: "Blockchain and Frontend Developer",
    duration: "4 weeks",
    team: "Team project",
    challenge:
      "Making blockchain UX accessible to users unfamiliar with wallets required abstracting the signing flow behind familiar checkout UI patterns.",
  },
  {
    id: "skyscan",
    number: "18",
    title: "SkyScan",
    subtitle: "Mobile Billboard Detection App",
    year: "2025",
    category: "Mobile",
    link: "https://github.com/Viraj2722/skyscan",
    liveLink: "",
    heroImage: "",
    images: [],
    tech: ["Flutter", "Dart", "FastAPI", "Next.js", "Supabase", "Tailwind CSS"],
    overview:
      "SkyScan is a cross platform mobile application using computer vision to detect and classify outdoor billboards from photos. Users earn points for verified submissions creating a gamified civic dataset.",
    impact: [
      "AI model detects billboard boundaries in real time from the phone camera feed",
      "Gamification and real time leaderboards drive continued user contributions",
      "Next.js admin dashboard allows the moderation team to review and approve reports",
      "Supabase backend synchronizes leaderboard state across all devices in real time",
    ],
    role: "Full Stack Developer",
    duration: "3 months",
    team: "Team project",
    challenge:
      "Keeping the mobile experience fast while running ML inference required offloading heavy computation to FastAPI microservices and caching intermediate results at the edge.",
  },
  {
    id: "solfit",
    number: "19",
    title: "SolFit",
    subtitle: "Blockchain Fitness App",
    year: "2024",
    category: "Mobile · Blockchain",
    link: "https://github.com/xydv/solfit",
    liveLink: "",
    heroImage: "/images/projects/4.png",
    images: ["/images/projects/4.png"],
    tech: ["React Native", "Rust", "Anchor", "Solana", "Google Fit API", "Health Connect"],
    overview:
      "SolFit is a Solana based fitness challenge platform where users commit SOL tokens to step count challenges. Smart contracts validate step data via Google Fit API and distribute rewards automatically to challenge winners.",
    impact: [
      "On chain reward distribution eliminates trust issues in fitness challenges",
      "Cryptographic validation of step counts prevents gaming the system",
      "Google Fit and Health Connect integration works across Android devices",
      "Anchor framework provides type safe Solana program interactions",
    ],
    role: "Mobile and Smart Contract Developer",
    duration: "6 weeks",
    team: "Team project",
    challenge:
      "Connecting real world health sensor data to an on chain smart contract required building a trusted oracle layer that cryptographically signs step counts before submitting them to the Solana program.",
  },
];

const BASE_URL = "https://virajwalavalkar.dev";

function truncate(str: string, max: number) {
  return str.length > max ? str.slice(0, max - 1) + "…" : str;
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const project = PROJECTS_DATA.find((p) => p.id === params.id);
  if (!project) return { title: "Project Not Found" };

  const shortDesc = truncate(project.overview, 160);
  const ogImage = project.heroImage
    ? `${BASE_URL}${project.heroImage}`
    : `${BASE_URL}/og-image.png`;
  const canonicalUrl = `${BASE_URL}/projects/${project.id}`;

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: shortDesc,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: `${project.title} | Viraj Walavalkar`,
      description: shortDesc,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${project.title} project screenshot` }],
      siteName: "Viraj Walavalkar Portfolio",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Viraj Walavalkar`,
      description: shortDesc,
      images: [ogImage],
      creator: "@WalavalkarViraj",
    },
  };
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = PROJECTS_DATA.find((p) => p.id === params.id);
  if (!project) notFound();

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.overview,
    applicationCategory: "WebApplication",
    author: {
      "@type": "Person",
      name: "Viraj Walavalkar",
      url: BASE_URL,
    },
    url: project.liveLink || project.link,
    datePublished: project.year,
    ...(project.heroImage && { image: `${BASE_URL}${project.heroImage}` }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectPageClient project={project} />
    </>
  );
}
