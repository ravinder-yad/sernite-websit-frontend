import {
  Globe,
  Code2,
  Smartphone,
  Cloud,
  Brain,
  Palette,
  ShoppingCart,
  Database,
  Layers,
  ShieldCheck,
  Zap,
  TrendingUp,
  Gauge,
  Search,
  Lock,
  Cpu,
  GitBranch,
  Terminal,
  Server,
  BarChart3,
  Workflow,
  Users,
  CheckCircle2,
  Clock,
  RefreshCw,
  CreditCard,
  Package,
  Truck,
  Bell,
  WifiOff,
  Compass,
  PenTool,
  Eye,
  Sparkles,
  FileCheck2,
  Settings,
  LineChart,
  MessageSquare,
  Rocket,
  Building2,
} from "lucide-react";

import finpulseImg from "../assets/project-finpulse.jpg";
import kartnestImg from "../assets/project-kartnest.jpg";
import medisyncImg from "../assets/project-medisync.jpg";
import aboutStudioImg from "../assets/about-studio.jpg";
import hero3dImg from "../assets/hero-3d.jpg";
import contactHeroImg from "../assets/contact-hero-bg.jpg";
import aboutHeroImg from "../assets/about-hero-bg.jpg";
import serviceWebBg from "../assets/service-web-bg.jpg";

export const servicesData = {
  "web-development": {
    slug: "web-development",
    name: "Web Development",
    badge: "Full-Stack Engineering",
    headlineStart: "Custom Web Development Built for",
    headlineHighlight: "Speed & Scale",
    subheadline:
      "We engineer fast, responsive websites, SaaS portals, and full-stack web applications that turn visitors into customers and grow smoothly with your business.",
    heroImage: serviceWebBg,
    heroAlt: "Modern web development studio desk with ultra-wide wireframe monitor",
    heroMetric: "98+ Lighthouse",
    heroMetricLabel: "Performance Score",
    heroStackTag: "React · Node · MongoDB",
    icon: Globe,
    challenge: {
      title: "Why generic websites hold businesses back",
      summary:
        "Slow templates, cluttered layouts, and rigid CMS themes quietly hurt conversions, search rankings, and team productivity.",
      points: [
        "Pages take too long to load on mobile networks, causing bounce rates to climb.",
        "Off-the-shelf themes break whenever you need custom workflows or integrations.",
        "Security patches, SEO structure, and backend scaling are bolted on as afterthoughts.",
      ],
    },
    solution: {
      title: "Purpose-built web platforms engineered cleanly",
      summary:
        "Sernite builds custom React, Next.js, and Node.js applications tailored to your exact product goals, brand voice, and long-term roadmap.",
      points: [
        "Clean component architecture with crisp mobile-first responsiveness across screens.",
        "Secure REST APIs, role-based admin dashboards, and smooth third-party integrations.",
        "Built-in SEO semantics, automated caching, and deployment pipelines from day one.",
      ],
    },
    impactStats: [
      { label: "Faster Load Times", value: "Sub-2s Core Web Vitals" },
      { label: "Scalable Architecture", value: "Modular MERN Stack" },
      { label: "SEO-Friendly Code", value: "Semantic HTML & Schema" },
    ],
    features: [
      {
        title: "Responsive Frontend UI",
        desc: "Pixel-accurate React and Tailwind interfaces tuned for desktops, tablets, and phones.",
        icon: Layers,
      },
      {
        title: "Custom REST & GraphQL APIs",
        desc: "Well-documented Express and Node.js backends structured for reliability and speed.",
        icon: Server,
      },
      {
        title: "Admin Panel & CMS",
        desc: "Easy-to-use internal dashboards so your team can update blogs, leads, and content effortlessly.",
        icon: Settings,
      },
      {
        title: "Payment & Tool Integrations",
        desc: "Seamless connections with Razorpay, Stripe, CRMs, analytics, and email automation.",
        icon: CreditCard,
      },
      {
        title: "Performance Optimization",
        desc: "Code splitting, lazy loading, image compression, and caching for snappy interactions.",
        icon: Gauge,
      },
      {
        title: "Security & Cloud Deployment",
        desc: "JWT authentication, input validation, HTTPS hardening, and CI/CD hosting setup.",
        icon: ShieldCheck,
      },
    ],
    benefits: [
      {
        title: "Higher Conversion Rate",
        desc: "Clear UX flows and instant page transitions keep visitors engaged through checkout or inquiry.",
        metric: "Conversion",
        icon: TrendingUp,
      },
      {
        title: "Stronger Search Visibility",
        desc: "Clean headings, fast Core Web Vitals, and accessible markup help Google index pages faster.",
        metric: "SEO Growth",
        icon: Search,
      },
      {
        title: "Lower Maintenance Cost",
        desc: "Readable, typed, and modular code makes adding new features straightforward and affordable.",
        metric: "Efficiency",
        icon: Zap,
      },
      {
        title: "Easy Future Scaling",
        desc: "Decoupled frontend and API layers let traffic grow without painful rewrites later.",
        metric: "Scalability",
        icon: Rocket,
      },
    ],
    techStack: [
      { name: "React.js", short: "Re", color: "#0284C7" },
      { name: "Next.js", short: "Nx", color: "#0F172A" },
      { name: "Node.js", short: "Nd", color: "#15803D" },
      { name: "Express.js", short: "Ex", color: "#334155" },
      { name: "MongoDB", short: "Mg", color: "#16A34A" },
      { name: "Tailwind CSS", short: "Tw", color: "#0EA5E9" },
      { name: "TypeScript", short: "Ts", color: "#2563EB" },
      { name: "REST APIs", short: "Ap", color: "#4F46E5" },
    ],
    workflow: [
      {
        step: "01",
        title: "Discovery & Audit",
        desc: "Align on goals, target users, sitemap, and technical requirements.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "UI/UX & Architecture",
        desc: "Design wireframes, visual prototypes, and clean database schemas.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Development & APIs",
        desc: "Build frontend modules, backend routes, and admin controls in sprints.",
        duration: "Weeks 3–5",
      },
      {
        step: "04",
        title: "Testing & QA",
        desc: "Cross-browser checks, speed audits, security review, and bug fixes.",
        duration: "Week 6",
      },
      {
        step: "05",
        title: "Launch & Support",
        desc: "Deploy to production, configure monitoring, and hand over documentation.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Reconciliation Portal",
        industry: "FinTech",
        result: "64% faster daily reconciliation",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Booking Web App",
        industry: "Healthcare",
        result: "Active across 180+ clinics",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "KartNest Storefront Platform",
        industry: "E-commerce",
        result: "42% lift in mobile checkout",
        image: kartnestImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "How long does a custom web development project take?",
        a: "Marketing and corporate websites usually launch in 3–5 weeks. Full-stack web applications with auth, admin panels, and integrations typically take 6–10 weeks depending on scope.",
      },
      {
        q: "Will the website be mobile-friendly and SEO-ready?",
        a: "Yes. Every interface is built mobile-first, tested across modern screen sizes, and structured with clean semantic HTML, metadata, and fast loading speeds.",
      },
      {
        q: "Do we get full source code ownership after launch?",
        a: "Absolutely. Once the project is completed, the full Git repository, design files, and deployment credentials belong completely to you.",
      },
      {
        q: "Can you integrate our existing CRM or payment gateway?",
        a: "Yes, we routinely connect web apps with Razorpay, Stripe, HubSpot, Zoho, WhatsApp APIs, and custom internal APIs.",
      },
    ],
  },

  "software-development": {
    slug: "software-development",
    name: "Software Development",
    badge: "Custom Engineering",
    headlineStart: "Bespoke Software Engineering for",
    headlineHighlight: "Complex Workflows",
    subheadline:
      "We design and ship reliable desktop, web, and enterprise software systems that replace messy spreadsheets, automate repetitive work, and scale with your team.",
    heroImage: aboutStudioImg,
    heroAlt: "Software engineering workspace designed for collaborative development",
    heroMetric: "99.9% Uptime",
    heroMetricLabel: "Production Reliability",
    heroStackTag: "Node · Python · PostgreSQL",
    icon: Code2,
    challenge: {
      title: "Fragmented tools slow down growing teams",
      summary:
        "When operations rely on disconnected apps and manual spreadsheets, data errors creep in and decision-making stalls.",
      points: [
        "Teams waste hours copying records between billing, inventory, and reporting tools.",
        "SaaS subscriptions pile up while still missing the workflows your team actually needs.",
        "Legacy software becomes fragile, undocumented, and risky to upgrade.",
      ],
    },
    solution: {
      title: "Clean, tailored software built around your operations",
      summary:
        "We architect maintainable backend services, modern interfaces, and automated pipelines that fit seamlessly into how your organization runs.",
      points: [
        "Single source of truth uniting roles, approvals, audit logs, and live reporting.",
        "API-first engineering so future mobile apps or partner tools connect effortlessly.",
        "Automated testing, clear documentation, and structured release management.",
      ],
    },
    impactStats: [
      { label: "Process Automation", value: "Up to 50% Time Saved" },
      { label: "Code Maintainability", value: "Clean Modular Design" },
      { label: "Security Standards", value: "Role-Based Access" },
    ],
    features: [
      {
        title: "Custom Business Applications",
        desc: "Tailored internal tools for billing, approvals, scheduling, and operations tracking.",
        icon: Terminal,
      },
      {
        title: "System Architecture Design",
        desc: "Resilient data modeling, microservices planning, and high-availability APIs.",
        icon: Layers,
      },
      {
        title: "Legacy App Modernization",
        desc: "Gradual migration from outdated stacks to modern cloud-ready architectures.",
        icon: RefreshCw,
      },
      {
        title: "Third-Party API Integration",
        desc: "Connect banking, ERP, SMS, email, and analytics vendors through reliable middleware.",
        icon: GitBranch,
      },
      {
        title: "Role-Based Security & Logs",
        desc: "Granular permissions, encrypted tokens, and complete activity audit trails.",
        icon: Lock,
      },
      {
        title: "Automated QA & Monitoring",
        desc: "Unit/integration tests, error alerting, and zero-downtime deployment setups.",
        icon: FileCheck2,
      },
    ],
    benefits: [
      {
        title: "Reduced Operational Cost",
        desc: "Automating manual tasks frees staff to focus on higher-value client work.",
        metric: "Cost Savings",
        icon: TrendingUp,
      },
      {
        title: "Fewer Data Errors",
        desc: "Structured validations eliminate duplicate entries and broken spreadsheet formulas.",
        metric: "Accuracy",
        icon: CheckCircle2,
      },
      {
        title: "Complete IP Ownership",
        desc: "No per-seat vendor lock-in as your headcount and usage scale year over year.",
        metric: "Control",
        icon: ShieldCheck,
      },
      {
        title: "Faster Reporting",
        desc: "Leadership sees real-time dashboards instead of waiting for end-of-month exports.",
        metric: "Visibility",
        icon: BarChart3,
      },
    ],
    techStack: [
      { name: "Node.js", short: "Nd", color: "#15803D" },
      { name: "Python", short: "Py", color: "#2563EB" },
      { name: "React.js", short: "Re", color: "#0284C7" },
      { name: "PostgreSQL", short: "Pg", color: "#1D4ED8" },
      { name: "MongoDB", short: "Mg", color: "#16A34A" },
      { name: "Redis", short: "Rd", color: "#DC2626" },
      { name: "Docker", short: "Dk", color: "#0284C7" },
      { name: "TypeScript", short: "Ts", color: "#2563EB" },
    ],
    workflow: [
      {
        step: "01",
        title: "Process Mapping",
        desc: "Audit current bottlenecks, user roles, and integration requirements.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Technical Blueprint",
        desc: "Finalize system architecture, data schemas, and sprint roadmap.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Iterative Engineering",
        desc: "Deliver working modules every two weeks for live team feedback.",
        duration: "Weeks 3–8",
      },
      {
        step: "04",
        title: "Verification & Security",
        desc: "Load testing, permission checks, and user acceptance testing.",
        duration: "Week 9",
      },
      {
        step: "05",
        title: "Rollout & Training",
        desc: "Smooth data migration, staff onboarding, and ongoing SLA support.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Reconciliation Suite",
        industry: "FinTech",
        result: "12,000+ daily records automated",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Clinic Operations",
        industry: "Healthcare",
        result: "Unified records & video consults",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "KartNest Inventory Engine",
        industry: "Retail",
        result: "Real-time multi-warehouse sync",
        image: kartnestImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Should we build custom software or buy a SaaS tool?",
        a: "If off-the-shelf tools cover 90% of your workflow cheaply, buy them. Custom software pays off when unique processes, per-seat costs, or deep integrations slow your business down.",
      },
      {
        q: "Can you migrate data from our old Excel files or software?",
        a: "Yes. We write safe validation and import scripts to clean, map, and migrate historical records with zero data loss.",
      },
      {
        q: "How do you ensure code quality and long-term support?",
        a: "We follow peer code reviews, modular Git workflows, clear technical documentation, and offer flexible post-launch maintenance retainers.",
      },
      {
        q: "What pricing model works best for custom software?",
        a: "Clear-scope builds work great on fixed-price milestones, while evolving products usually fit a monthly dedicated engineering team.",
      },
    ],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    badge: "Cross-Platform Mobile",
    headlineStart: "Mobile App Development Users",
    headlineHighlight: "Love Opening Daily",
    subheadline:
      "We build intuitive Android and iOS mobile applications from a single streamlined codebase or native platforms — engineered for speed, retention, and smooth offline UX.",
    heroImage: kartnestImg,
    heroAlt: "Mobile e-commerce app mockup shown on a modern smartphone",
    heroMetric: "4.8★ Rated",
    heroMetricLabel: "App Store Experience",
    heroStackTag: "React Native · Flutter · Firebase",
    icon: Smartphone,
    challenge: {
      title: "Clunky apps lose users after the first install",
      summary:
        "Modern users expect snappy navigation, clear screens, and instant updates — even on patchy mobile connections.",
      points: [
        "Slow startup times and awkward layouts lead to immediate uninstalls.",
        "Building separate codebases unnecessarily doubles cost and slows feature releases.",
        "Missing push alerts, offline caching, and crash tracking hurt long-term retention.",
      ],
    },
    solution: {
      title: "Smooth, reliable apps built for real-world usage",
      summary:
        "Sernite ships cohesive mobile products combining native-feel gestures, secure APIs, real-time notifications, and clean App Store deployment.",
      points: [
        "Shared React Native or Flutter foundations reduce time-to-market across iOS & Android.",
        "Offline-friendly state caching keeps essential flows working reliably on the move.",
        "End-to-end support covering Figma UX, backend APIs, store submission, and analytics.",
      ],
    },
    impactStats: [
      { label: "Faster Delivery", value: "One Shared Codebase" },
      { label: "Smooth Performance", value: "60 FPS Native Feel" },
      { label: "Store Ready", value: "Play & App Store Setup" },
    ],
    features: [
      {
        title: "Cross-Platform Engineering",
        desc: "Ship cleanly to both Android and iOS while sharing core business logic and UI.",
        icon: Smartphone,
      },
      {
        title: "Push Alerts & Deep Links",
        desc: "Targeted Firebase notifications that bring users directly to orders, chats, or updates.",
        icon: Bell,
      },
      {
        title: "Offline Data Caching",
        desc: "Local sync keeps critical screens usable even when network connectivity drops.",
        icon: WifiOff,
      },
      {
        title: "Secure Auth & Payments",
        desc: "Biometric sign-in, OTP verification, UPI, cards, and wallet checkout flows.",
        icon: Lock,
      },
      {
        title: "Maps & Live Tracking",
        desc: "Real-time location updates, route guidance, and status timelines for field or delivery apps.",
        icon: Compass,
      },
      {
        title: "Crash & Usage Analytics",
        desc: "Track retention funnels, crash-free sessions, and feature adoption after launch.",
        icon: BarChart3,
      },
    ],
    benefits: [
      {
        title: "Lower Build Cost",
        desc: "Reusing one clean codebase saves up to 35–40% compared to two isolated teams.",
        metric: "Budget Friendly",
        icon: TrendingUp,
      },
      {
        title: "Faster Feature Parity",
        desc: "Release updates simultaneously to both Android and iOS customers without delays.",
        metric: "Speed",
        icon: Zap,
      },
      {
        title: "Higher User Retention",
        desc: "Polished transitions and timely notifications keep your brand top-of-mind daily.",
        metric: "Retention",
        icon: Users,
      },
      {
        title: "Unified Backend Sync",
        desc: "Your mobile apps stay synced in real time with your website and admin dashboard.",
        metric: "Connected",
        icon: RefreshCw,
      },
    ],
    techStack: [
      { name: "React Native", short: "Rn", color: "#0284C7" },
      { name: "Flutter", short: "Fl", color: "#0EA5E9" },
      { name: "Firebase", short: "Fb", color: "#D97706" },
      { name: "Node.js", short: "Nd", color: "#15803D" },
      { name: "MongoDB", short: "Mg", color: "#16A34A" },
      { name: "TypeScript", short: "Ts", color: "#2563EB" },
      { name: "GraphQL", short: "Gq", color: "#C026D3" },
      { name: "Stripe / UPI", short: "Py", color: "#4F46E5" },
    ],
    workflow: [
      {
        step: "01",
        title: "Product Strategy",
        desc: "Define core user journeys, MVP scope, and platform priorities.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Mobile UI Prototyping",
        desc: "Create clickable Figma screens tailored for thumb-friendly navigation.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "App & API Development",
        desc: "Build screens, device integrations, and connected backend services.",
        duration: "Weeks 3–7",
      },
      {
        step: "04",
        title: "Device Testing & QA",
        desc: "Validate battery usage, layouts, and speed on physical Android & iOS phones.",
        duration: "Week 8",
      },
      {
        step: "05",
        title: "Store Launch & Care",
        desc: "Publish to Google Play & App Store with ongoing updates and monitoring.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "KartNest Mobile Storefront",
        industry: "E-commerce",
        result: "42% lift in mobile checkout",
        image: kartnestImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Patient App",
        industry: "Healthcare",
        result: "180+ clinics connected daily",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "FinPulse Companion Portal",
        industry: "FinTech",
        result: "Instant alerts & approvals",
        image: finpulseImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Should we choose React Native, Flutter, or Native?",
        a: "For most startups and business apps, React Native or Flutter offers the best balance of speed, quality, and budget. Heavy AR, gaming, or hardware-level apps benefit from native Kotlin/Swift.",
      },
      {
        q: "Do you handle Google Play and Apple App Store submissions?",
        a: "Yes. We assist with store listings, privacy declarations, build signing, and review follow-ups until your app goes live.",
      },
      {
        q: "Can the app connect with our existing website database?",
        a: "Yes, we build or extend REST/GraphQL APIs so your mobile app shares live inventory, orders, and user accounts with your web platform.",
      },
      {
        q: "What happens when new iOS or Android versions roll out?",
        a: "With our optional maintenance plan, we keep SDK dependencies updated and test major OS releases proactively.",
      },
    ],
  },

  "android-app-development": {
    slug: "android-app-development",
    name: "Android App Development",
    badge: "Native Android",
    headlineStart: "Native Android Apps Built for",
    headlineHighlight: "Every Screen & Speed",
    subheadline:
      "We craft modern Kotlin and Jetpack Compose Android applications tuned for battery efficiency, diverse screen sizes, hardware APIs, and smooth Google Play delivery.",
    heroImage: medisyncImg,
    heroAlt: "Clean Android application interface on a sleek mobile device",
    heroMetric: "99.4% Crash-Free",
    heroMetricLabel: "Stability Benchmark",
    heroStackTag: "Kotlin · Compose · Firebase",
    icon: Smartphone,
    challenge: {
      title: "Fragmented Android devices break fragile apps",
      summary:
        "From budget smartphones to large tablets, Android apps must perform predictably without draining battery or memory.",
      points: [
        "Layouts clip or misalign across hundreds of aspect ratios and DPI scales.",
        "Unoptimized background services slow down devices and trigger uninstalls.",
        "Strict Google Play policy and API-level updates catch teams off guard.",
      ],
    },
    solution: {
      title: "Clean Kotlin architecture built to last",
      summary:
        "We build structured MVVM/Clean Architecture Android apps using Jetpack Compose, Material Design 3, and thorough multi-device testing.",
      points: [
        "Fluid Material 3 interfaces that automatically adapt to phones, foldables, and tablets.",
        "Smart caching with Room DB and WorkManager for reliable background syncing.",
        "Proactive Play Console readiness covering security, permissions, and vitals.",
      ],
    },
    impactStats: [
      { label: "Broad Reach", value: "Phones, Tablets & POS" },
      { label: "Modern Stack", value: "Kotlin & Compose" },
      { label: "Battery Friendly", value: "Lean Background Sync" },
    ],
    features: [
      {
        title: "Kotlin & Jetpack Compose",
        desc: "Modern declarative UI code that renders smoothly and stays easy to extend.",
        icon: Code2,
      },
      {
        title: "Material Design 3 UI",
        desc: "Familiar, crisp Android navigation patterns, dark-mode readiness, and clean motion.",
        icon: Palette,
      },
      {
        title: "Offline-First Room Storage",
        desc: "Keep catalogs, drafts, and logs accessible even without mobile internet.",
        icon: Database,
      },
      {
        title: "FCM Notifications & OTP",
        desc: "Instant alerts, SMS retriever autofill, and biometric fingerprint login.",
        icon: Bell,
      },
      {
        title: "Hardware & Payment SDKs",
        desc: "Integrate camera/QR scanners, Bluetooth printers, GPS tracking, and UPI checkout.",
        icon: Cpu,
      },
      {
        title: "Play Store Optimization",
        desc: "Lean APK/AAB sizing, Crashlytics monitoring, and staged rollouts.",
        icon: Rocket,
      },
    ],
    benefits: [
      {
        title: "Massive Market Reach",
        desc: "Deliver dependable experiences across India's and the world's largest mobile ecosystem.",
        metric: "Reach",
        icon: Globe,
      },
      {
        title: "Hardware-Level Power",
        desc: "Leverage native camera, NFC, Bluetooth, and background location seamlessly.",
        metric: "Capability",
        icon: Cpu,
      },
      {
        title: "Fewer Crashes & ANRs",
        desc: "Structured coroutines and memory profiling keep Android Vitals firmly green.",
        metric: "Stability",
        icon: ShieldCheck,
      },
      {
        title: "Future-Proof Codebase",
        desc: "Official Google Jetpack standards make future upgrades painless.",
        metric: "Longevity",
        icon: Layers,
      },
    ],
    techStack: [
      { name: "Kotlin", short: "Kt", color: "#7C3AED" },
      { name: "Jetpack Compose", short: "Jc", color: "#16A34A" },
      { name: "Android Studio", short: "As", color: "#059669" },
      { name: "Room DB", short: "Rm", color: "#2563EB" },
      { name: "Firebase", short: "Fb", color: "#D97706" },
      { name: "Retrofit", short: "Rf", color: "#0284C7" },
      { name: "Hilt DI", short: "Hl", color: "#4F46E5" },
      { name: "Play Console", short: "Gp", color: "#0D9488" },
    ],
    workflow: [
      {
        step: "01",
        title: "Requirements & Devices",
        desc: "Confirm target Android versions, hardware APIs, and core flows.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Material 3 Design",
        desc: "Craft clean responsive layouts for phones and larger tablets.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Kotlin Engineering",
        desc: "Build screens, Room persistence, API clients, and push alerts.",
        duration: "Weeks 3–7",
      },
      {
        step: "04",
        title: "Multi-Device QA",
        desc: "Test performance across varied screen sizes, OS levels, and networks.",
        duration: "Week 8",
      },
      {
        step: "05",
        title: "Play Store Release",
        desc: "Ship signed AAB bundles, monitor vitals, and iterate cleanly.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "KartNest Android Shopping App",
        industry: "E-commerce",
        result: "Fast UPI checkout & alerts",
        image: kartnestImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Clinic Tablet App",
        industry: "Healthcare",
        result: "Used across 180+ clinics",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "FinPulse Field Approval Tool",
        industry: "FinTech",
        result: "Secure biometric sign-ins",
        image: finpulseImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Do you build Android apps in Kotlin or Java?",
        a: "We use Kotlin and Jetpack Compose for all new projects because it is Google's recommended standard — safer, faster to develop, and easier to maintain. We also upgrade existing Java apps.",
      },
      {
        q: "Can you support offline work for field teams or retail stores?",
        a: "Yes. Using Room DB and WorkManager, data saves locally and syncs automatically once connectivity returns.",
      },
      {
        q: "Do you help fix an existing slow or crashing Android app?",
        a: "Yes, we run a quick technical audit to pinpoint memory leaks, slow queries, and policy warnings, then modernize incrementally.",
      },
      {
        q: "Will you publish the app on our Google Play account?",
        a: "Yes. We handle bundle signing, store assets guidance, and closed/production testing rollout directly under your developer account.",
      },
    ],
  },

  "ios-app-development": {
    slug: "ios-app-development",
    name: "iOS App Development",
    badge: "Native Apple Ecosystem",
    headlineStart: "Polished iOS Apps Crafted for",
    headlineHighlight: "Performance & Trust",
    subheadline:
      "We build crisp Swift and SwiftUI applications tailored to Apple's Human Interface Guidelines — delivering fluid interactions, airtight privacy, and smooth App Store approval.",
    heroImage: hero3dImg,
    heroAlt: "Sleek modern digital workspace representing native iOS app design",
    heroMetric: "App Store Ready",
    heroMetricLabel: "HIG Compliant Design",
    heroStackTag: "Swift · SwiftUI · CloudKit",
    icon: Smartphone,
    challenge: {
      title: "iOS users hold every interaction to a high bar",
      summary:
        "Apple customers immediately notice awkward navigation, slow animations, and sloppy privacy handling.",
      points: [
        "Generic ported UIs feel out of place compared to polished native iOS apps.",
        "App Store review rejections stall launches over privacy manifests or guidelines.",
        "In-app purchases, Face ID, and push certificates require precise native setup.",
      ],
    },
    solution: {
      title: "SwiftUI precision paired with dependable backends",
      summary:
        "We craft responsive native iPhone and iPad apps that feel effortlessly fast, pass App Store review cleanly, and respect user privacy.",
      points: [
        "Fluid native gestures, crisp SF typography, and thoughtful haptic feedback.",
        "Secure integration with Face ID, Apple Pay, Sign in with Apple, and APNs.",
        "TestFlight beta distribution so your stakeholders test every milestone live.",
      ],
    },
    impactStats: [
      { label: "Apple Standards", value: "SwiftUI & HIG Native" },
      { label: "Privacy First", value: "Keychain & Face ID" },
      { label: "Smooth Reviews", value: "TestFlight & Launch" },
    ],
    features: [
      {
        title: "Swift & SwiftUI Interfaces",
        desc: "Clean, responsive layouts crafted specifically for iPhone and iPad form factors.",
        icon: Sparkles,
      },
      {
        title: "Face ID & Keychain Security",
        desc: "Protect user accounts, tokens, and sensitive data with hardware-backed security.",
        icon: Lock,
      },
      {
        title: "Apple Pay & Subscriptions",
        desc: "Smooth StoreKit 2 checkout, recurring subscriptions, and receipt validation.",
        icon: CreditCard,
      },
      {
        title: "Push Alerts & Widgets",
        desc: "Timely APNs notifications, live activities, and glanceable home-screen widgets.",
        icon: Bell,
      },
      {
        title: "CoreData & Sync",
        desc: "Reliable offline caching and seamless state sync with your cloud APIs.",
        icon: Database,
      },
      {
        title: "TestFlight & App Store Ops",
        desc: "Structured beta testing builds, privacy nutrition labels, and submission care.",
        icon: Rocket,
      },
    ],
    benefits: [
      {
        title: "Premium Brand Perception",
        desc: "Native polish signals quality and builds instant confidence with customers.",
        metric: "Trust",
        icon: Sparkles,
      },
      {
        title: "Stronger Monetization",
        desc: "Frictionless Apple Pay and subscription flows lift paid conversion rates.",
        metric: "Revenue",
        icon: TrendingUp,
      },
      {
        title: "Higher Security Posture",
        desc: "On-device encryption and Apple privacy compliance reduce regulatory risk.",
        metric: "Security",
        icon: ShieldCheck,
      },
      {
        title: "Fast Iteration Cycles",
        desc: "SwiftUI previews and TestFlight feedback speed up every release.",
        metric: "Velocity",
        icon: Zap,
      },
    ],
    techStack: [
      { name: "Swift", short: "Sw", color: "#EA580C" },
      { name: "SwiftUI", short: "Ui", color: "#2563EB" },
      { name: "Xcode", short: "Xc", color: "#0284C7" },
      { name: "StoreKit 2", short: "Sk", color: "#4F46E5" },
      { name: "CoreData", short: "Cd", color: "#334155" },
      { name: "APNs", short: "Pn", color: "#DC2626" },
      { name: "TestFlight", short: "Tf", color: "#0EA5E9" },
      { name: "Firebase", short: "Fb", color: "#D97706" },
    ],
    workflow: [
      {
        step: "01",
        title: "Scope & Apple Guidelines",
        desc: "Review features against App Store policies, monetization, and user flows.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "HIG Visual Design",
        desc: "Design crisp native iPhone/iPad screens with clear navigation.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "SwiftUI Development",
        desc: "Build app logic, API integrations, Face ID, and push messaging.",
        duration: "Weeks 3–7",
      },
      {
        step: "04",
        title: "TestFlight Beta & QA",
        desc: "Run stakeholder testing across current iPhones and iOS versions.",
        duration: "Week 8",
      },
      {
        step: "05",
        title: "App Store Submission",
        desc: "Handle review notes, privacy labels, launch, and post-launch care.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Executive Companion",
        industry: "FinTech",
        result: "Face ID approvals on the go",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "MediSync iPad Clinic Suite",
        industry: "Healthcare",
        result: "Streamlined consultations",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "KartNest iOS Storefront",
        industry: "E-commerce",
        result: "Frictionless repeat orders",
        image: kartnestImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Do you support both iPhone and iPad layouts?",
        a: "Yes. Using adaptive SwiftUI grids and size classes, we ensure your app scales naturally across iPhone and iPad displays.",
      },
      {
        q: "Can you integrate Apple Pay and In-App Subscriptions?",
        a: "Yes, we implement StoreKit 2 subscriptions, restore-purchase flows, and server-side receipt verification cleanly.",
      },
      {
        q: "What if Apple asks questions during App Store review?",
        a: "We prepare thorough review notes, demo credentials, and privacy manifests up front — and handle any review replies quickly.",
      },
      {
        q: "How do we test builds during development?",
        a: "You receive fresh TestFlight links every sprint so your team can install and try the real app right on your own iPhones.",
      },
    ],
  },

  "cloud-computing": {
    slug: "cloud-computing",
    name: "Cloud Computing",
    badge: "Cloud & DevOps",
    headlineStart: "Cloud Infrastructure Designed for",
    headlineHighlight: "Uptime & Scale",
    subheadline:
      "We architect, migrate, and automate cloud environments on AWS, Azure, and GCP — giving your apps resilient uptime, automated deployments, and predictable monthly bills.",
    heroImage: aboutHeroImg,
    heroAlt: "Architectural glass atrium representing scalable cloud infrastructure",
    heroMetric: "99.95% SLA",
    heroMetricLabel: "Target Availability",
    heroStackTag: "AWS · Docker · CI/CD",
    icon: Cloud,
    challenge: {
      title: "Unplanned downtime and runaway bills erode margins",
      summary:
        "Manual server setups and unmonitored cloud resources create stressful outages during traffic spikes and surprise invoices every month.",
      points: [
        "Manual SSH deployments risk breaking production with no easy rollback.",
        "Over-provisioned instances quietly waste 30–40% of monthly cloud budgets.",
        "Missing backups, SSL alerts, and access controls expose critical business data.",
      ],
    },
    solution: {
      title: "Automated, cost-aware cloud foundations",
      summary:
        "Sernite sets up containerized hosting, CI/CD pipelines, auto-scaling rules, and clear observability dashboards so releases stay calm and repeatable.",
      points: [
        "Infrastructure as Code & Docker containers for consistent staging and production.",
        "Automated backups, health checks, and instant rollback workflows.",
        "Right-sized compute, CDN caching, and budget alerts to keep cloud spend lean.",
      ],
    },
    impactStats: [
      { label: "Cost Efficiency", value: "Right-Sized Cloud Spend" },
      { label: "Release Speed", value: "Automated CI/CD" },
      { label: "Reliability", value: "Backups & Monitoring" },
    ],
    features: [
      {
        title: "Cloud Architecture & Setup",
        desc: "VPC networking, load balancers, managed databases, and auto-scaling groups.",
        icon: Cloud,
      },
      {
        title: "Docker & Containerization",
        desc: "Package apps cleanly so they run identically in dev, staging, and production.",
        icon: Package,
      },
      {
        title: "CI/CD Release Pipelines",
        desc: "Automated GitHub Actions builds, tests, and zero-downtime deployments.",
        icon: GitBranch,
      },
      {
        title: "Cloud Migration",
        desc: "Move legacy VPS or on-prem systems smoothly to AWS, GCP, or DigitalOcean.",
        icon: RefreshCw,
      },
      {
        title: "Security & IAM Hardening",
        desc: "Least-privilege access, secrets vaults, firewalls, and automated SSL rotation.",
        icon: Lock,
      },
      {
        title: "Monitoring & Cost Control",
        desc: "Centralized logs, uptime alerts, and spend dashboards before surprises hit.",
        icon: LineChart,
      },
    ],
    benefits: [
      {
        title: "Zero-Stress Deployments",
        desc: "Push verified updates smoothly in minutes with clean one-click rollbacks.",
        metric: "DevOps",
        icon: Zap,
      },
      {
        title: "Predictable Cloud Bills",
        desc: "Spot idle servers, tune caching, and right-size storage to stop wasted spend.",
        metric: "Cost Control",
        icon: TrendingUp,
      },
      {
        title: "Traffic Spike Readiness",
        desc: "Auto-scaling absorbs campaign surges without crashing your storefront or API.",
        metric: "Resilience",
        icon: Gauge,
      },
      {
        title: "Disaster Recovery",
        desc: "Automated off-site snapshots ensure rapid recovery if anything unexpected occurs.",
        metric: "Safety",
        icon: ShieldCheck,
      },
    ],
    techStack: [
      { name: "AWS", short: "Aw", color: "#D97706" },
      { name: "Docker", short: "Dk", color: "#0284C7" },
      { name: "Kubernetes", short: "K8", color: "#2563EB" },
      { name: "GitHub Actions", short: "Ga", color: "#0F172A" },
      { name: "Nginx", short: "Nx", color: "#15803D" },
      { name: "Linux", short: "Lx", color: "#334155" },
      { name: "Terraform", short: "Tf", color: "#7C3AED" },
      { name: "Cloudflare", short: "Cf", color: "#EA580C" },
    ],
    workflow: [
      {
        step: "01",
        title: "Infra & Cost Audit",
        desc: "Review hosting setup, bottlenecks, security gaps, and monthly spend.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Architecture Plan",
        desc: "Design networking, containers, backups, and access boundaries.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Provision & Containerize",
        desc: "Build cloud environments, Dockerfiles, and CI/CD pipelines.",
        duration: "Weeks 3–4",
      },
      {
        step: "04",
        title: "Load & Failover Tests",
        desc: "Verify alerts, backup restoration, and scaling thresholds cleanly.",
        duration: "Week 5",
      },
      {
        step: "05",
        title: "Handover & Monitoring",
        desc: "Share runbooks, train your team, and offer optional DevOps support.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Cloud Migration",
        industry: "FinTech",
        result: "99.95% uptime across peaks",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "KartNest Auto-Scaling Setup",
        industry: "E-commerce",
        result: "Handled 4x festive traffic",
        image: kartnestImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Secure Hosting",
        industry: "Healthcare",
        result: "Automated encrypted backups",
        image: medisyncImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Which cloud providers do you work with?",
        a: "Primarily AWS, Google Cloud, Azure, DigitalOcean, and Vercel/Render for agile web deployments — we recommend what fits your budget and team.",
      },
      {
        q: "Can you reduce our existing AWS or cloud bill?",
        a: "Yes. Most audits uncover over-sized instances, unused snapshots, or missing CDN caching that trim monthly spend meaningfully.",
      },
      {
        q: "Will migrating to the cloud cause downtime?",
        a: "We prepare the new environment in parallel, sync data, test thoroughly, and switch DNS smoothly to keep downtime near zero.",
      },
      {
        q: "Do we keep admin ownership of our cloud account?",
        a: "Always. Everything is provisioned inside your own company cloud account with documented IAM permissions.",
      },
    ],
  },

  "ai-machine-learning": {
    slug: "ai-machine-learning",
    name: "AI & Machine Learning",
    badge: "Applied AI Solutions",
    headlineStart: "Practical AI & ML Built for",
    headlineHighlight: "Real Business Impact",
    subheadline:
      "We turn your business data into working intelligence — from smart document assistants and workflow chatbots to predictive analytics and custom automation pipelines.",
    heroImage: hero3dImg,
    heroAlt: "Modern geometric 3D workspace representing applied AI engineering",
    heroMetric: "3x Faster Ops",
    heroMetricLabel: "Workflow Automation",
    heroStackTag: "Python · OpenAI · LangChain",
    icon: Brain,
    challenge: {
      title: "AI demos are easy — reliable production AI is hard",
      summary:
        "Teams want AI that actually saves hours without hallucinating answers, leaking private documents, or breaking in production.",
      points: [
        "Generic chatbots give vague answers because they lack your company knowledge base.",
        "Staff waste days manually summarizing PDFs, invoices, and support tickets.",
        "Unclear evaluation makes it impossible to trust model outputs with real customers.",
      ],
    },
    solution: {
      title: "Grounded, evaluated AI woven into your existing tools",
      summary:
        "Sernite builds focused RAG assistants, document extractors, and forecasting models backed by guardrails, citations, and crisp human-in-the-loop UIs.",
      points: [
        "Private knowledge-base search (RAG) that cites exact internal sources.",
        "FastAPI microservices that plug smoothly into your MERN apps, Slack, or CRMs.",
        "Strict prompt evaluation, latency tuning, and cost tracking on every API call.",
      ],
    },
    impactStats: [
      { label: "Grounded Answers", value: "RAG With Citations" },
      { label: "Data Privacy", value: "Scoped Access Control" },
      { label: "API Ready", value: "FastAPI Microservices" },
    ],
    features: [
      {
        title: "Custom AI Assistants & RAG",
        desc: "Chat over your internal SOPs, PDFs, and help docs with accurate source citations.",
        icon: MessageSquare,
      },
      {
        title: "Document & Data Extraction",
        desc: "Automatically pull structured fields from invoices, resumes, and forms.",
        icon: FileCheck2,
      },
      {
        title: "Predictive Analytics",
        desc: "Forecast demand, churn risk, and sales trends from historical business records.",
        icon: LineChart,
      },
      {
        title: "Workflow Automation Agents",
        desc: "Triage support tickets, draft responses, and route leads automatically.",
        icon: Workflow,
      },
      {
        title: "FastAPI Model Services",
        desc: "Low-latency, scalable Python APIs that connect cleanly to any web or mobile app.",
        icon: Cpu,
      },
      {
        title: "Guardrails & Evaluation",
        desc: "Test accuracy, monitor token costs, and add fallback safety checks before launch.",
        icon: ShieldCheck,
      },
    ],
    benefits: [
      {
        title: "Hours Saved Weekly",
        desc: "Automate repetitive reading, sorting, and first-draft writing across departments.",
        metric: "Productivity",
        icon: Clock,
      },
      {
        title: "Instant Support Answers",
        desc: "Resolve routine customer and staff questions in seconds around the clock.",
        metric: "Support",
        icon: Zap,
      },
      {
        title: "Smarter Decisions",
        desc: "Surface hidden patterns inside spreadsheets and transaction logs effortlessly.",
        metric: "Insights",
        icon: BarChart3,
      },
      {
        title: "Controlled AI Spend",
        desc: "Smart caching and model routing keep usage costs predictable as volume grows.",
        metric: "Cost Control",
        icon: TrendingUp,
      },
    ],
    techStack: [
      { name: "Python", short: "Py", color: "#2563EB" },
      { name: "OpenAI API", short: "Ai", color: "#0F172A" },
      { name: "LangChain", short: "Lc", color: "#059669" },
      { name: "FastAPI", short: "Fa", color: "#0D9488" },
      { name: "TensorFlow", short: "Tf", color: "#EA580C" },
      { name: "PyTorch", short: "Pt", color: "#DC2626" },
      { name: "pgvector", short: "Pv", color: "#1D4ED8" },
      { name: "Docker", short: "Dk", color: "#0284C7" },
    ],
    workflow: [
      {
        step: "01",
        title: "Use-Case & Data Audit",
        desc: "Pick the highest-ROI automation target and inspect available data.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Working Prototype",
        desc: "Validate prompts, retrieval quality, or model baselines on real samples.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Pipeline & API Build",
        desc: "Engineer vector indexing, FastAPI endpoints, and user-facing UI.",
        duration: "Weeks 3–5",
      },
      {
        step: "04",
        title: "Evaluation & Safety",
        desc: "Measure accuracy, latency, edge cases, and data access boundaries.",
        duration: "Week 6",
      },
      {
        step: "05",
        title: "Deploy & Tune",
        desc: "Monitor real usage, gather feedback, and continuously refine outputs.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Anomaly Tagging",
        industry: "FinTech",
        result: "Flagged mismatch records instantly",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Intake Summaries",
        industry: "Healthcare",
        result: "Faster pre-consult prep",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "KartNest Search Assistant",
        industry: "E-commerce",
        result: "Higher product discovery",
        image: kartnestImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Will our private company data be used to train public models?",
        a: "No. We configure zero-training enterprise API endpoints and keep your embeddings and documents stored inside your own secure database.",
      },
      {
        q: "Do we need massive datasets to get started with AI?",
        a: "Not for LLM and RAG solutions — clean PDFs, FAQs, or structured operational docs are often enough to deliver real value quickly.",
      },
      {
        q: "How do you prevent wrong or hallucinated answers?",
        a: "We ground responses with retrieved source chunks, add strict system prompts, show citations, and build test suites to track accuracy.",
      },
      {
        q: "Can AI features integrate into our existing React/Node app?",
        a: "Yes. We expose AI workflows as clean REST endpoints that plug directly into your current frontend or dashboard.",
      },
    ],
  },

  "ui-ux-design": {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    badge: "Product Design",
    headlineStart: "UI/UX Design That Feels",
    headlineHighlight: "Effortless & Clear",
    subheadline:
      "We turn complex product ideas into intuitive user journeys, interactive Figma prototypes, and cohesive design systems that developers love building and customers enjoy using.",
    heroImage: contactHeroImg,
    heroAlt: "Minimalist studio lounge symbolizing thoughtful product design",
    heroMetric: "2x Clearer Flows",
    heroMetricLabel: "Usability Focus",
    heroStackTag: "Figma · Design Systems · Prototypes",
    icon: Palette,
    challenge: {
      title: "Confusing interfaces quietly bleed users",
      summary:
        "Even powerful software fails when first-time users feel overwhelmed, buried in clutter, or unsure what to click next.",
      points: [
        "Too many steps during onboarding or checkout trigger high drop-off rates.",
        "Inconsistent buttons, colors, and spacing make the product feel unfinished.",
        "Skipping wireframes forces expensive redesigns halfway through coding.",
      ],
    },
    solution: {
      title: "Research-led interfaces crafted for real humans",
      summary:
        "Sernite blends crisp visual restraint with clear hierarchy so every screen guides users calmly toward action.",
      points: [
        "Clickable Figma prototypes let you validate flows before writing a line of code.",
        "Reusable component libraries keep future pages fast and visually consistent.",
        "Developer-ready spacing, contrast, and responsive breakpoints baked right in.",
      ],
    },
    impactStats: [
      { label: "Clear Hierarchy", value: "User-Tested Flows" },
      { label: "Design Systems", value: "Reusable Figma Kits" },
      { label: "Dev Handoff", value: "Token-Ready Specs" },
    ],
    features: [
      {
        title: "UX Research & User Flows",
        desc: "Map journeys, remove friction points, and structure intuitive navigation.",
        icon: Compass,
      },
      {
        title: "Wireframes & Prototypes",
        desc: "Validate layout structure early with interactive, clickable Figma previews.",
        icon: PenTool,
      },
      {
        title: "High-Craft Visual UI",
        desc: "Refined typography, balanced whitespace, and calm color palettes built for trust.",
        icon: Palette,
      },
      {
        title: "Design Systems & Tokens",
        desc: "Standardized buttons, forms, modals, and color scales for effortless growth.",
        icon: Layers,
      },
      {
        title: "Dashboard & SaaS UX",
        desc: "Turn dense tables and charts into scannable, calm decision-making screens.",
        icon: BarChart3,
      },
      {
        title: "Accessibility & Responsive QA",
        desc: "Readable contrast ratios, keyboard focus states, and mobile-first layouts.",
        icon: Eye,
      },
    ],
    benefits: [
      {
        title: "Higher Conversions",
        desc: "Clean layouts and focused CTAs guide more visitors to inquire or purchase.",
        metric: "Growth",
        icon: TrendingUp,
      },
      {
        title: "Fewer Support Tickets",
        desc: "Self-explanatory flows reduce user confusion and onboarding hand-holding.",
        metric: "Clarity",
        icon: Users,
      },
      {
        title: "Faster Engineering",
        desc: "Consistent Figma components cut frontend guesswork and review cycles.",
        metric: "Speed",
        icon: Zap,
      },
      {
        title: "Cohesive Brand Trust",
        desc: "A sharp visual identity makes startups look established from day one.",
        metric: "Credibility",
        icon: Sparkles,
      },
    ],
    techStack: [
      { name: "Figma", short: "Fg", color: "#7C3AED" },
      { name: "Design Tokens", short: "Dt", color: "#2563EB" },
      { name: "Prototyping", short: "Pr", color: "#0EA5E9" },
      { name: "Wireframing", short: "Wf", color: "#334155" },
      { name: "Miro", short: "Mr", color: "#D97706" },
      { name: "Tailwind Specs", short: "Tw", color: "#0284C7" },
      { name: "WCAG AA", short: "A1", color: "#15803D" },
      { name: "Lottie Motion", short: "Lt", color: "#0D9488" },
    ],
    workflow: [
      {
        step: "01",
        title: "Discovery & Goals",
        desc: "Understand users, brand tone, competitors, and key conversion targets.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Information Architecture",
        desc: "Map clean sitemaps, user journeys, and low-fidelity wireframes.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Visual UI Exploration",
        desc: "Define typography, spacing, colors, and polished desktop/mobile screens.",
        duration: "Weeks 3–4",
      },
      {
        step: "04",
        title: "Interactive Prototyping",
        desc: "Link flows for real testing, stakeholder review, and refinement.",
        duration: "Week 5",
      },
      {
        step: "05",
        title: "System & Dev Handoff",
        desc: "Deliver tidy Figma libraries, responsive specs, and design QA checks.",
        duration: "Week 6",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Analytics Redesign",
        industry: "FinTech",
        result: "Cleaner daily workflow UX",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "KartNest Checkout UX",
        industry: "E-commerce",
        result: "42% lift in mobile checkout",
        image: kartnestImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Scheduling UI",
        industry: "Healthcare",
        result: "Effortless tablet booking",
        image: medisyncImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Can we hire Sernite only for UI/UX design without coding?",
        a: "Yes. We deliver complete Figma source files, interactive prototypes, and clean developer handoff guides that any engineering team can implement.",
      },
      {
        q: "Do you redesign existing websites or dashboards?",
        a: "Yes. We run a quick UX audit to keep what works, eliminate clutter, and refresh visual polish systematically.",
      },
      {
        q: "Will we receive desktop and mobile designs?",
        a: "Yes, every core screen is designed responsively for desktop, tablet, and mobile viewports.",
      },
      {
        q: "How many revision rounds are included?",
        a: "We collaborate openly at wireframe and visual stages so feedback is folded in early rather than delayed until final handoff.",
      },
    ],
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    badge: "Digital Commerce",
    headlineStart: "E-commerce Storefronts Built to",
    headlineHighlight: "Convert & Scale",
    subheadline:
      "We build blazing-fast online stores, D2C brands, and multi-vendor marketplaces complete with inventory sync, smooth UPI/card checkout, and effortless order management.",
    heroImage: kartnestImg,
    heroAlt: "Mobile e-commerce storefront mockup next to a sleek laptop",
    heroMetric: "+42% Checkout",
    heroMetricLabel: "Mobile Conversion Lift",
    heroStackTag: "Next.js · Node · Razorpay/Stripe",
    icon: ShoppingCart,
    challenge: {
      title: "Slow stores and clumsy checkouts leak revenue",
      summary:
        "Online shoppers abandon carts quickly when product pages lag, filters fail, or payment flows feel clunky on phones.",
      points: [
        "Plugin-heavy templates slow down browsing and break during sale peaks.",
        "Out-of-sync stock counts lead to frustrating cancelled orders and refunds.",
        "Manual invoice generation and shipping updates eat up hours every week.",
      ],
    },
    solution: {
      title: "Fast, conversion-focused commerce platforms",
      summary:
        "Sernite builds custom headless storefronts, Shopify extensions, and MERN marketplaces tuned for mobile speed, clear trust cues, and simple daily ops.",
      points: [
        "Instant category filtering, rich galleries, and distraction-free 2-step checkout.",
        "Automated order confirmation, invoices, coupons, and courier tracking hooks.",
        "Central admin dashboard uniting products, stock alerts, refunds, and revenue reports.",
      ],
    },
    impactStats: [
      { label: "Mobile Checkout", value: "Fast 2-Step Flow" },
      { label: "Payment Ready", value: "UPI, Cards & Wallets" },
      { label: "Inventory Sync", value: "Real-Time Stock Alerts" },
    ],
    features: [
      {
        title: "Custom Storefront & Catalog",
        desc: "Crisp product pages, variants, smart search, and mobile-friendly filters.",
        icon: ShoppingCart,
      },
      {
        title: "Razorpay & Stripe Checkout",
        desc: "Secure UPI, cards, net banking, COD rules, and automated payment reconciliation.",
        icon: CreditCard,
      },
      {
        title: "Inventory & Warehouse Sync",
        desc: "Live SKU counts, low-stock warnings, and multi-vendor catalog support.",
        icon: Package,
      },
      {
        title: "Shipping & Order Tracking",
        desc: "Integrate Shiprocket/couriers with live status timelines and email/SMS alerts.",
        icon: Truck,
      },
      {
        title: "Coupons, Tax & GST Invoices",
        desc: "Flexible promo codes, automated GST calculation, and downloadable invoices.",
        icon: FileCheck2,
      },
      {
        title: "Sales & Retention Analytics",
        desc: "Track best sellers, cart drop-offs, repeat buyers, and revenue trends clearly.",
        icon: BarChart3,
      },
    ],
    benefits: [
      {
        title: "Higher Cart Completion",
        desc: "Removing friction on mobile checkout directly boosts daily store revenue.",
        metric: "Conversion",
        icon: TrendingUp,
      },
      {
        title: "Zero Overselling Headaches",
        desc: "Accurate live inventory prevents double-booking popular items during promos.",
        metric: "Accuracy",
        icon: Package,
      },
      {
        title: "Faster Page Browsing",
        desc: "Snappy catalog navigation improves both ad ROI and organic search rankings.",
        metric: "Speed",
        icon: Gauge,
      },
      {
        title: "Built for Peak Sales",
        desc: "Resilient APIs and caching stay responsive through festive traffic spikes.",
        metric: "Reliability",
        icon: ShieldCheck,
      },
    ],
    techStack: [
      { name: "Next.js", short: "Nx", color: "#0F172A" },
      { name: "React.js", short: "Re", color: "#0284C7" },
      { name: "Node.js", short: "Nd", color: "#15803D" },
      { name: "MongoDB", short: "Mg", color: "#16A34A" },
      { name: "Razorpay", short: "Rp", color: "#2563EB" },
      { name: "Stripe", short: "St", color: "#4F46E5" },
      { name: "Shopify", short: "Sh", color: "#15803D" },
      { name: "Redis", short: "Rd", color: "#DC2626" },
    ],
    workflow: [
      {
        step: "01",
        title: "Store & Catalog Planning",
        desc: "Map categories, SKU variants, shipping rules, and payment flows.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Conversion UX Design",
        desc: "Design clean product pages, cart drawers, and mobile checkout flows.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Build & Integrations",
        desc: "Develop storefront, admin panel, payments, tax, and shipping hooks.",
        duration: "Weeks 3–6",
      },
      {
        step: "04",
        title: "Checkout & Load QA",
        desc: "Test end-to-end payments, refunds, coupons, and mobile speed.",
        duration: "Week 7",
      },
      {
        step: "05",
        title: "Launch & Growth Support",
        desc: "Go live smoothly with analytics tracking and ongoing feature care.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "KartNest Mobile Storefront",
        industry: "E-commerce",
        result: "42% lift in mobile checkout",
        image: kartnestImg,
        link: "/case-studies",
      },
      {
        title: "FinPulse Payment Hub",
        industry: "FinTech",
        result: "Automated payment logs",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Pharmacy Orders",
        industry: "Healthcare",
        result: "Smooth repeat ordering",
        image: medisyncImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Should we build a custom storefront or use Shopify?",
        a: "Shopify is great for fast standard D2C launches. Custom Next.js/MERN stores shine when you need multi-vendor logic, custom pricing rules, or full platform ownership without recurring app fees.",
      },
      {
        q: "Do you integrate Indian payment gateways and GST invoices?",
        a: "Yes — Razorpay, PhonePe/UPI, Stripe, COD verification, automated GST breakdowns, and PDF invoices are all supported.",
      },
      {
        q: "Can we manage products and orders ourselves without coding?",
        a: "Yes. Every store includes a clean admin dashboard to add SKUs, update prices, create coupons, and track shipments easily.",
      },
      {
        q: "Can you add a mobile app later using the same catalog?",
        a: "Absolutely. Our API-first design lets an Android/iOS app reuse the exact same inventory, cart, and order database.",
      },
    ],
  },

  "crm-erp-development": {
    slug: "crm-erp-development",
    name: "Custom CRM & ERP",
    badge: "Enterprise Systems",
    headlineStart: "Custom CRM & ERP Built Around",
    headlineHighlight: "Your Business",
    subheadline:
      "Replace rigid, expensive enterprise software with streamlined CRM and ERP platforms tailored to your sales pipelines, inventory, HR workflows, and executive reporting.",
    heroImage: finpulseImg,
    heroAlt: "Executive CRM and ERP analytics dashboard displayed on a laptop",
    heroMetric: "50% Less Manual",
    heroMetricLabel: "Admin Workload",
    heroStackTag: "MERN · PostgreSQL · RBAC",
    icon: Database,
    challenge: {
      title: "Generic ERPs force teams to bend around software",
      summary:
        "Bloated enterprise suites cost a fortune per seat while hiding the few workflows your sales and operations teams actually use daily.",
      points: [
        "Sales reps skip clunky CRMs and track leads privately in WhatsApp or sheets.",
        "Per-user licensing fees multiply rapidly every time you hire staff.",
        "Disconnected departments create blind spots across stock, billing, and deliveries.",
      ],
    },
    solution: {
      title: "Lean, connected systems tailored to how you operate",
      summary:
        "Sernite builds intuitive, role-based CRM and ERP platforms where every department works from one clean, accurate source of truth.",
      points: [
        "Simple, fast screens designed so teams actually adopt them from week one.",
        "Custom approval chains, lead stages, invoicing, and vendor tracking built to fit.",
        "Real-time KPI dashboards for managers with exportable reports and audit history.",
      ],
    },
    impactStats: [
      { label: "Per-Seat Fees", value: "Zero Vendor Lock-In" },
      { label: "Access Control", value: "Multi-Role Security" },
      { label: "Live Insights", value: "Executive Dashboards" },
    ],
    features: [
      {
        title: "Lead & Sales Pipeline CRM",
        desc: "Capture inquiries, assign reps, set follow-up reminders, and track deal stages.",
        icon: Users,
      },
      {
        title: "Inventory & Procurement",
        desc: "Manage purchase orders, vendor pricing, stock alerts, and warehouse transfers.",
        icon: Package,
      },
      {
        title: "Billing, Quotes & Invoicing",
        desc: "Generate branded quotations, track receivables, and automate payment reminders.",
        icon: CreditCard,
      },
      {
        title: "Role-Based Access & Audits",
        desc: "Control exactly what Admin, Sales, Finance, and Ops roles can view or edit.",
        icon: Lock,
      },
      {
        title: "Custom Workflow Automation",
        desc: "Automated approvals, status alerts via email/WhatsApp, and task handoffs.",
        icon: Workflow,
      },
      {
        title: "Executive Analytics & Exports",
        desc: "Instant revenue, pipeline, and ops dashboards with one-click CSV/PDF reports.",
        icon: BarChart3,
      },
    ],
    benefits: [
      {
        title: "Higher Team Adoption",
        desc: "Clean, focused screens remove bloat so staff log updates consistently.",
        metric: "Adoption",
        icon: Users,
      },
      {
        title: "Zero Recurring Seat Tax",
        desc: "Add new employees, branches, or dealers freely without spiking SaaS bills.",
        metric: "Savings",
        icon: TrendingUp,
      },
      {
        title: "Cross-Team Visibility",
        desc: "Sales, warehouse, and finance stay aligned on one real-time record.",
        metric: "Alignment",
        icon: Building2,
      },
      {
        title: "Actionable Reporting",
        desc: "Spot bottlenecks, pending dues, and top performers in seconds.",
        metric: "Clarity",
        icon: LineChart,
      },
    ],
    techStack: [
      { name: "React.js", short: "Re", color: "#0284C7" },
      { name: "Node.js", short: "Nd", color: "#15803D" },
      { name: "Express.js", short: "Ex", color: "#334155" },
      { name: "MongoDB", short: "Mg", color: "#16A34A" },
      { name: "PostgreSQL", short: "Pg", color: "#1D4ED8" },
      { name: "JWT / RBAC", short: "Rb", color: "#4F46E5" },
      { name: "Recharts", short: "Rc", color: "#0EA5E9" },
      { name: "Excel/PDF", short: "Ex", color: "#059669" },
    ],
    workflow: [
      {
        step: "01",
        title: "Department Discovery",
        desc: "Interview teams to map real pipelines, approvals, and pain points.",
        duration: "Week 1",
      },
      {
        step: "02",
        title: "Schema & Role Design",
        desc: "Structure relational data, permission matrices, and dashboard layouts.",
        duration: "Week 2",
      },
      {
        step: "03",
        title: "Modular Build",
        desc: "Ship CRM, inventory, billing, and reporting modules in phased sprints.",
        duration: "Weeks 3–8",
      },
      {
        step: "04",
        title: "Data Migration & UAT",
        desc: "Clean and import existing records while teams test live scenarios.",
        duration: "Week 9",
      },
      {
        step: "05",
        title: "Onboarding & Support",
        desc: "Train departments, monitor uptime, and expand modules as you grow.",
        duration: "Ongoing",
      },
    ],
    relatedProjects: [
      {
        title: "FinPulse Operations Portal",
        industry: "FinTech",
        result: "64% faster daily reconciliation",
        image: finpulseImg,
        link: "/case-studies",
      },
      {
        title: "MediSync Clinic Management",
        industry: "Healthcare",
        result: "Active across 180+ clinics",
        image: medisyncImg,
        link: "/case-studies",
      },
      {
        title: "KartNest Dealer Inventory",
        industry: "Retail",
        result: "Real-time vendor tracking",
        image: kartnestImg,
        link: "/case-studies",
      },
    ],
    faqs: [
      {
        q: "Can we roll out modules gradually instead of all at once?",
        a: "Yes. Most teams start with the core CRM or billing module first, then add inventory, HR, or vendor portals once phase one runs smoothly.",
      },
      {
        q: "Can we import existing customer and stock data from Excel?",
        a: "Yes. We build guided import scripts that validate duplicates and safely load your historical spreadsheets.",
      },
      {
        q: "How do permissions work for different branches or teams?",
        a: "We implement strict role-based access control (RBAC) so each user only accesses the screens, records, and actions assigned to their role.",
      },
      {
        q: "Can the CRM receive leads automatically from our website?",
        a: "Yes — inquiries from your website forms, landing pages, or WhatsApp API flow straight into the pipeline with instant alerts.",
      },
    ],
  },
};
