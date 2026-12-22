export type Project = {
  slug: string;
  name: string;
  domain: string;
  url?: string;
  /** A second public site covered by the same case study. */
  secondarySite?: { domain: string; url: string };
  repository?: string;
  year: string;
  period: string;
  engagement: string;
  location: string;
  role: string;
  summary: string;
  cardOutcome: string;
  about: string[];
  contribution: Array<{ label: string; detail: string }>;
  caseStudy: {
    challenge: string;
    decisions: string[];
    quality: string[];
    outcome: string;
  };
  sourceAccess?: {
    visibility: "private";
    note: string;
  };
  stack: string[];
  accent: "lilac" | "sage" | "rose" | "sand" | "blue";
};

export const projects: Project[] = [
  {
    slug: "case1",
    name: "CASE1",
    domain: "case1.co.uk",
    url: "https://case1.co.uk",
    year: "2026",
    period: "October 2026 – Present",
    engagement: "Commercial client project",
    location: "United Kingdom · Remote",
    role: "Full-stack Developer",
    summary:
      "A bespoke-crate workshop's whole system: a 3D website, customer accounts, and a backoffice for quotes, orders, production and costs.",
    cardOutcome:
      "A request from the website becomes a quote, an order, a production job and an invoice in one system, without being retyped.",
    about: [
      "CASE1 is a UK workshop that builds made-to-measure wooden crates, with fitted foam lining, for antiques, furniture and art. It began as a single-page website with a quote form that arrived by email. It is now the system behind the work, from the first enquiry to the finished crate.",
      "Customers sign in on case1.co.uk to request quotes, place orders and find their invoices. Staff work in a separate backoffice with two areas: admins handle quotes, companies, orders, invoices, materials, labour and reports, while the workshop sees the production list, job details and cutting plans.",
      "The public site still opens with the crate I modelled in code with Three.js, which takes itself apart as you scroll to show how a piece is protected.",
    ],
    contribution: [
      { label: "Quote to invoice", detail: "Built the full path from website enquiry to priced proposal, customer checkout, order and PDF invoice, with collection or delivery, a bookable calendar and delivery priced by driving distance." },
      { label: "Production and labour", detail: "Gave the workshop its own area with job statuses, holds and a printable job pack. Cutting lists plan how each crate's panels fit on plywood sheets and battens, and days worked are recorded on a calendar and shared across that day's orders." },
      { label: "Materials, costs and reports", detail: "Added purchases, stock counts and recorded material use, which give approximate stock and low-stock warnings, and combined them with labour and direct costs to show profit per order, with reports and CSV export." },
      { label: "3D website", detail: "Modelled every board, batten, screw and foam block in Three.js from one dimension spec. Profiling took desktop Lighthouse from 73–86 to 99 and draw calls from about 400 to 110 a frame, with pre-rendered stills for phones that can't keep up." },
    ],
    caseStudy: {
      challenge:
        "A made-to-measure product has no fixed price list, and every order touches sales, the workshop and the accounts. The system had to give all three the same facts, while customers see only their own company's data and the workshop never sees costs.",
      decisions: [
        "One monorepo holds the website, the backoffice and a Strapi API, with shared packages for statuses, pricing, login, and email and PDF templates, so a rule is written once and every app follows it.",
        "A single table defines which status can follow which, and who may change it. The API refuses anything else, and the apps show only the buttons that table allows.",
        "Prices are frozen on an order when it is placed, so later changes to materials or settings never alter an agreed price. Double clicks and retries can't create a second order.",
        "If saving a website enquiry fails, it is still emailed to the team and marked as not saved, so no request is lost.",
      ],
      quality: [
        "Around 430 unit, API and browser tests cover pricing, cutting, permissions, orders, invoices and costs, including full journeys against a real PostgreSQL database.",
        "Every release is linted, tested and booted from its packaged build before it deploys, and a \"How it works\" page in the backoffice explains the rules to staff beside their current test results.",
      ],
      outcome:
        "The website, customer accounts and backoffice are deployed as one platform. An enquiry no longer stops at an inbox: it can be priced, approved, made, costed and invoiced in the same place.",
    },
    sourceAccess: {
      visibility: "private",
      note: "Client source code and the backoffice are private. I can demonstrate the public site and walk through the architecture, production workflow and 3D scene in a technical session.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Strapi 5",
      "PostgreSQL",
      "Material UI",
      "Three.js / React Three Fiber",
      "Tailwind CSS v4",
      "Zod",
      "PDFKit",
      "npm Workspaces",
      "Nodemailer",
      "Cloudflare Turnstile",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "PM2 / NGINX",
    ],
    accent: "lilac",
  },
  {
    slug: "lobasoft-enterprise-platform",
    name: "Lobasoft Enterprise Platform",
    domain: "Private commercial platform",
    year: "2024",
    period: "March 2024 – Present",
    engagement: "Commercial product development",
    location: "Vilnius, Lithuania · Hybrid",
    role: "Front-end Engineer",
    summary:
      "A 35-app enterprise platform for ERP, financials, payroll, HR and audit workflows.",
    cardOutcome:
      "New resources reuse established forms, tables and actions while specialised workflows extend the same foundation.",
    about: [
      "Lobasoft is a large enterprise software ecosystem composed of 35 React applications and 12 shared packages. Its products support data-heavy operational workflows across finance, accounting, payroll, HR, audit, document management and employee self-service.",
      "The front-end is organised as a Turborepo monorepo with reusable UI, form, data, document and domain packages. A config-driven architecture turns resource definitions into consistent forms, lists, filters, actions and detail views while still supporting specialised product workflows.",
    ],
    contribution: [
      { label: "Scope", detail: "As the sole front-end engineer, I own delivery from established OData/REST contracts to production workflows across accounting, payroll, HR and audit." },
      { label: "Platform foundation", detail: "Built and maintain 12 shared packages and a config-driven resource layer that produces consistent forms, tables, filters, actions and detail views across 35 applications." },
      { label: "Specialised workflows", detail: "Delivered purchase/sales orders and invoice approval, employee document submission with qualified and non-qualified e-signing, and time-tracking, with React PDF output for invoices, orders and HR processes and React Email notifications tied to workflow state." },
    ],
    caseStudy: {
      challenge:
        "As the sole front-end engineer, I had to modernise data-heavy workflows across 35 applications without fragmenting interaction patterns or breaking established OData and REST contracts.",
      decisions: [
        "Recurring resource behaviour moved into shared packages, so applications describe their domain instead of reimplementing forms and tables.",
        "Document, signing and financial workflows each got a screen built for their own needs, rather than being squeezed into one generic model.",
      ],
      quality: [
        "Strict typing, package boundaries and targeted Turborepo builds surface the blast radius of a shared-package change before it ships.",
        "Playwright smoke coverage runs across all 35 applications, with targeted specs for two-factor authentication, master-data flows, deep links and form field requests.",
      ],
      outcome:
        "A new resource adopts established forms, tables and actions through configuration alone. Specialised financial and document workflows extend the same shared foundation rather than reimplementing it.",
    },
    sourceAccess: {
      visibility: "private",
      note: "Commercial source code is confidential. I can provide an architecture walkthrough and discuss selected implementation decisions where client agreements allow.",
    },
    stack: [
      "React 18",
      "TypeScript",
      "Material UI",
      "React PDF",
      "React Email",
      "Vite",
      "Turborepo",
      "React Hook Form",
      "OData / REST APIs",
      "Playwright",
    ],
    accent: "sage",
  },
  {
    slug: "deliver1",
    name: "Deliver1",
    domain: "deliver1.co.uk",
    url: "https://deliver1.co.uk",
    year: "2024",
    period: "March 2024 – Present",
    engagement: "Commercial client project",
    location: "United Kingdom · Remote",
    role: "Full-stack Developer",
    summary:
      "An international-removals platform with instant quotes and multi-step booking across road, sea and air.",
    cardOutcome:
      "Customers move from quotation and booking into tracked support, while staff manage ownership and resolution in one workspace.",
    about: [
      "Deliver1 turns a complex international-moving service into a clear digital journey. Visitors can understand available transport options, request an estimate and progress through structured relocation workflows.",
      "The product is a three-part system: a customer-facing Next.js experience, a Node.js/Strapi API for content and operational data, and a dedicated support portal for customers and staff. I develop across all three, modernising a live conversion journey while building the backend workflows and support tooling around it.",
    ],
    contribution: [
      { label: "Customer journey", detail: "Rebuilt the customer-facing Next.js architecture and developed instant-quote, inventory and multi-step booking journeys with step-specific validation." },
      { label: "Backend, payments and verification", detail: "Extended Strapi with issue/update models, public and internal endpoints and tracking tokens, and integrated Stripe deposits and Firebase phone verification behind server-owned routes with explicit retry and failure states." },
      { label: "Support portal", detail: "Built a separate portal for customer reporting, tracking, evidence uploads and threaded conversations, plus staff assignment and reply workflows — protected throughout by Turnstile, upload allow-lists, rate limits and repeat-submission checks." },
    ],
    caseStudy: {
      challenge:
        "A live, conversion-focused moving journey needed the operational backbone to carry a customer issue all the way from public submission through staff ownership, conversation and resolution — without a rebuild that risked the conversion path itself.",
      decisions: [
        "The customer journey, API and support workspace stay separate, with business data and the logic that sends notifications living in the backend.",
        "Quotation and booking split into independently validated steps, each with its own schema, so a user never sees a validation error from a stage they haven't reached yet.",
        "Support is modelled as issues and threaded updates — public replies separated from internal notes — and tracking links stand in for customer accounts.",
      ],
      quality: [
        "Payment, verification, upload and email failures stay actionable and never discard work that already saved successfully.",
        "Shared rate-limit state, security events and a repeatable deployment pipeline cover all three services.",
      ],
      outcome:
        "Customers move through quotation, booking and post-booking support in one coherent service, and staff get an auditable workspace for ownership and resolution — each of the three surfaces can now evolve on its own timeline.",
    },
    sourceAccess: {
      visibility: "private",
      note: "Client source code is private. I can discuss the architecture and demonstrate public workflows; repository access requires the client's permission.",
    },
    stack: [
      "Next.js 15 / 16",
      "React 18 / 19",
      "TypeScript",
      "Strapi",
      "Material UI",
      "Emotion",
      "React Hook Form",
      "Yup",
      "SWR",
      "Node.js",
      "Stripe",
      "PostgreSQL",
      "Firebase",
      "Nodemailer",
      "Cloudflare Turnstile",
      "Upstash Redis",
      "GitHub Actions",
      "PM2 / NGINX",
    ],
    accent: "blue",
  },
  {
    slug: "opklinika",
    name: "Ortopedijos Paslaugų Klinika & MOCC",
    domain: "opklinika.lt",
    url: "https://www.opklinika.lt",
    secondarySite: { domain: "mocc.lt", url: "https://www.mocc.lt" },
    year: "2023",
    period: "March 2023 – Present",
    engagement: "Commercial client project",
    location: "Vilnius, Lithuania",
    role: "Full-stack Developer",
    summary:
      "Two orthopaedic brands on one codebase: a clinic and its 3D-printing partner, sharing a product catalogue and one CMS.",
    cardOutcome:
      "One managed catalogue supplies two websites and a printable PDF, while each brand keeps its own identity and search presence.",
    about: [
      "Ortopedijos Paslaugų Klinika makes and fits prostheses, orthoses, insoles and orthopaedic footwear in Vilnius. Its partner MOCC (Medicinos centras) handles 3D scanning, design and printing. They share products and a location, but they are separate companies with different things to say.",
      "I redesigned the clinic's website and then brought mocc.lt onto the same Next.js code. Both sites read from one Strapi backend, where staff manage products, diagnoses, services, prices and articles, and choose which site a service or article appears on.",
    ],
    contribution: [
      { label: "Two brands, one codebase", detail: "Built a brand layer that sets the logo, copy, contacts, navigation, company details and structured data for each site at build time, so opklinika.lt and mocc.lt share every component and fix." },
      { label: "PDF catalogue", detail: "Rebuilt the printable catalogue with React PDF from live CMS data. Long diagnosis tables no longer overlap across pages, and the file went from 9.9 MB to 0.77 MB." },
      { label: "Redesign and content", detail: "Redesigned the home, catalogue, product and service pages, and added articles, a full-screen product image viewer and lighter images." },
      { label: "Enquiries", detail: "Built one contact flow for questions and visit requests on both sites, with branded emails, a honeypot, rate limiting and a filter that holds back suspected scam messages." },
    ],
    caseStudy: {
      challenge:
        "Two companies needed distinct websites without two codebases to maintain or two copies of the same catalogue competing in search, and the content had to stay clear to patients and editable by staff who aren't developers.",
      decisions: [
        "Everything that differs between the brands lives in one typed configuration, and each site is built and run separately from the same code.",
        "Pages that exist on both sites name opklinika.lt as the original for search engines, while pages unique to MOCC stand on their own.",
        "The catalogue PDF is rendered once per deploy and then served from cache, so visitors don't wait for it to be generated.",
        "Enquiries are saved before any email goes out. Suspected scams are kept for staff to review but don't reach the inbox.",
      ],
      quality: [
        "Tests cover the brand settings, search addresses, catalogue table splitting, the contact form, spam checks and email templates.",
        "New versions are built beside the running site and switched over only when the build succeeds. A failed MOCC build never affects the clinic's site.",
      ],
      outcome:
        "Both sites are live from one codebase. Staff maintain one catalogue, and patients see the same product information on either website and in print.",
    },
    sourceAccess: {
      visibility: "private",
      note: "Client source code is private. I can demonstrate both public sites and explain the multi-brand setup, React PDF and Strapi architecture in a technical walkthrough.",
    },
    stack: [
      "Next.js 15",
      "React 18",
      "TypeScript",
      "Strapi",
      "Material UI",
      "React PDF",
      "PostgreSQL",
      "React Hook Form / Yup",
      "Nodemailer",
      "Vitest",
      "Emotion",
      "Node.js",
      "React Testing Library",
      "GitHub Actions",
      "PM2 / NGINX",
    ],
    accent: "rose",
  },
  {
    slug: "toolkit",
    name: "Toolkit",
    domain: "toolkit.zajenckauskas.lt",
    url: "https://toolkit.zajenckauskas.lt",
    repository: "https://github.com/dzajenckauskas/toolkit",
    year: "2026",
    period: "2026 – Present",
    engagement: "Open-source project",
    location: "Independent · Remote",
    role: "Creator & Maintainer",
    summary:
      "An open-source hub of 49 privacy-conscious browser tools for image, text, developer, design, PDF and accessibility work.",
    cardOutcome:
      "New tools follow one documented path, and users can inspect the privacy model and implementation in public source.",
    about: [
      "I built Toolkit because small everyday tasks should not require uploads or ad-heavy services. It brings focused utilities into one searchable, keyboard-driven interface with no account or paywall.",
      "The documented exception is the accessibility checker, which sends a public URL to an isolated, localhost-only Playwright and axe-core runner. The product is organised as a Turborepo monorepo, and a typed registry drives discovery, navigation, the command palette, sitemap and per-tool metadata from one source of truth.",
    ],
    contribution: [
      { label: "Architecture", detail: "Designed a Turborepo workspace that separates the Next.js shell, design system, framework-independent tool logic and registry." },
      { label: "Tool catalogue", detail: "Implemented the tool catalogue on Canvas, Web Crypto, fflate, markdown-it and QR generation, keeping conversion, parsing and file-processing logic outside React so it's directly testable." },
      { label: "Discovery system", detail: "Built one registry for the catalogue, command palette, navigation, sitemap and metadata, plus an Emotion design system shared across the interfaces." },
      { label: "Privacy boundary", detail: "Isolated the accessibility checker in a token-authenticated, localhost-only Playwright/axe-core service while keeping ordinary file processing on-device." },
      { label: "AI-assisted delivery", detail: "I use the repository as a public example of issue-driven engineering with Codex and Claude, backed by ADRs, review and CI gates." },
    ],
    caseStudy: {
      challenge:
        "Dozens of small tools tend to accumulate inconsistent interfaces, duplicated logic and unnecessary upload risk — and the one tool that genuinely needs a server (the accessibility checker) still has to fit that same trust model.",
      decisions: [
        "Pure tool logic sits apart from its Next.js presentation, and the registry is the single source of truth for discovery and metadata.",
        "Workspace packages won over runtime micro-frontends, since individual tools don't need independent deployment.",
        "Local processing is the default; only the accessibility audit crosses the network, and it's confined behind a narrow authenticated service.",
      ],
      quality: [
        "73 Vitest and Playwright files cover tool logic, safety boundaries and browser behaviour.",
        "Formatting, lint, type, test and production-build gates help keep main deployable.",
      ],
      outcome:
        "New tools follow one documented delivery path, and because the source is public, the privacy model isn't a claim you have to take on trust — it's readable.",
    },
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Turborepo",
      "Emotion",
      "Canvas API",
      "Web Crypto",
      "fflate",
      "axe-core",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "PM2",
      "NGINX",
    ],
    accent: "sand",
  },
  {
    slug: "noreikis",
    name: "Noreikis",
    domain: "noreikis.com",
    url: "https://www.noreikis.com",
    year: "2023",
    period: "December 2023 – Present",
    engagement: "Commercial client project",
    location: "Lithuania · Remote",
    role: "Full-stack Developer",
    summary:
      "A real estate broker's website, rebuilt around personal trust and a four-step property valuation request.",
    cardOutcome:
      "Sellers can request a valuation in four short steps, and the broker receives the property details needed to follow up.",
    about: [
      "Ernestas Noreikis is a real estate broker working in Vilnius, Kaunas and Palanga. The website introduces the broker, explains the services, publishes market articles and turns visitors into valuation requests.",
      "I built the first version in 2023 and rebuilt it in 2026 with a new design and a much smaller front end. Property listings moved out, because the broker already keeps them on Aruodas.lt, so the site now concentrates on what a listings portal can't do: showing who you would be working with.",
    ],
    contribution: [
      { label: "Rebuild", detail: "Moved the site from Material UI and the Pages Router to Next.js 16, server components and Tailwind CSS 4, with no UI framework. Only the interactive parts, such as the forms and mobile menu, ship JavaScript of their own." },
      { label: "Valuation request", detail: "Designed a four-step form that changes with the property: flats, houses and land each ask for different details, and only the property type, location and contact details are required." },
      { label: "Performance", detail: "Cut the site's image files from 24 MB to 1.2 MB, then reduced the home page's first-screen images from 372 KB to 78 KB on phones and from 1,070 KB to 219 KB on desktop." },
      { label: "Backend and leads", detail: "Maintain the Strapi backend behind the content and forms. Enquiries are stored, then sent to the broker as branded emails that can be answered directly." },
    ],
    caseStudy: {
      challenge:
        "The old site split attention between a personal brand and a listings section that duplicated a portal. The rebuild had to refocus it without losing its existing search presence or the content already in the CMS.",
      decisions: [
        "Existing addresses stayed the same, and the retired listing pages redirect permanently instead of returning errors.",
        "Pages are pre-rendered and refreshed in the background, with an endpoint Strapi can call to update the site as soon as something is published. If the CMS is down, visitors keep getting the last good page.",
        "Forms post to the site's own server, which checks for spam before passing them on. Strapi can then refuse anything sent to it directly.",
      ],
      quality: [
        "Images are resized for where they appear and warmed up after each deploy, so the first visitor doesn't wait for them to be converted.",
        "Every push is linted and built before it deploys, and a deploy stops if the CMS isn't responding, leaving the current site running.",
      ],
      outcome:
        "The rebuilt site is live with a clear path from meeting the broker to asking for a valuation, and articles, reviews and FAQs can still be updated without a developer.",
    },
    sourceAccess: {
      visibility: "private",
      note: "Client source code is private. I can walk through the rebuild, the valuation form and the caching setup without exposing client content or credentials.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Strapi",
      "PostgreSQL",
      "Node.js",
      "Nodemailer",
      "GitHub Actions",
      "PM2 / NGINX",
    ],
    accent: "blue",
  },
  /* Tezaurus is hidden for now.
  {
    slug: "tezaurus",
    name: "Tezaurus",
    domain: "tezaurus.lt",
    url: "https://tezaurus.lt",
    year: "2024",
    period: "2024 – Present",
    engagement: "Commercial product development",
    location: "Vilnius, Lithuania · Hybrid",
    role: "Front-end Engineer",
    summary:
      "A multilingual self-service platform for an audit group — three branded sites from one codebase.",
    cardOutcome:
      "One front-end architecture carries customers across three brands from discovery through account, order, documents and payment.",
    about: [
      "Tezaurus is the web platform of UAB „Tezaurus auditas“, a Lithuanian audit, accounting and payroll group with more than three decades of practice. Beyond presenting services and generating leads, the platform lets clients register, subscribe to services, place orders and settle payments in authenticated self-service flows.",
      "The codebase is white-label by design: a single Next.js application powers tezaurus.lt and two sibling brands, with theming, analytics, push notifications and social integrations resolved per brand at build time. An in-house headless CMS owns editable content and exposes it through a typed Apollo GraphQL layer, while commerce and account state remain application concerns.",
    ],
    contribution: [
      { label: "Multi-brand front end", detail: "I lead the Lithuanian/English Next.js front end across three brands, resolving brand-specific themes, analytics and integrations from configuration so shared components never branch on the company they render." },
      { label: "Identity and forms", detail: "Delivered registration, account recovery and Dokobit e-identity sign-in, plus validated account, lead and checkout journeys." },
      { label: "Commerce and documents", detail: "Implemented subscriptions and orders with coupons, Braintree and invoice settlement, with React PDF documents and React Email messages matched to order state." },
    ],
    caseStudy: {
      challenge:
        "Three brands need to share one maintainable application, yet still weave multilingual marketing content, authentication, subscriptions, documents and payments into a single continuous self-service journey.",
      decisions: [
        "Brand identity resolves at build time, so shared components stay ignorant of which company they're rendering for.",
        "Editorial content lives in the CMS; authentication, commerce state and payments stay application concerns rather than bleeding into content.",
        "Checkout is modelled as explicit stages, letting card and invoice settlement share one customer journey despite completing differently.",
      ],
      quality: [
        "Payment stages line up with documents and transactional email, so the interface and the customer's inbox describe the same state.",
        "Clean routing, structured metadata and image optimisation keep the multilingual surface discoverable and fast.",
      ],
      outcome:
        "One front-end architecture carries three branded businesses. A customer can go from service discovery to identity, subscription, order, document and payment without ever leaving the product.",
    },
    sourceAccess: {
      visibility: "private",
      note: "Commercial source code is confidential. I can walk through the white-label architecture and selected checkout and account flows where client agreements allow.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Material UI",
      "Emotion",
      "next-intl",
      "Apollo GraphQL",
      "next-auth",
      "React Hook Form",
      "Yup",
      "Redux Toolkit",
      "MySQL",
      "Braintree",
      "React PDF",
      "React Email",
    ],
    accent: "blue",
  },
  */
  {
    slug: "muses-fly-tying-market",
    name: "Musės — Fly Tying Market",
    domain: "muses.lt",
    url: "https://muses.lt",
    year: "2025",
    period: "October 2025 – Present",
    engagement: "Independent product",
    location: "Remote",
    role: "Full-stack Engineer",
    summary:
      "A specialist fly-tying marketplace connecting a customer storefront with seller, support and administration workflows.",
    cardOutcome:
      "Five role-specific applications share payment, stock and seller-accounting rules without duplicating transactional logic.",
    about: [
      "Fly fishing is one of my own interests, so I built Musės around the specific needs of fly tiers and specialist buyers. Customer shopping, seller operations, support and internal administration are delivered through dedicated applications with a shared technical foundation.",
      "The platform is an npm-workspaces monorepo spanning five applications and six shared packages. A Node.js/Strapi 5 API and PostgreSQL data model sit behind role-specific Next.js surfaces, while domain types, authentication, forms, internationalisation, themes and back-office patterns evolve through versioned shared packages.",
      "The storefront is live and taking real seller applications, but it's still early: the catalogue and seller base are growing rather than at full scale, so the architecture below is proven in production, not yet under production-scale load.",
    ],
    contribution: [
      { label: "Marketplace foundation", detail: "Architected five applications—a storefront, seller, support and administration workspaces plus a Strapi 5 API—and six packages for shared domain and UI concerns." },
      { label: "Transactional integrity", detail: "Built Stripe and inventory services so a retried payment or a webhook delivered twice can never double-charge a customer or double-count stock, and modelled seller wallets as a running transaction history with payout, statement, reconciliation and dispute workflows." },
      { label: "Access, quality and operations", detail: "Added OTP/2FA and Turnstile-protected, Redis-throttled support forms; covered core domain and cross-role journeys with Vitest and Playwright; deployed all five services behind NGINX and PM2." },
    ],
    caseStudy: {
      challenge:
        "A multi-seller marketplace needs its role-specific applications to evolve independently, without ever letting that independence weaken the transactional integrity of payments, stock or seller balances.",
      decisions: [
        "Applications split by user role; authentication, domain types, forms, localisation and visual foundations stay centralised.",
        "Payment and fulfilment steps are written so re-running them causes no harm, and seller balances are calculated from the full transaction history rather than stored as a single number that gets overwritten.",
        "Rate limits, repeat-submission checks and valid-state transitions live inside the applications instead of being left to edge bot detection alone.",
      ],
      quality: [
        "Vitest checks that the transaction history stays correct through webhook replays and outages; Playwright exercises the high-value cross-role journeys.",
        "Worker metrics, automatic stock restoration and contextual failure messages are in place for support and finance users.",
      ],
      outcome:
        "The marketplace is live and onboarding its first sellers. Storefront, seller, support and administration users already get workflows shaped to their roles, and the shared contracts and the ledger's built-in checks are built to hold as the catalogue and transaction volume grow — the open question now is real usage at scale, not the architecture.",
    },
    sourceAccess: {
      visibility: "private",
      note: "The product repository is private. A guided walkthrough or focused, sanitised code sample can be shared for a relevant technical review.",
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Node.js",
      "Strapi 5",
      "PostgreSQL",
      "Material UI",
      "React Hook Form / Yup",
      "Zustand",
      "Stripe",
      "Nodemailer",
      "Cloudflare Turnstile",
      "Upstash Redis",
      "Tiptap",
      "Vitest",
      "Playwright",
      "npm Workspaces",
      "PM2 / NGINX",
    ],
    accent: "lilac",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
