export interface LiveLink {
  label: string;
  url: string;
}

export type ProjectCategory = "ERP & POS" | "E-Commerce" | "WordPress";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  image: string;
  stack: string[];
  status: string;
  summary: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  liveLinks: LiveLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  bullets: string[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  focus: string;
  skills: string[];
}

export const PROFILE = {
  name: "Ibrahim Mohammad",
  monogram: "IM",
  role: "Full-Stack Developer",
  educationShort: "Final Year BSCS, 8th Semester",
  university: "Ziauddin University, Karachi",
  location: "Karachi, Pakistan",
  timezone: "UTC+5",
  email: "ibrahimm.techhub@gmail.com",
  phone: "+92 324 8257551",
  phoneHref: "tel:+923248257551",
  whatsappHref: "https://wa.me/923248257551",
  github: "https://github.com/ibrahimCoder786",
  githubHandle: "github.com/ibrahimCoder786",
  cvPath: "./Ibrahim_Mohammad_CV.pdf",
  cvFilename: "Ibrahim_Mohammad_CV.pdf",
  summary:
    "Full-Stack Developer with 2+ years of experience delivering custom web applications, e-commerce platforms and ERP systems for clients across retail, trading and e-commerce industries. Built three ERP/POS systems with Django and Next.js and deployed every project to production servers. Practical experience with Git, deployment, server management and WordPress security recovery, and actively expanding into DevOps and Cloud Computing.",
};

export const HERO_METRICS = [
  {
    value: "03",
    label: "Production ERP / POS Systems",
    detail: "Django & Next.js",
  },
  {
    value: "2+",
    label: "Years Client Delivery",
    detail: "Retail, Trading & Commerce",
  },
  {
    value: "06+",
    label: "Live Deployments",
    detail: "End-to-End Server Hosting",
  },
  {
    value: "BSCS",
    label: "Final Year · 8th Semester",
    detail: "Ziauddin University",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "fakhri-traders-erp",
    index: "01",
    title: "Fakhri Traders ERP",
    category: "ERP & POS",
    featured: true,
    image: "./projects/fakhri-erp.png",
    stack: ["Django", "Next.js", "Node.js", "PostgreSQL"],
    status: "Live in Production",
    summary:
      "End-to-end enterprise resource planning platform powering inventory control, order lifecycles, and operational reporting for a high-volume trading business.",
    challenge:
      "Replaced fragmented manual spreadsheets with a unified, real-time system capable of tracking multi-warehouse stock movements, supplier orders, and daily financial reporting.",
    architecture:
      "Architected a decoupled backend API layer with Django and Node.js backed by PostgreSQL relational schemas, paired with a responsive Next.js operator dashboard deployed to production.",
    highlights: [
      "Real-time inventory tracking with automated stock level reconciliation",
      "End-to-end purchase and sales order management workflow",
      "Executive reporting views built over normalized PostgreSQL data",
    ],
    liveLinks: [],
  },
  {
    id: "mythriftkart",
    index: "02",
    title: "MyThriftKart",
    category: "E-Commerce",
    featured: true,
    image: "./projects/mythriftkart.png",
    stack: ["Next.js", "WooCommerce", "REST API", "Tailwind CSS"],
    status: "Live Storefront",
    summary:
      "Custom headless Next.js e-commerce storefront seamlessly connected to a WooCommerce catalog and order management backend.",
    challenge:
      "Deliver rapid page transitions and modern editorial merchandising on the storefront while retaining WooCommerce's familiar inventory and checkout administration.",
    architecture:
      "Built a custom Next.js storefront consuming WooCommerce REST endpoints for product discovery, cart state synchronization, and order routing.",
    highlights: [
      "Headless Next.js storefront integrated directly with WooCommerce",
      "Fast catalog browsing, product filtering, and mobile-first checkout flow",
      "Production deployment with custom domain and managed hosting",
    ],
    liveLinks: [
      {
        label: "mythriftkart.com",
        url: "https://mythriftkart.com",
      },
    ],
  },
  {
    id: "yousufi-traders-erp",
    index: "03",
    title: "Yousufi Traders ERP",
    category: "ERP & POS",
    featured: false,
    image: "./projects/yousufi-erp.png",
    stack: ["Django", "Next.js", "REST API"],
    status: "Production Server",
    summary:
      "Complete custom ERP system engineered and deployed on a dedicated production server to streamline trading operations and daily business records.",
    challenge:
      "Needed a dependable, fast-loading internal operations portal tailored around client-specific invoicing, ledger tracking, and stock dispatch workflows.",
    architecture:
      "Django REST backend enforcing strict business validation rules paired with a clean Next.js web interface hosted and maintained end-to-end on production infrastructure.",
    highlights: [
      "Full ERP module suite tailored for commercial trading workflows",
      "Role-aware data access and structured invoice/ledger records",
      "Deployed and maintained end-to-end on a live production server",
    ],
    liveLinks: [],
  },
  {
    id: "mbs-safety-tools-pos",
    index: "04",
    title: "MBS Safety Tools POS",
    category: "ERP & POS",
    featured: false,
    image: "./projects/mbs-pos.png",
    stack: ["Django", "Next.js", "PostgreSQL"],
    status: "Production POS",
    summary:
      "Complete point-of-sale system built for an industrial safety equipment supplier to handle counter billing, SKU lookup, and daily sales reconciliation.",
    challenge:
      "Counter staff needed rapid SKU search, instant receipt generation, and synchronized stock deductions across industrial safety product categories.",
    architecture:
      "Next.js POS terminal interface engineered for keyboard-and-touch speed, backed by Django APIs that persist every transaction and adjust inventory atomically.",
    highlights: [
      "High-speed POS billing interface designed for counter operations",
      "Automated inventory deductions synchronized with each sale",
      "Daily sales summaries and transaction audit trails",
    ],
    liveLinks: [],
  },
  {
    id: "bluefordge",
    index: "05",
    title: "Bluefordge",
    category: "E-Commerce",
    featured: false,
    image: "./projects/bluefordge.png",
    stack: ["Next.js", "React.js", "Tailwind CSS"],
    status: "Live Storefront",
    summary:
      "Custom Next.js e-commerce storefront crafted with a clean visual hierarchy, responsive product showcase, and production deployment.",
    challenge:
      "Establish a polished, trustworthy digital storefront that loads quickly across desktop and mobile devices with clear product presentation.",
    architecture:
      "Modern Next.js frontend structured for responsive commerce navigation, clean product detail views, and search-friendly page rendering.",
    highlights: [
      "Bespoke Next.js storefront tailored to brand identity",
      "Responsive product catalog and streamlined browsing experience",
      "Deployed live on custom domain with production hosting",
    ],
    liveLinks: [
      {
        label: "bluefordgellc.com",
        url: "https://bluefordgellc.com",
      },
    ],
  },
  {
    id: "wordpress-woocommerce-suite",
    index: "06",
    title: "WordPress & WooCommerce Client Suite",
    category: "WordPress",
    featured: false,
    image: "./projects/wordpress-suite.png",
    stack: ["WordPress", "WooCommerce", "Elementor", "Security"],
    status: "Live Client Sites",
    summary:
      "Custom WordPress and WooCommerce builds including safety equipment retail and artisanal brand storefronts, backed by responsive themes and security hardening.",
    challenge:
      "Deliver distinct brand storefronts with reliable WooCommerce checkout, mobile responsiveness, and resilient production security.",
    architecture:
      "Custom responsive theme engineering, WooCommerce store configuration, performance optimization, and ongoing security monitoring and recovery.",
    highlights: [
      "MBS Safety Tools — B2B/B2C safety equipment storefront",
      "Henna Station by Munira — Custom boutique WooCommerce experience",
      "Hardened production hosting with malware diagnostics & site recovery",
    ],
    liveLinks: [
      {
        label: "mbssafetytools.com",
        url: "https://mbssafetytools.com",
      },
      {
        label: "hennastationbymunira.com",
        url: "https://hennastationbymunira.com",
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "freelance",
    role: "Freelance Full-Stack Developer",
    company: "Independent Contractor",
    location: "Remote / Karachi",
    period: "2024 – Present",
    type: "Full-Stack & ERP",
    bullets: [
      "Built and deployed three ERP/POS systems with Django and Next.js, covering inventory, sales and reporting.",
      "Delivered custom Next.js e-commerce websites (one WooCommerce-integrated) and custom WordPress themes.",
      "Handled end-to-end server deployment and hosting for all client projects.",
    ],
  },
  {
    id: "cf-sol",
    role: "Web Developer",
    company: "CF-SOL Technologies",
    location: "Karachi",
    period: "Jun 2026 – Sep 2026",
    type: "Enterprise & Security",
    bullets: [
      "Built and maintained WordPress and Next.js client websites; contributed to an SAP-style enterprise product.",
      "Diagnosed and resolved WordPress security issues, including malware infections and attacks; handled site recovery.",
      "Used Git workflows and handled server-side deployment and hosting, building foundational DevOps experience.",
    ],
  },
  {
    id: "rhombix",
    role: "Machine Learning Intern",
    company: "Rhombix Technologies",
    location: "Remote",
    period: "Oct 2025 – Jan 2026",
    type: "Python / ML",
    bullets: [
      "Completed a 3-month internship applying Python-based ML tools; certificate awarded January 06, 2026.",
    ],
  },
  {
    id: "code-alpha",
    role: "Web Development Intern",
    company: "Code Alpha",
    location: "Remote",
    period: "Jul 2025 – Sep 2025",
    type: "Full-Stack",
    bullets: [
      "Built full-stack web applications with React.js, JavaScript and MySQL in a remote team.",
    ],
  },
  {
    id: "unified-web-tech",
    role: "WordPress Developer and Sales Executive",
    company: "Unified Web Tech",
    location: "Karachi",
    period: "Jul 2024 – Sep 2024",
    type: "WordPress / WooCommerce",
    bullets: [
      "Developed custom WordPress and WooCommerce websites with responsive themes.",
    ],
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    index: "01",
    title: "Front-End Engineering",
    focus: "Responsive, component-driven web interfaces built for clarity and speed.",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    index: "02",
    title: "Back-End & APIs",
    focus: "Structured business logic, ERP workflows, and RESTful service architecture.",
    skills: ["Django", "Python", "Node.js", "REST API Development"],
  },
  {
    index: "03",
    title: "Databases",
    focus: "Relational modeling for inventory, POS transactions, and document stores.",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    index: "04",
    title: "CMS & E-Commerce",
    focus: "Custom storefronts, headless WooCommerce integrations, and responsive themes.",
    skills: ["WordPress", "WooCommerce", "Shopify", "Elementor"],
  },
  {
    index: "05",
    title: "Deployment & Security",
    focus: "Production server delivery, Git workflows, hosting, and malware recovery.",
    skills: [
      "Git",
      "GitHub",
      "Server Deployment",
      "Website Hosting",
      "WordPress Security",
      "VS Code",
    ],
  },
  {
    index: "06",
    title: "Additional · Mobile & AI",
    focus: "Cross-platform mobile foundations and applied Python ML integrations.",
    skills: [
      "React Native",
      "Machine Learning (Python)",
      "Gemini API",
      "Hugging Face",
    ],
  },
];
