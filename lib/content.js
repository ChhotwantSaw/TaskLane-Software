// Edit all site copy here. Replace the [placeholders].
// Keep only the services you can actually deliver: delete any item or whole group.
export const brand = "Stellar Solution";
export const email = "contact@stellarsolution.in";
// Phone number shown across the site. Set SITE_PHONE in the environment
// (digits may be spaced for display, e.g. "+91 89204 97324"); the tel: link and the
// WhatsApp number are derived from it. The value below is only a fallback for local dev.
export const phone = process.env.SITE_PHONE || "+91 89204 97324";
export const phoneHref = `tel:+${phone.replace(/\D/g, "")}`;

export const serviceGroups = [
  {
    id: "software", title: "Custom software",
    text: "The web apps, integrations and dashboards your team runs on, built on a solid backend.",
    items: [
      { title: "Business websites", text: "Fast, search-friendly websites that explain what you do and turn visitors into enquiries." },
      { title: "Web apps and portals", text: "Customer portals, admin panels and workflow apps your staff and clients use every day." },
      { title: "Internal tools and dashboards", text: "Replace spreadsheets and manual tracking with tools that show what is happening in your business." },
      { title: "Integrations and APIs", text: "Connect your accounting, CRM, ERP, payment and messaging tools so data moves without retyping." },
      { title: "SaaS and e-commerce", text: "Subscription products and online stores with payments, accounts and reporting." },
      { title: "Cloud, testing and maintenance", text: "Hosting, deployment, backups and security basics, plus upkeep and modernizing older systems." },
    ],
  },
  {
    id: "automation", title: "Automation and AI",
    text: "Assistants, agents and workflows that take repetitive work off your team, added where they save the most time.",
    items: [
      { title: "AI automation audit", text: "We map your workflows and hand you a costed roadmap with the best automations to build first." },
      { title: "Knowledge assistants", text: "Chatbots that answer from your own documents, with sources shown and a handoff to a human." },
      { title: "Workflow and document automation", text: "Invoices, forms, emails and approvals handled automatically, with human review where it matters." },
      { title: "WhatsApp, web and voice agents", text: "Assistants that answer enquiries, qualify leads and book appointments, day or night." },
      { title: "Lead and sales agents", text: "Capture leads, follow up, and save every conversation to your CRM or sheet." },
      { title: "Custom AI models", text: "Compact models fine-tuned on your data and hosted privately, when simpler methods are not enough." },
    ],
  },
  {
    id: "optimization", title: "Optimization and data",
    text: "Better plans and clearer numbers, using mathematical optimization and reporting.",
    items: [
      { title: "Scheduling and shift planning", text: "Rosters and timetables that respect your rules and cut overtime and gaps." },
      { title: "Routing and logistics", text: "Delivery and pickup plans that reduce distance, time and cost." },
      { title: "Production and inventory planning", text: "Decide what to make, buy and stock within your capacity and budget." },
      { title: "Reporting dashboards", text: "Daily and weekly numbers delivered to your inbox or a live dashboard." },
      { title: "Data cleanup and automation", text: "Turn messy spreadsheets into clean, reliable data that updates itself." },
    ],
  },
];

// Ready-made solutions for specific industries, shown on the homepage.
// To add a new industry (for example clinics or real estate), build its page first,
// then add one entry here. The homepage section updates by itself.
export const industries = [
  {
    id: "schools",
    icon: "school",
    title: "Schools and preschools",
    text: "More admissions and parents' trust with a modern school website, online fee payments and WhatsApp.",
    menuText: "Websites, online fees and WhatsApp for schools",
    points: ["Admission enquiry form", "Online fee payment by UPI", "Notices, gallery and events"],
    href: "/schools",
    cta: "See the school offer",
  },
  // { id: "clinics", icon: "plus", title: "Clinics and hospitals", text: "...", points: [...], href: "/clinics", cta: "See the clinic offer" },
  // { id: "real-estate", icon: "pin", title: "Real estate", text: "...", points: [...], href: "/real-estate", cta: "See the real estate offer" },
];
export const industriesIntro = {
  title: "Solutions for your industry",
  text: "Ready-made packages built around how your kind of business works, so you go live faster.",
  moreTitle: "More industries on the way",
  moreText: "Run a different kind of business? We build for it too. Tell us what you need.",
};

export const growth = [
  { title: "Start with the problem", text: "Often a web app, a portal or an integration that removes manual work. No AI needed if it is not the right tool." },
  { title: "Connect and automate", text: "Link your systems and automate the routine steps, so your data is clean and in one place." },
  { title: "Add AI and optimization where it pays", text: "Assistants, agents and planning tools work best on top of solid software. We add them where they save real time or money." },
];

export const engineering = [
  { title: "Automated tests", text: "Core features are tested, so updates do not break what already works." },
  { title: "Documentation and handover", text: "API docs, setup notes and a walkthrough session, so you are never locked in." },
  { title: "Deployment pipeline", text: "Repeatable releases to your hosting, with a rollback plan." },
  { title: "Security basics", text: "Role-based access, secrets kept out of code, encrypted connections and regular backups." },
  { title: "Monitoring and logs", text: "We see errors before you do, and every action can be traced." },
  { title: "Maintenance plans", text: "Monthly upkeep, fixes and small improvements after launch." },
];

export const stack = ["React", "Node.js", "Spring Boot", "Python", "FastAPI", "PostgreSQL", "LangChain", "LangGraph", "ChromaDB", "QLoRA", "Optimization solvers"];

// Each demo pairs a common problem with what the tool does. Previews use sample data.
// Add a video URL to show a recording instead of the preview.
// featured: true = shown on the homepage; the others open with "See more demos".
export const demos = [
  { tag: "Software", preview: "dashboard", title: "Operations dashboard",
    problem: "Orders are tracked across WhatsApp, Excel and phone calls, so nobody knows which ones are late.",
    text: "Every order, its status and what is overdue in one live admin panel.", video: "" },
  { featured: true, tag: "Software", preview: "integration", title: "Systems integration",
    problem: "Staff re-type every website order into Tally and the stock sheet, and mistakes slip through.",
    text: "Orders flow from the website into accounting and inventory automatically, with a log of every sync.", video: "" },
  { tag: "Software", preview: "portal", title: "Client portal",
    problem: "Clients keep calling to ask for status updates and copies of invoices.",
    text: "Customers log in to track their requests, download files and see what is paid or due.", video: "" },
  { featured: true, tag: "AI", preview: "docqa", title: "Document Q&A assistant",
    problem: "Answering one question means digging through long policy PDFs.",
    text: "Ask in plain language and get an answer with the exact page it came from.", video: "" },
  { tag: "AI", preview: "extraction", title: "Invoice processing",
    problem: "Someone types hundreds of vendor invoices into a spreadsheet by hand each month.",
    text: "Reads each invoice, checks GSTIN and PO numbers, flags mismatches and saves the rest.", video: "" },
  { featured: true, tag: "Optimization", preview: "scheduler", title: "Shift scheduler",
    problem: "Weekly rosters are built by hand, leaving gaps and unplanned overtime.",
    text: "Enter staff, leave and coverage rules, and get a roster that covers every shift.", video: "" },
];

export const commitments = [
  { title: "Free mini-test", text: "Send a small sample of your data, documents or a workflow. In 3 working days you see a working proof on your own material." },
  { title: "Pilot with a success measure", text: "A short paid pilot with a target agreed in writing. If it misses the target, you do not pay for the next phase." },
  { title: "Quality you can verify", text: "Tested code, and for AI: source citations, an assistant that says \"I don't know\" instead of guessing, and an evaluation report on your data." },
  { title: "You own everything", text: "Code, workflows, prompts, accounts and data are yours, with documentation and a handover session. No lock-in." },
  { title: "Privacy first", text: "NDA before any data is shared, a clear data handling note, and private deployment for sensitive information." },
  { title: "Honest by default", text: "We tell you if software, AI or neither is the right fit, and we do not claim results we cannot show." },
];

export const steps = [
  { title: "Discovery call", text: "30 minutes on your goals, tools and where time or leads are lost. Free." },
  { title: "Audit and roadmap", text: "We map your workflows and give you a costed plan with the best things to build first." },
  { title: "Fixed-price build", text: "Clear scope and milestones, with a demo every 1 to 2 weeks." },
  { title: "Launch and handover", text: "Deployment, documentation and team training. Accounts in your name." },
  { title: "Care and growth", text: "Optional monthly plan to maintain, tune and add to what we built." },
];

export const faqs = [
  { q: "What does Stellar Solution do?", a: "Stellar Solution is a software, automation and AI company based in India. We build web apps, client portals, system integrations and dashboards for operations-heavy businesses, then add AI assistants, workflow automation and optimization such as scheduling and routing where they save time or money." },
  { q: "Do you only build AI?", a: "No. Much of what we build is ordinary software: web apps, portals, integrations and dashboards. We recommend AI or optimization only where they clearly help, and we will say so if you do not need them." },
  { q: "How much does a project cost?", a: "Every project has a fixed price agreed before we build, after a short audit. It depends on the features, systems and data involved. On a free call we can give you a realistic range." },
  { q: "How long until it is live?", a: "Most projects take [2 to 8] weeks, delivered in stages with a working demo along the way." },
  { q: "Who owns the code and the accounts?", a: "You do. Code, hosting and AI provider accounts are set up in your company's name." },
  { q: "What if the AI does not know an answer?", a: "It says so and hands the conversation to your team with a summary. Those questions are logged so the missing answers can be added." },
  { q: "Is my data safe?", a: "We sign an NDA first, tell you which providers process your data, and can deploy privately when information is sensitive." },
];
