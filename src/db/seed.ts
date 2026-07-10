import { db } from "./client.js";
import * as schema from "./schema.js";
import { inArray } from "drizzle-orm";

async function seed() {
  await db
    .insert(schema.projects)
    .values([
      {
        slug: "helix-labs",
        client: "Helix Labs",
        title: "Lab automation platform built in 14 weeks",
        tagline: "A real-time orchestration layer for high-throughput wet labs.",
        summary:
          "Helix Labs needed to coordinate dozens of robotic instruments and human operators in a single, real-time interface. We rebuilt their core scheduler and shipped a production platform in a single quarter.",
        challenge:
          "Their legacy scheduler was a tangle of cron jobs and spreadsheets. Bench scientists were losing hours each day reconciling instrument state, and a single misrouted sample could cost a week of work.",
        outcome:
          "Within a month of launch, Helix increased assay throughput by 62% and reclaimed roughly 1,400 manual steps per week. The platform now runs every assay across three sites.",
        approach: JSON.stringify([
          "Embedded with their bench team for two weeks to map the actual workflow.",
          "Designed an event-sourced core so every instrument action is replayable and auditable.",
          "Shipped a real-time React UI backed by a typed websocket protocol.",
          "Cut over from the legacy system in three controlled phases with zero data loss.",
        ]),
        services: JSON.stringify(["Product Engineering", "Cloud & Platform", "Data"]),
        stack: JSON.stringify(["TypeScript", "React", "Node", "Postgres", "Kafka", "AWS"]),
        year: "2025",
        duration: "14 weeks",
        team: "4 engineers · 1 designer",
        industry: "Biotech SaaS",
        metric: "+62% throughput",
        metrics: JSON.stringify([
          { label: "Throughput", value: "+62%" },
          { label: "Manual steps removed", value: "1,400/wk" },
          { label: "Time to v1", value: "14 wks" },
          { label: "p95 latency", value: "85ms" },
        ]),
        quoteText:
          "Mudenga moved faster than any vendor we've worked with — and they shipped code we still extend two years later.",
        quoteAuthor: "Amara Kone",
        quoteRole: "CTO · Helix Labs",
        nextSlug: "parafin",
        published: true,
        sortOrder: 1,
      },
      {
        slug: "parafin",
        client: "Parafin",
        title: "Underwriting engine rebuilt on event-driven core",
        tagline: "From batch overnight scoring to sub-second decisions.",
        summary:
          "Parafin's underwriting stack couldn't keep up with their growth. We migrated them off batch processing to an event-driven core that scores in real time without rewriting their data science.",
        challenge:
          "Decisions ran nightly, which meant merchants waited up to 24 hours for capital. Every model release required a maintenance window, and on-call was burning out the team.",
        outcome:
          "Parafin now decides on capital in under 120ms at p95. The data science team ships new model versions weekly with zero downtime, and approval rates lifted 8.4%.",
        approach: JSON.stringify([
          "Carved a thin façade over the legacy system to enable strangler-pattern migration.",
          "Stood up a feature store backed by Kafka and Snowflake.",
          "Wrapped models in a versioned serving runtime with shadow-traffic evaluation.",
          "Introduced SLO-based on-call and reduced page volume by 78%.",
        ]),
        services: JSON.stringify(["Modernisation", "Data", "Reliability"]),
        stack: JSON.stringify(["Go", "Kafka", "Snowflake", "Python", "Terraform", "GCP"]),
        year: "2025",
        duration: "9 months",
        team: "5 engineers",
        industry: "Fintech",
        metric: "120ms p95",
        metrics: JSON.stringify([
          { label: "Decision p95", value: "120ms" },
          { label: "Daily decisions", value: "2.4M" },
          { label: "Model versions live", value: "11" },
          { label: "Approval lift", value: "+8.4%" },
        ]),
        nextSlug: "orbital",
        published: true,
        sortOrder: 2,
      },
      {
        slug: "orbital",
        client: "Orbital",
        title: "Route optimisation agents for last-mile fleet",
        tagline: "An LLM-assisted dispatcher that thinks like a senior controller.",
        summary:
          "Orbital wanted to augment — not replace — their human dispatchers. We built an agentic system that proposes route changes, explains its reasoning, and learns from controller overrides.",
        challenge:
          "Pure optimisation engines couldn't account for soft constraints — driver preferences, customer relationships, edge cases. Dispatchers ignored the suggestions, defeating the point.",
        outcome:
          "Orbital cut fuel costs 18% and dispatcher cognitive load 40% within a single quarter — all while increasing on-time delivery rates.",
        approach: JSON.stringify([
          "Combined OR-Tools optimisation with an LLM reasoning layer for explanations.",
          "Built a tight UI loop where every suggestion is one keystroke to accept or override.",
          "Captured overrides as preference signals to fine-tune the constraint weights.",
          "Shipped behind a controller-by-controller rollout with measurable A/B comparison.",
        ]),
        services: JSON.stringify(["AI Integration", "Product Engineering"]),
        stack: JSON.stringify(["Python", "FastAPI", "OR-Tools", "OpenAI", "Postgres", "React"]),
        year: "2024",
        duration: "20 weeks",
        team: "3 engineers · 1 ML",
        industry: "Logistics",
        metric: "−18% fuel cost",
        metrics: JSON.stringify([
          { label: "Fuel cost", value: "−18%" },
          { label: "On-time delivery", value: "+12%" },
          { label: "Dispatcher load", value: "−40%" },
          { label: "Fleet vehicles", value: "1,800+" },
        ]),
        nextSlug: "lumen-ai",
        published: true,
        sortOrder: 3,
      },
      {
        slug: "lumen-ai",
        client: "Lumen AI",
        title: "Multi-tenant RAG infrastructure with strict SLAs",
        tagline: "A retrieval platform engineered for enterprise contracts.",
        summary:
          "Lumen needed RAG infrastructure that could pass enterprise security review and hold a 99.9% SLA. We built it.",
        challenge:
          "Their prototype worked beautifully for single tenants but couldn't isolate data, scale ingestion, or survive a noisy neighbour. Sales was losing deals on architecture review calls.",
        outcome:
          "Lumen closed three enterprise contracts within 60 days of launch. The platform has held 99.95% uptime across 240+ tenants with no significant incidents.",
        approach: JSON.stringify([
          "Designed strict per-tenant isolation at the index, queue, and key levels.",
          "Built an ingestion pipeline that handles 50GB/day with backpressure and retries.",
          "Introduced evals as a first-class CI artifact — every PR runs against a graded suite.",
          "Hardened the platform to SOC2 and ISO 27001 readiness in parallel.",
        ]),
        services: JSON.stringify(["AI Integration", "Cloud & Platform", "Reliability"]),
        stack: JSON.stringify(["TypeScript", "pgvector", "Pinecone", "K8s", "AWS"]),
        year: "2024",
        duration: "6 months",
        team: "4 engineers",
        industry: "AI Platform",
        metric: "99.95% uptime",
        metrics: JSON.stringify([
          { label: "Uptime", value: "99.95%" },
          { label: "Tenants", value: "240+" },
          { label: "Queries/day", value: "18M" },
          { label: "p99 retrieval", value: "210ms" },
        ]),
        nextSlug: "helix-labs",
        published: true,
        sortOrder: 4,
      },
    ])
    .onConflictDoNothing({ target: schema.projects.slug });

  const portfolioProjectSlugs = [
    "the-design-show",
    "tech24-group",
    "central",
    "cxaz",
    "cicm",
    "timb",
    "presley",
    "eport",
  ];
  const legacyProjectSlugs = ["helix-labs", "parafin", "orbital", "lumen-ai"];

  await db
    .delete(schema.projects)
    .where(inArray(schema.projects.slug, [...legacyProjectSlugs, ...portfolioProjectSlugs]));

  await db
    .insert(schema.projects)
    .values([
      {
        slug: "the-design-show",
        client: "The Design Show",
        title: "Property and lifestyle media platform for Zimbabwean design",
        tagline: "A polished WordPress platform for showcasing architecture, interiors, episodes, sponsors, and events.",
        summary:
          "The Design Show needed an online home for a premier Zimbabwean property and lifestyle television show. The platform had to present episodes, design projects, galleries, sponsors, host profiles, and contact paths in a way that felt elegant and easy to maintain.",
        challenge:
          "The brief called for a content-rich site that could balance editorial storytelling, visual showcases, sponsor visibility, social media integration, and SEO without becoming hard for the team to update.",
        outcome:
          "The final site gives The Design Show a structured, responsive platform for publishing Zimbabwean property design work, promoting episodes and events, featuring sponsors, and keeping future seasons easy to manage through the CMS.",
        approach: JSON.stringify([
          "Mapped the content structure around Home, Series, News, Gallery, About, Upcoming Events, testimonials, sponsors, and contact information.",
          "Designed the experience around strong visuals, video/social integration, and brand consistency with the show's premium positioning.",
          "Built responsive layouts so audiences could browse episodes, design showcases, and event updates across desktop, tablet, and mobile.",
          "Kept the platform CMS-friendly so the team can add seasons, exhibits, sponsor updates, and new content without developer support.",
        ]),
        services: JSON.stringify(["Website Development", "CMS", "Responsive Design", "SEO"]),
        stack: JSON.stringify(["WordPress", "PHP", "JavaScript", "HTML", "CSS"]),
        year: "2024",
        duration: "Website build",
        team: "Solo engineer",
        industry: "Media & Property",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2024/01/Untitled-design-12-300x169.png",
        projectUrl: "https://thedesignshow.co.zw/",
        metric: "CMS-ready media platform",
        metrics: JSON.stringify([
          { label: "Content sections", value: "7+" },
          { label: "CMS editing", value: "Enabled" },
          { label: "Sponsor support", value: "Built in" },
          { label: "Device support", value: "Responsive" },
        ]),
        nextSlug: "tech24-group",
        published: true,
        sortOrder: 1,
      },
      {
        slug: "tech24-group",
        client: "Tech24 Group",
        title: "Technology solutions website for a Zimbabwean services provider",
        tagline: "A professional company site built to explain services, introduce the team, and turn visitors into leads.",
        summary:
          "Tech24 Group needed a modern online presence for its technology services business. The site had to communicate queue management, contact center solutions, software development capabilities, partnerships, team credibility, and customer success stories.",
        challenge:
          "The site needed to feel professional and technology-forward while carrying a lot of business information: services, partners, blog content, legal pages, social channels, sales contacts, and developer contacts.",
        outcome:
          "The finished platform gives Tech24 Group a clearer services narrative, structured lead paths, social media integration, and a content foundation for publishing industry insights and success stories.",
        approach: JSON.stringify([
          "Structured the site around Home, Meet the Team, Our Partners, Blog, service overviews, contact details, and legal pages.",
          "Created a modern visual system that matches Tech24 Group's technology focus and existing brand identity.",
          "Built responsive pages with simple navigation so potential clients can quickly understand the company and make contact.",
          "Added room for success stories, social links, SEO metadata, and ongoing blog publishing.",
        ]),
        services: JSON.stringify(["Website Development", "Brand Implementation", "CMS", "SEO"]),
        stack: JSON.stringify(["WordPress", "PHP", "JavaScript", "HTML", "CSS"]),
        year: "2024",
        duration: "Website build",
        team: "Solo engineer",
        industry: "Technology Services",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2024/01/Untitled-design-14-300x169.png",
        projectUrl: "https://tech24group.com/",
        metric: "Services site launched",
        metrics: JSON.stringify([
          { label: "Service areas", value: "3" },
          { label: "Lead paths", value: "Multiple" },
          { label: "Blog-ready", value: "Yes" },
          { label: "Responsive", value: "Yes" },
        ]),
        nextSlug: "central",
        published: true,
        sortOrder: 2,
      },
      {
        slug: "central",
        client: "Central",
        title: "All-in-one HR, CRM, and ERP platform concept",
        tagline: "A centralized business platform concept for people, customers, finance, inventory, and operations.",
        summary:
          "Central was positioned as a unified platform that brings HR, CRM, and ERP workflows into one operational hub. The project focused on communicating how a modular system can reduce disconnected tools and improve data flow across departments.",
        challenge:
          "The platform story needed to make a broad suite of modules feel cohesive: employee lifecycle management, customer relationships, finance, inventory, procurement, supply chain operations, integrations, customization, and data security.",
        outcome:
          "The resulting case study presents Central as a flexible, secure, and scalable all-in-one business operations platform for organizations that want better visibility and fewer disconnected systems.",
        approach: JSON.stringify([
          "Broke the product narrative into clear modules for HR, CRM, ERP, integration, customization, and security.",
          "Explained the operational value of a centralized data layer that connects teams and reduces administrative overhead.",
          "Highlighted self-service, analytics, reporting, procurement, and inventory workflows in plain language.",
          "Positioned the platform for both small businesses and larger enterprises that need modular extensibility.",
        ]),
        services: JSON.stringify(["Product Strategy", "Platform Messaging", "Information Architecture"]),
        stack: JSON.stringify(["Product Design", "Web Content", "CMS"]),
        year: "2024",
        duration: "Platform concept",
        team: "Solo engineer",
        industry: "Enterprise Software",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2024/01/central-high-resolution-logo-300x225.png",
        metric: "HR + CRM + ERP",
        metrics: JSON.stringify([
          { label: "Core modules", value: "3" },
          { label: "Data hub", value: "Centralized" },
          { label: "Customization", value: "Modular" },
          { label: "Security", value: "Built in" },
        ]),
        nextSlug: "cxaz",
        published: true,
        sortOrder: 3,
      },
      {
        slug: "cxaz",
        client: "CXAZ",
        title: "Customer experience association resource hub",
        tagline: "A responsive WordPress platform for CX resources, events, forums, newsletters, and community support.",
        summary:
          "CXAZ needed a comprehensive online platform for individuals and organizations in the customer experience industry. The site had to act as a central hub for resources, event listings, discussion, updates, and community engagement.",
        challenge:
          "The platform had to organize a large volume of content, stay responsive across devices, support community features, and remain easy for the CXAZ team to manage through WordPress.",
        outcome:
          "The CXAZ website launched as a responsive resource and community hub with CMS editing, event listings, forums, newsletter subscription, and a content structure that can grow with the customer experience community.",
        approach: JSON.stringify([
          "Implemented a mobile-first responsive design for desktop, tablet, and smartphone visitors.",
          "Used WordPress as the CMS so the CXAZ team can manage resources, articles, event content, and updates.",
          "Structured the platform around resource libraries, event listings, forums, and newsletter capture.",
          "Added search, filtering, and UX decisions that make high-volume content easier to browse.",
        ]),
        services: JSON.stringify(["Website Development", "CMS", "Community Features", "Responsive Design"]),
        stack: JSON.stringify(["WordPress", "PHP", "MySQL", "Bootstrap", "HTML", "CSS", "JavaScript"]),
        year: "2024",
        duration: "Website build",
        team: "Solo engineer",
        industry: "Customer Experience",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2024/06/Cropped-LOGO-White-300x123.png",
        projectUrl: "https://cxaz.org",
        metric: "CX resource hub",
        metrics: JSON.stringify([
          { label: "CMS", value: "WordPress" },
          { label: "Resource library", value: "Built" },
          { label: "Events", value: "Enabled" },
          { label: "Forums", value: "Included" },
        ]),
        nextSlug: "cicm",
        published: true,
        sortOrder: 4,
      },
      {
        slug: "cicm",
        client: "CICM",
        title: "Customer management website with e-learning platform",
        tagline: "A WordPress and Tutor LMS platform for resources, events, courses, and professional learning.",
        summary:
          "The Chartered Institute of Customer Management needed a platform for customer management professionals, combining a public resource hub with an integrated e-learning experience. The site had to support articles, events, forums, newsletters, and online courses.",
        challenge:
          "The build had to keep the public website and learning experience cohesive while handling user registration, course delivery, video performance, content management, and responsive design.",
        outcome:
          "CICM launched a comprehensive website and e-learning platform that expanded access to customer management education, improved content discovery, and gave the organization a scalable hub for community and training.",
        approach: JSON.stringify([
          "Built the main website on WordPress so CICM can manage resources, articles, events, and updates directly.",
          "Integrated Tutor LMS for course creation, student enrollment, progress tracking, and certification workflows.",
          "Implemented responsive layouts, search/filtering, secure authentication, and a consistent experience across the site and LMS.",
          "Optimized content delivery and video performance to support smoother online learning experiences.",
        ]),
        services: JSON.stringify(["Website Development", "E-Learning", "CMS", "Responsive Design"]),
        stack: JSON.stringify(["WordPress", "Tutor LMS", "PHP", "MySQL", "Bootstrap", "HTML", "CSS", "JavaScript"]),
        year: "2024",
        duration: "Website + LMS",
        team: "Solo engineer",
        industry: "Education & Customer Management",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2024/09/CICM_Logo-300x99.png",
        projectUrl: "https://cicmaglobal.com",
        metric: "LMS integrated",
        metrics: JSON.stringify([
          { label: "CMS", value: "WordPress" },
          { label: "Learning", value: "Tutor LMS" },
          { label: "Courses", value: "Enabled" },
          { label: "Certification", value: "Supported" },
        ]),
        nextSlug: "timb",
        published: true,
        sortOrder: 5,
      },
      {
        slug: "timb",
        client: "TIMB",
        title: "WordPress redesign for a client-managed public website",
        tagline: "A responsive redesign with cleaner navigation, CMS editing, Elementor templates, and client handover.",
        summary:
          "TIMB needed its website redesigned and rebuilt on WordPress so the client could update dynamic content without developer intervention. The project focused on better UI/UX, responsive layouts, content organization, and a maintainable Elementor editing workflow.",
        challenge:
          "The existing site needed a clearer structure, improved interface, mobile support, content migration, performance improvements, SEO basics, and a handover process that made ongoing content management realistic for the client.",
        outcome:
          "The redesigned TIMB website now has a modern, user-friendly interface, improved navigation, organized content, responsive pages, reusable Elementor components, and a WordPress backend that supports future updates.",
        approach: JSON.stringify([
          "Ran discovery and planning to understand client needs, pain points, existing content, and migration priorities.",
          "Set up WordPress, migrated content, implemented plugins/security measures, and rebuilt layouts with Elementor.",
          "Improved UI/UX through wireframes, new visual direction, content organization, reusable components, and clearer calls to action.",
          "Completed cross-browser/device testing, speed and SEO optimization, documentation, and client training.",
        ]),
        services: JSON.stringify(["Website Redesign", "WordPress Migration", "CMS", "Client Training"]),
        stack: JSON.stringify(["WordPress", "Elementor", "PHP", "HTML", "CSS", "JavaScript"]),
        year: "2024",
        duration: "Website redesign",
        team: "Solo engineer",
        industry: "Public Sector",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2024/09/shy-300x212.jpg",
        projectUrl: "https://timb.tinashe.co.zw/",
        metric: "CMS handover complete",
        metrics: JSON.stringify([
          { label: "CMS", value: "WordPress" },
          { label: "Builder", value: "Elementor" },
          { label: "Delivery phases", value: "8" },
          { label: "Responsive", value: "Yes" },
        ]),
        nextSlug: "presley",
        published: true,
        sortOrder: 6,
      },
      {
        slug: "presley",
        client: "Presley Car Rental",
        title: "Car rental platform rebuilt from Joomla to custom Next.js",
        tagline: "A two-phase rebuild that moved from Joomla to WordPress, then to a purpose-built booking platform.",
        summary:
          "Presley Car Rental needed to modernize an outdated Joomla site and add advanced rental booking functionality. After a WordPress phase, the project moved to a custom Next.js build to avoid expensive booking plugins and deliver real-time availability, contracts, payments, and admin workflows.",
        challenge:
          "The client needed vehicle booking, date selection, availability checks, digital contract signing, secure payments, accounts, mobile-first design, and better performance without taking on costly WordPress plugin subscriptions.",
        outcome:
          "The final Next.js platform eliminated more than $500 in annual plugin costs, improved page speed by 75% compared to the original Joomla implementation, added digital contracts and flexible payments, and gave the client a scalable booking system tailored to the Zimbabwean market.",
        approach: JSON.stringify([
          "Audited the legacy Joomla site, migrated content to WordPress first, and reassessed the advanced booking requirements against plugin limitations.",
          "Designed a custom Next.js architecture with data models for vehicles, bookings, users, contracts, locations, and payments.",
          "Built real-time availability, vehicle filtering, dynamic pricing, booking management, user accounts, admin workflows, and location management.",
          "Added digital contracts, electronic signature capture, payment options, performance optimization, production deployment, documentation, and client training.",
        ]),
        services: JSON.stringify(["Product Engineering", "Platform Migration", "Booking System", "Payments"]),
        stack: JSON.stringify(["Next.js", "React", "TypeScript", "Vercel", "JWT", "REST APIs"]),
        year: "2026",
        duration: "Two-phase rebuild",
        team: "Solo full-stack engineer",
        industry: "Mobility & Rentals",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2026/01/304991355_503052861827022_7563883325282195652_n-300x300.jpg",
        projectUrl: "https://presley.co.zw",
        metric: "$500+/yr saved",
        metrics: JSON.stringify([
          { label: "Plugin savings", value: "$500+/yr" },
          { label: "Joomla speed lift", value: "+75%" },
          { label: "WordPress speed lift", value: "+60%" },
          { label: "Contracts", value: "Digital" },
        ]),
        nextSlug: "eport",
        published: true,
        sortOrder: 7,
      },
      {
        slug: "eport",
        client: "Eport",
        title: "Full-stack asset management system with role-based workflows",
        tagline: "A production-ready Next.js asset manager with PostgreSQL, RBAC, analytics, audit trails, and CI/CD.",
        summary:
          "Eport's technical assessment required a web-based asset management system with Admin and User roles, persistent asset data, PostgreSQL storage, GitHub deployment, and creative enhancements beyond the base requirements.",
        challenge:
          "The application needed clean role separation, secure authentication, full CRUD for users, categories, departments and assets, data validation, responsive UI, deployment automation, and enough polish to demonstrate production-quality engineering under deadline pressure.",
        outcome:
          "The delivered system exceeded the base brief with analytics dashboards, depreciation tracking, audit trails, advanced search, notifications, assignment tracking, comprehensive validation, and automated Vercel/Supabase deployment.",
        approach: JSON.stringify([
          "Designed the PostgreSQL schema for users, asset categories, departments, and assets with relationships, indexes, and Row Level Security policies.",
          "Implemented JWT authentication, bcrypt password hashing, protected routes, role-based authorization, and session persistence.",
          "Built Admin and User dashboards with filtered workflows for user management, category management, department management, asset creation, editing, viewing, and deletion.",
          "Added analytics, depreciation tracking, audit logs, search/filtering, notifications, assignment tracking, responsive UI, tests, documentation, and CI/CD deployment.",
        ]),
        services: JSON.stringify(["Full-Stack Development", "Database Design", "Authentication", "Deployment"]),
        stack: JSON.stringify([
          "Next.js 14",
          "React 18",
          "TypeScript",
          "Tailwind CSS",
          "PostgreSQL",
          "Supabase",
          "Vercel",
          "Zod",
          "JWT",
          "bcrypt",
        ]),
        year: "2026",
        duration: "Full-stack sprint",
        team: "Solo full-stack engineer",
        industry: "Asset Management",
        coverImage: "https://tinashe.co.zw/wp-content/uploads/2026/01/eport-logo-300x111.webp",
        projectUrl: "https://eport-asset-manager-beta.vercel.app/login",
        metric: "RBAC asset system",
        metrics: JSON.stringify([
          { label: "Roles", value: "2" },
          { label: "Core tables", value: "4" },
          { label: "CI/CD", value: "Vercel" },
          { label: "Type safety", value: "Full TS" },
        ]),
        nextSlug: "the-design-show",
        published: true,
        sortOrder: 8,
      },
    ])
    .onConflictDoNothing({ target: schema.projects.slug });

  await db
    .insert(schema.packages)
    .values([
      {
        slug: "sprint",
        name: "Sprint",
        tagline: "Prove an idea fast.",
        price: "$24k",
        cadence: "fixed fee",
        duration: "2–3 weeks",
        bestFor: "Founders validating a concept or teams needing a credible prototype.",
        features: JSON.stringify([
          "Discovery + technical brief",
          "Working prototype on staging",
          "1 senior engineer + design support",
          "Daily updates · Friday demo",
          "Source code handover",
        ]),
        highlight: false,
        sortOrder: 1,
        visible: true,
      },
      {
        slug: "build",
        name: "Build",
        tagline: "Ship a production v1.",
        price: "from $85k",
        cadence: "per engagement",
        duration: "8–14 weeks",
        bestFor: "Teams ready to launch a real product to real users.",
        features: JSON.stringify([
          "Dedicated 3-person pod",
          "Full design + engineering ownership",
          "CI/CD, tests, observability included",
          "Two-week sprints, Friday demos",
          "30 days of post-launch support",
          "SOC2-ready foundations",
        ]),
        highlight: true,
        sortOrder: 2,
        visible: true,
      },
      {
        slug: "scale",
        name: "Scale",
        tagline: "Operate and grow.",
        price: "from $32k",
        cadence: "per month",
        duration: "ongoing",
        bestFor: "Live products that need senior eyes on reliability, AI, or velocity.",
        features: JSON.stringify([
          "Embedded pod (2–6 engineers)",
          "On-call + SLO ownership",
          "Quarterly architecture reviews",
          "Feature roadmap co-owned with PM",
          "Direct Slack channel · same-day response",
        ]),
        highlight: false,
        sortOrder: 3,
        visible: true,
      },
      {
        slug: "audit",
        name: "Audit",
        tagline: "Independent senior review.",
        price: "$12k",
        cadence: "fixed fee",
        duration: "1 week",
        bestFor: "Teams seeking a sharp, written second opinion before a big bet.",
        features: JSON.stringify([
          "Full codebase + architecture review",
          "Security and reliability gap analysis",
          "Written report with prioritised actions",
          "Executive readout call",
        ]),
        highlight: false,
        sortOrder: 4,
        visible: true,
      },
    ])
    .onConflictDoNothing({ target: schema.packages.slug });

  await db.delete(schema.serviceAreas).where(
    inArray(schema.serviceAreas.name, [
      "Product Engineering",
      "AI Integration",
      "Cloud & Platform",
      "Modernisation",
      "Full-Stack Web Development",
      "Technical Mentorship",
    ])
  );
  await db.delete(schema.processSteps).where(
    inArray(schema.processSteps.title, [
      "Discovery call",
      "Technical brief",
      "Build sprints",
      "Review & QA",
      "Deploy & handover",
    ])
  );
  await db.delete(schema.experiences).where(
    inArray(schema.experiences.role, [
      "Senior Software Engineer",
      "Full-Stack Developer",
      "Software Developer",
    ])
  );
  await db.delete(schema.education).where(
    inArray(schema.education.qualification, [
      "BSc Computer Science",
      "AWS Solutions Architect Associate",
    ])
  );
  await db.delete(schema.certifications).where(
    inArray(schema.certifications.title, [
      "AWS Solutions Architect – Associate",
      "Professional Scrum Master I",
      "Google Cloud Associate Engineer",
    ])
  );
  await db.delete(schema.aboutHighlights).where(
    inArray(schema.aboutHighlights.label, [
      "Full-Stack Web Development",
      "AI-Assisted Engineering",
      "Systems & Cloud Deployment",
      "Technical Mentorship",
    ])
  );
  await db.delete(schema.testimonials).where(
    inArray(schema.testimonials.author, [
      "Amara Kone",
      "Sarah Mitchell",
      "James Osei",
      "The Design Show",
      "Tech24 Group",
      "CXAZ",
      "CICM",
      "TIMB",
      "Presley Car Rental",
      "Eport",
    ])
  );
  await db.delete(schema.trustedBrands).where(
    inArray(schema.trustedBrands.name, [
      "Helix Labs",
      "Parafin",
      "Orbital",
      "Lumen AI",
      "TechZim",
      "Sasai Fintech",
      "The Design Show",
      "Tech24 Group",
      "Central",
      "CXAZ",
      "CICM",
      "TIMB",
      "Presley Car Rental",
      "Eport",
    ])
  );

  await db
    .insert(schema.serviceAreas)
    .values([
      {
        name: "Product Engineering",
        description:
          "End-to-end web and mobile applications, designed and built by senior engineers.",
        outcomes: JSON.stringify([
          "Greenfield v1 in 8–14 weeks",
          "Production-grade from day one",
          "Full code ownership",
        ]),
        sortOrder: 1,
        visible: true,
      },
      {
        name: "AI Integration",
        description:
          "RAG, agents, and LLM features that ship — with evals, guardrails, and cost discipline.",
        outcomes: JSON.stringify([
          "Measurable quality bars",
          "Latency and cost SLOs",
          "Human-in-the-loop UX",
        ]),
        sortOrder: 2,
        visible: true,
      },
      {
        name: "Cloud & Platform",
        description: "IaC, CI/CD, and platform engineering on AWS, GCP, or Azure.",
        outcomes: JSON.stringify([
          "Reproducible environments",
          "Cost transparency",
          "Self-serve developer flow",
        ]),
        sortOrder: 3,
        visible: true,
      },
      {
        name: "Modernisation",
        description:
          "Carve, refactor, and replace legacy systems incrementally — without downtime.",
        outcomes: JSON.stringify([
          "Strangler-pattern migrations",
          "Zero-downtime cutovers",
          "Test coverage that holds",
        ]),
        sortOrder: 4,
        visible: true,
      },
      {
        name: "Full-Stack Web Development",
        description: "Complete web applications from database to UI, shipped on time.",
        outcomes: JSON.stringify([
          "React + Node + Postgres",
          "Mobile-responsive",
          "SEO-ready",
        ]),
        sortOrder: 5,
        visible: true,
      },
      {
        name: "Technical Mentorship",
        description: "One-on-one and group mentorship for developers at all levels.",
        outcomes: JSON.stringify([
          "Code reviews",
          "Architecture walkthroughs",
          "Career guidance",
        ]),
        sortOrder: 6,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.processSteps)
    .values([
      {
        stepNumber: "01",
        title: "Discovery call",
        body: "We spend 60 minutes mapping your problem, constraints, and definition of done. I'll ask hard questions and tell you honestly if the scope is right.",
        week: "Week 1",
        sortOrder: 1,
        visible: true,
      },
      {
        stepNumber: "02",
        title: "Technical brief",
        body: "I write a short spec — user stories, system boundaries, tech choices, and risks. You review and sign off before a line of code is written.",
        week: "Week 1–2",
        sortOrder: 2,
        visible: true,
      },
      {
        stepNumber: "03",
        title: "Build sprints",
        body: "Two-week sprints with a Friday demo every cycle. You see working software early and can redirect as priorities shift.",
        week: "Week 2–10",
        sortOrder: 3,
        visible: true,
      },
      {
        stepNumber: "04",
        title: "Review & QA",
        body: "Every feature is tested against the brief. I run automated tests, manual edge-case checks, and a performance pass before staging.",
        week: "Week 10–12",
        sortOrder: 4,
        visible: true,
      },
      {
        stepNumber: "05",
        title: "Deploy & handover",
        body: "Production deploy with monitoring in place. I hand over the repo, runbooks, and a recorded walkthrough so your team can own it from day one.",
        week: "Week 12–14",
        sortOrder: 5,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.skills)
    .values([
      { name: "React / Next.js", percent: 95, sortOrder: 1, visible: true },
      { name: "TypeScript", percent: 92, sortOrder: 2, visible: true },
      { name: "Node.js", percent: 88, sortOrder: 3, visible: true },
      { name: "Laravel / PHP", percent: 85, sortOrder: 4, visible: true },
      { name: "PostgreSQL", percent: 87, sortOrder: 5, visible: true },
      { name: "AWS / Cloud", percent: 80, sortOrder: 6, visible: true },
      { name: "Python", percent: 78, sortOrder: 7, visible: true },
      { name: "Docker / DevOps", percent: 75, sortOrder: 8, visible: true },
    ])
    .onConflictDoNothing({ target: schema.skills.name });

  await db
    .insert(schema.experiences)
    .values([
      {
        role: "Senior Software Engineer",
        company: "Freelance / Mudenga",
        period: "2022 – present",
        description:
          "Building production web, mobile, and AI systems for startups and scale-ups across fintech, biotech, logistics, and AI platforms.",
        sortOrder: 1,
        visible: true,
      },
      {
        role: "Full-Stack Developer",
        company: "TechZim",
        period: "2020 – 2022",
        description:
          "Led frontend architecture for Zimbabwe's largest tech media platform. Shipped a full redesign and cut page load times by 60%.",
        sortOrder: 2,
        visible: true,
      },
      {
        role: "Software Developer",
        company: "Sasai Fintech",
        period: "2018 – 2020",
        description:
          "Core contributor to mobile money and remittance features serving 2M+ users across Southern Africa.",
        sortOrder: 3,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.education)
    .values([
      {
        qualification: "BSc Computer Science",
        institution: "University of Zimbabwe",
        period: "2014 – 2018",
        description: "Focus on algorithms, distributed systems, and software engineering.",
        sortOrder: 1,
        visible: true,
      },
      {
        qualification: "AWS Solutions Architect Associate",
        institution: "Amazon Web Services",
        period: "2021",
        description: null,
        sortOrder: 2,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.certifications)
    .values([
      {
        title: "AWS Solutions Architect – Associate",
        issuer: "Amazon Web Services",
        yearRange: "2021 – present",
        status: "Active",
        sortOrder: 1,
        visible: true,
      },
      {
        title: "Professional Scrum Master I",
        issuer: "Scrum.org",
        yearRange: "2020 – present",
        status: "Active",
        sortOrder: 2,
        visible: true,
      },
      {
        title: "Google Cloud Associate Engineer",
        issuer: "Google Cloud",
        yearRange: "2022 – present",
        status: "Active",
        sortOrder: 3,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.aboutHighlights)
    .values([
      { label: "Full-Stack Web Development", sortOrder: 1, visible: true },
      { label: "AI-Assisted Engineering", sortOrder: 2, visible: true },
      { label: "Systems & Cloud Deployment", sortOrder: 3, visible: true },
      { label: "Technical Mentorship", sortOrder: 4, visible: true },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.testimonials)
    .values([
      {
        author: "The Design Show",
        role: "Property & lifestyle media platform",
        company: "Zimbabwe",
        quote:
          "CMS-ready media platform for Zimbabwean property and design storytelling, with episode, gallery, event, sponsor, and contact structures.",
        featured: true,
        sortOrder: 1,
        visible: true,
      },
      {
        author: "Tech24 Group",
        role: "Technology services website",
        company: "Zimbabwe",
        quote:
          "Service-led company website for queue management, contact-center solutions, software development, partners, team profiles, blog publishing, and lead capture.",
        featured: false,
        sortOrder: 2,
        visible: true,
      },
      {
        author: "CXAZ",
        role: "Customer experience resource hub",
        company: "Zimbabwe",
        quote:
          "WordPress resource hub for customer experience professionals, combining events, resources, forums, newsletter capture, and team-managed CMS editing.",
        featured: false,
        sortOrder: 3,
        visible: true,
      },
      {
        author: "CICM",
        role: "Professional learning platform",
        company: "Africa / global",
        quote:
          "Website and Tutor LMS build for customer management education, course delivery, registration, content discovery, and certification workflows.",
        featured: false,
        sortOrder: 4,
        visible: true,
      },
      {
        author: "TIMB",
        role: "Public website redesign",
        company: "Zimbabwe",
        quote:
          "Client-managed WordPress redesign with clearer navigation, responsive Elementor templates, content migration, SEO basics, documentation, and handover.",
        featured: false,
        sortOrder: 5,
        visible: true,
      },
      {
        author: "Presley Car Rental",
        role: "Vehicle booking platform",
        company: "Zimbabwe",
        quote:
          "Custom rental booking platform with vehicle availability, digital contracts, payments, admin workflows, and performance gains over the old Joomla and WordPress stack.",
        featured: false,
        sortOrder: 6,
        visible: true,
      },
      {
        author: "Eport",
        role: "Asset management system",
        company: "Full-stack assessment",
        quote:
          "Role-based asset management system with PostgreSQL, authentication, dashboards, analytics, audit trails, validation, documentation, and Vercel deployment.",
        featured: false,
        sortOrder: 7,
        visible: true,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.trustedBrands)
    .values([
      { name: "The Design Show", sortOrder: 1, visible: true },
      { name: "Tech24 Group", websiteUrl: "https://tech24group.com/", sortOrder: 2, visible: true },
      { name: "Central", sortOrder: 3, visible: true },
      { name: "CXAZ", websiteUrl: "https://cxaz.org", sortOrder: 4, visible: true },
      { name: "CICM", websiteUrl: "https://cicmaglobal.com", sortOrder: 5, visible: true },
      { name: "TIMB", sortOrder: 6, visible: true },
      { name: "Presley Car Rental", websiteUrl: "https://presley.co.zw", sortOrder: 7, visible: true },
      { name: "Eport", websiteUrl: "https://eport-asset-manager-beta.vercel.app/login", sortOrder: 8, visible: true },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.siteSettings)
    .values([
      {
        key: "hero",
        value: JSON.stringify({
          eyebrow: "Software Engineer · Harare, Zimbabwe",
          greeting: "// zvirisei, world",
          name_top: "Tinashe Marufu",
          name_bottom: "builds software.",
          subtitle:
            "Freelance software engineer shipping production web, mobile, and AI systems. I work solo, ship fast, and leave a codebase your team will actually enjoy.",
          cta_primary: "Start a project",
          cta_secondary: "Download CV",
          availability: "Accepting 1 project · next quarter",
          portrait_url: "",
        }),
      },
      {
        key: "social",
        value: JSON.stringify({ github: "", linkedin: "" }),
      },
      {
        key: "stats",
        value: JSON.stringify({
          items: [
            { value: "4+", label: "Years shipping" },
            { value: "20+", label: "Web apps shipped" },
            { value: "60+", label: "Devs trained" },
            { value: "0", label: "Missed deadlines" },
          ],
        }),
      },
      {
        key: "about",
        value: JSON.stringify({
          eyebrow: "About Me",
          heading: "Innovative software engineer crafting cutting-edge solutions.",
          body: "I thrive on the challenges that programming presents and enjoy working on projects that push the boundaries of what is possible.",
        }),
      },
      {
        key: "theme",
        value: JSON.stringify({ default_mode: "dark", allow_user_toggle: true }),
      },
      {
        key: "tech_stack",
        value: JSON.stringify({
          groups: [
            { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"] },
            { label: "Backend", items: ["Node.js", "Laravel", "PHP", "Python", "REST & GraphQL"] },
            { label: "Data & Cloud", items: ["PostgreSQL", "Turso", "Redis", "Vercel", "AWS"] },
            { label: "Tooling", items: ["Figma", "Git / GitHub", "Docker", "Vitest", "Sentry"] },
          ],
        }),
      },
      {
        key: "ai_workflow",
        value: JSON.stringify({
          eyebrow: "AI-Assisted Workflow",
          heading_top: "AI does the typing.",
          heading_bottom: "I do the engineering.",
          subtitle:
            "I ship 2–3× faster with AI in the loop — without the slop. Every line is read, typed, and tested before it touches your repo.",
          tools: ["Cursor", "Claude Code", "Windsurf", "Vercel v0", "Warp", "Perplexity"],
          steps: [
            {
              k: "01",
              title: "Spec, not vibes",
              body: "Every feature starts with a written brief — user story, edge cases, acceptance criteria. The AI gets the same context I would give a junior dev.",
            },
            {
              k: "02",
              title: "AI drafts, I architect",
              body: "Cursor + Claude generate the first pass against my plan. I own the architecture, file boundaries, and data contracts — the AI fills in the lines.",
            },
            {
              k: "03",
              title: "Review like it's a PR",
              body: "Every generated diff gets read line-by-line. Naming, types, and side effects are scrutinised. If I wouldn't merge it from a human, it doesn't ship.",
            },
            {
              k: "04",
              title: "Tests and types as guardrails",
              body: "TypeScript end-to-end and tests around the risky bits. The AI is fast — types and tests are how I keep it honest.",
            },
            {
              k: "05",
              title: "Ship, measure, iterate",
              body: "Small PRs, frequent deploys, observability from day one. Faster loops mean I catch the AI's bad days before you do.",
            },
          ],
        }),
      },
      {
        key: "cta",
        value: JSON.stringify({
          eyebrow: "Get in touch",
          heading_top: "Got something",
          heading_bottom: "to build?",
          subtitle:
            "Tell me what you are working on. I will reply within one business day with an honest take on whether I am the right fit — and if I am, a short plan.",
        }),
      },
      {
        key: "contact",
        value: JSON.stringify({
          email: "tinashe@mudenga.dev",
          phone: "",
          location: "Harare, Zimbabwe",
        }),
      },
      {
        key: "footer",
        value: JSON.stringify({
          tagline: "Software engineer crafting cutting-edge solutions.",
          copyright_name: "Tinashe Marufu",
          privacy_url: "",
          terms_url: "",
        }),
      },
      {
        key: "seo",
        value: JSON.stringify({
          title: "Tinashe Marufu — Software Engineer · Harare, Zimbabwe",
          description:
            "Tinashe Marufu — software engineer based in Harare, Zimbabwe. Building production web, mobile, and AI systems for ambitious teams.",
        }),
      },
    ])
    .onConflictDoNothing({ target: schema.siteSettings.key });

  console.log("Seed complete");
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  });
