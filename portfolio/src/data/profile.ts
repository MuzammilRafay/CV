import type { Profile } from './types'

/**
 * SINGLE SOURCE OF TRUTH.
 * The portfolio (/) and the print resume (/resume/) both render from this file.
 * Edit here only. Items marked CONFIRM need verification before publishing.
 */
export const profile: Profile = {
  name: 'Muhammad Muzammil',
  headline: 'Senior Software Engineer | Full Stack & AI Engineering',
  location: 'Karachi, Pakistan',
  availability: 'Open to remote roles',
  phone: { display: '+92 340 2322260', href: 'tel:+923402322260' },
  email: 'muzammil.rafay@gmail.com',
  linkedin: {
    label: 'linkedin.com/in/muzammil-mustaqeem-b89b39150',
    href: 'https://www.linkedin.com/in/muzammil-mustaqeem-b89b39150/',
  },
  github: { label: 'github.com/MuzammilRafay', href: 'https://github.com/MuzammilRafay' },

  summary:
    'Senior Software Engineer with 8+ years of experience building enterprise web platforms across fintech, fleet telematics, e-commerce integrations and ERP. Combines full stack delivery (React, TypeScript, Node.js/NestJS, Python/FastAPI, PostgreSQL) with software architecture ownership, technical leadership and hands-on AI engineering: RAG, semantic search with Qdrant, MCP integration and n8n agent workflows. Experienced in international remote teams and in designing secure, role-based, well-tested business applications.',
  heroSummary:
    'I design and build enterprise platforms end to end, from React interfaces to FastAPI and NestJS services and PostgreSQL, and I apply the same engineering discipline to AI systems: RAG pipelines, semantic search and MCP-connected agent workflows.',
  heroPanel: [
    { label: 'Experience', value: '8+ years building enterprise ERP, fintech, fleet telematics and e-commerce platforms' },
    { label: 'Core stack', value: 'React, TypeScript, FastAPI, NestJS, PostgreSQL' },
    { label: 'AI engineering', value: 'RAG, Qdrant, MCP servers, n8n agent workflows' },
    { label: 'Leadership', value: 'Led fintech portal architecture at SimpliFi; led React development at Koderlabs' },
  ],
  practice: [
    { title: 'Full stack engineering', detail: 'React and TypeScript interfaces through FastAPI, NestJS and Laravel services to PostgreSQL.' },
    { title: 'AI and agentic engineering', detail: 'RAG with Qdrant, MCP servers, n8n automation, LangChain and LangGraph.' },
    { title: 'Enterprise architecture', detail: 'Layered services, server-side RBAC, audit trails and migration-safe schema delivery.' },
    { title: 'SaaS and ERP platforms', detail: 'Manufacturing ERP, fintech portal, e-signature and learning management platforms.' },
    { title: 'Technical leadership', detail: 'Led SimpliFi portal architecture and React delivery at Koderlabs.' },
    { title: 'API and system integration', detail: 'Shopify, Magento, WordPress, eBay, UPS and FedEx, with webhooks and Swagger-documented APIs.' },
  ],
  // Phone numbers on public pages invite spam. Web hides it by default; CVs conventionally include it.
  privacy: { phoneOnWeb: false, phoneOnResume: true },

  skills: [
    { category: 'AI Engineering', items: ['LLM APIs', 'Generative AI', 'RAG', 'Semantic search', 'AI agents / agentic workflows', 'MCP servers', 'LangChain', 'LangGraph', 'Qdrant', 'n8n'] },
    { category: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Ant Design', 'React Native', 'Reusable component design', 'Localization (EN/IT)'] },
    { category: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'NestJS', 'Laravel (PHP)', 'REST APIs', 'Swagger / OpenAPI', 'Webhooks', 'Third-party & carrier integrations', 'Firebase auth', 'Payment gateways'] },
    { category: 'Databases', items: ['PostgreSQL', 'SQLAlchemy', 'Alembic migrations'] },
    { category: 'Software Architecture', items: ['Full stack system design', 'Layered services (routes / services / repositories)', 'Enterprise integrations', 'Role-based workflow design', 'Inventory & data synchronization'] },
    { category: 'DevOps', items: ['Docker', 'Docker Compose', 'CI schema & migration validation', 'Containerized deployment (Coolify)', 'Health & readiness endpoints'] },
    { category: 'Security', items: ['JWT authentication', 'RBAC', 'Input validation', 'Audit trails', 'Financial data masking'] },
    { category: 'Testing', items: ['Cypress end-to-end', 'API & permission tests', 'Migration & schema-drift tests'] },
  ],

  experience: [
    {
      title: 'Senior Software Engineer', company: 'SIPLI FLEET S.r.l.', context: 'Italy (Remote)', period: 'May 2025 - Present',
      focus: 'Fleet management and telematics platform',
      bullets: [
        'Deliver fleet management and telematics features with React and TypeScript as part of an international, remote engineering team.',
        'Built tachograph workflows covering manual and scheduled downloads, driver activity filtering, device information and download logs.',
        'Implemented fuel receipt management: CRUD workflows, CSV import with validation, filtering and integration with reporting interfaces.',
        'Contribute reusable UI components, English and Italian localization, and environment-specific feature delivery.',
      ],
    },
    {
      title: 'Lead Software Engineer', company: 'SimpliFi', context: 'Fintech', period: 'Jul 2023 - Apr 2025',
      focus: 'Portal designed and built from scratch',
      bullets: [
        'Led development and architecture of a fintech portal from scratch using React and Tailwind CSS, owning technical direction of the front end.',
        'Collaborated with the engineering team to deliver core features and scalable user interfaces.',
        'Implemented Cypress end-to-end tests to improve application reliability and catch regressions early.',
      ],
    },
    {
      title: 'Senior Software Engineer', company: 'Koderlabs', period: 'Feb 2020 - Jun 2023',
      focus: 'Multi-product delivery: e-signature, finance, e-commerce integrations, mobile',
      bullets: [
        'Led React front-end development for an electronic signature platform and delivered financial, investment and learning management portals.',
        'Developed a warehouse management portal integrating Shopify, Magento, WordPress and eBay, including webhooks and inventory synchronization.',
        'Built NestJS APIs documented with Swagger, and Laravel services for third-party integrations.',
        'Delivered React Native mobile applications with Firebase authentication, payment gateways and carrier APIs including UPS and FedEx.',
      ],
    },
  ],
  // CONFIRM: these three roles overlap (2018-2020). Dates are kept exactly as originally provided.
  earlier: [
    { title: 'Software Engineer', company: 'Unique Software Development', period: 'Feb 2018 - Feb 2020', summary: 'React-based warehouse management and single sign-on portals, plus custom web solutions.' },
    { title: 'Software Engineer', company: 'ADDIZM', period: 'Feb 2019 - Aug 2019', summary: 'Laravel-based referral and team earnings platform.' },
    { title: 'Software Engineer', company: 'Aqmstech', period: 'Feb 2018 - Feb 2020', summary: 'ERP, inventory, restaurant management and vehicle administration solutions using Laravel and web technologies.' },
  ],

  projects: [
    {
      id: 'manufacturing-erp',
      name: 'Manufacturing ERP',
      category: 'Full Stack Architecture',
      context: 'Independent project · Full stack · Architecture owner',
      tagline: 'An inquiry-to-invoice platform for manufacturing, with engineering costing and role-aware financial data',
      problem:
        'Manufacturing operations need one system that connects inquiries, engineering costing, quotations, purchasing, production, inventory and invoicing, with controlled access to financial data and a trustworthy record of every change.',
      solution:
        'A layered full stack application: a React and TypeScript client over a FastAPI backend that keeps routes thin, business rules in services and data access in repositories, backed by PostgreSQL. Access is enforced on the server, and schema changes ship as additive, reviewed Alembic migrations.',
      capabilities: [
        { title: 'Business workflows', detail: 'Inquiries, costing, quotations, purchase orders, work orders, inventory and invoicing.', status: 'implemented' },
        { title: 'Engineering calculations', detail: 'Weight calculations and per-set costing built into the quoting flow.', status: 'implemented' },
        { title: 'Access control', detail: 'JWT authentication, role-based permissions and financial data masking.', status: 'implemented' },
        { title: 'Audit trail', detail: 'Change history for business records.', status: 'implemented' },
        { title: '3D visualization', detail: 'Interactive 3D component visualization for engineering parts.', status: 'implemented' },
        { title: 'Real-time and reporting', detail: 'Real-time notifications and PDF reporting.', status: 'implemented' },
      ],
      diagram: {
        title: 'System architecture',
        layers: [
          { name: 'Client', nodes: [{ label: 'React + TypeScript', detail: 'Ant Design, Tailwind' }, { label: '3D viewer' }, { label: 'Live notifications' }] },
          { name: 'API', nodes: [{ label: 'FastAPI routes', detail: 'thin, validated schemas' }, { label: 'JWT + RBAC', detail: 'enforced server-side' }] },
          { name: 'Domain', nodes: [{ label: 'Services', detail: 'costing, quotations, work orders, invoicing' }, { label: 'Audit trail' }, { label: 'PDF reports' }] },
          { name: 'Data', nodes: [{ label: 'Repositories', detail: 'SQLAlchemy' }, { label: 'PostgreSQL', detail: 'Alembic migrations' }] },
          { name: 'Runtime', nodes: [{ label: 'Docker Compose' }, { label: 'Health and readiness gates' }] },
        ],
      },
      decisions: [
        { decision: 'Layered backend: routes, services, repositories', rationale: 'Keeps business rules out of transport and persistence code, so costing and workflow logic stay testable and reusable.' },
        { decision: 'Authorization enforced on the server', rationale: 'Hiding data in the UI is not security. JWT, RBAC and financial masking are applied in the API.' },
        { decision: 'Additive, reviewed Alembic migrations', rationale: 'Existing business data is preserved; databases are never rebuilt or auto-created over live data.' },
        { decision: 'Separate liveness and readiness endpoints', rationale: 'Readiness validates the actual database schema, not just the migration version, before the app serves traffic.' },
        { decision: 'One-shot migration step before backend start', rationale: 'If migration fails, the new backend does not start (fail closed).' },
      ],
      safeguards: [
        { title: 'Security', detail: 'Server-side JWT and RBAC, input validation, financial data masking and an audit trail.' },
        { title: 'Data integrity', detail: 'Primary-key and CHECK-constraint drift validation; migrations tested on disposable PostgreSQL databases with data-preservation checks.' },
        { title: 'Operability', detail: 'Containerized with Docker Compose; health and readiness endpoints separate liveness from schema validity.' },
      ],
      delivered: [
        'The full inquiry-to-invoice lifecycle in a single system.',
        'Engineering weight and per-set costing calculations embedded in quoting.',
        'Role-based access with masked financial data and a change history.',
        'A repeatable, drift-checked process for evolving the production schema safely.',
      ],
      stack: ['React', 'TypeScript', 'Ant Design', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Docker'],
      resumeBullets: [
        'Designed and built an end-to-end manufacturing platform covering inquiries, costing, quotations, purchase orders, work orders, inventory and invoicing.',
        'Architected a layered backend (thin routes, service layer, repositories, validated schemas) with JWT authentication, RBAC, financial data masking, input validation and audit trails.',
        'Implemented engineering weight calculations, per-set costing, real-time notifications, PDF reporting and interactive 3D component visualization.',
        'Managed schema changes through additive, data-preserving Alembic migrations validated on disposable PostgreSQL databases, with readiness and health endpoints and containerized deployment.',
      ],
      resumeStack: 'React, TypeScript, Ant Design, FastAPI, PostgreSQL, SQLAlchemy, Alembic, Docker',
    },
    {
      id: 'ai-knowledge-assistant',
      name: 'Enterprise AI Knowledge Assistant',
      category: 'RAG, MCP and Agent Workflows',
      context: 'Independent project · AI engineering',
      tagline: 'A retrieval layer that gives AI agents accurate, task-relevant business context through MCP',
      problem:
        'Architecture, workflow and migration knowledge for a complex ERP is spread across many documents. AI assistants either lack that context or are flooded with irrelevant text, which leads to wrong answers and wasted effort.',
      solution:
        'A domain-specific retrieval pipeline: documentation is synchronized from Git by an n8n workflow into a Qdrant vector database and exposed through an MCP server, so AI coding agents query by meaning and receive only task-relevant chunks.',
      capabilities: [
        { title: 'Retrieval-Augmented Generation', detail: 'Domain-specific retrieval over ERP architecture, workflow and migration documentation.', status: 'implemented' },
        { title: 'Semantic search', detail: 'Qdrant vector database for meaning-based lookup.', status: 'implemented' },
        { title: 'MCP integration', detail: 'Knowledge exposed as an MCP server that AI agents call on demand.', status: 'implemented' },
        { title: 'Documentation sync', detail: 'n8n workflow keeps the index aligned with the Git repository.', status: 'implemented' },
        { title: 'LLM assistants', detail: 'LLM assistants consuming retrieved context.', status: 'exploratory' },
        { title: 'Agent automation', detail: 'Agent-style workflows built on n8n.', status: 'exploratory' },
      ],
      diagram: {
        title: 'Retrieval architecture',
        layers: [
          { name: 'Source', nodes: [{ label: 'Git repository', detail: 'architecture, workflow and migration docs' }] },
          { name: 'Automation', nodes: [{ label: 'n8n workflow', detail: 'sync to index' }, { label: 'Agent automation', exploratory: true }] },
          { name: 'Index', nodes: [{ label: 'Chunking and embeddings' }, { label: 'Qdrant', detail: 'vector database' }] },
          { name: 'Access', nodes: [{ label: 'MCP server', detail: 'semantic query tool' }] },
          { name: 'Consumers', nodes: [{ label: 'AI coding agents' }, { label: 'LLM assistants', exploratory: true }] },
        ],
      },
      decisions: [
        { decision: 'Semantic search over keyword lookup', rationale: 'Queries are matched by meaning, so they do not need to use the exact wording of the documents.' },
        { decision: 'MCP as the interface', rationale: 'Agents call a retrieval tool on demand instead of having documentation preloaded into their context.' },
        { decision: 'Git as the source of truth, n8n for sync', rationale: 'The index follows the repository; ingestion logic is not duplicated elsewhere.' },
        { decision: 'Scoped retrieval', rationale: 'Only task-relevant chunks are requested, which keeps context small and focused.' },
        { decision: 'Retrieved context is reference, not authority', rationale: 'Answers are verified against the current code and the actual database schema.' },
      ],
      safeguards: [
        { title: 'Accuracy', detail: 'Retrieval output is treated as untrusted reference and verified against current code, Git changes and the live schema.' },
        { title: 'Freshness', detail: 'Index updates are driven from Git, so documentation changes flow into retrieval without manual re-ingestion.' },
      ],
      delivered: [
        'Agents retrieve scoped, relevant chunks instead of broad documentation dumps.',
        'Documentation changes in Git flow into the index through an existing automation.',
        'Knowledge is exposed through a standard protocol (MCP) rather than a custom integration.',
      ],
      stack: ['Qdrant', 'MCP', 'n8n', 'RAG', 'LLM APIs', 'Python'],
      resumeBullets: [
        'Built a domain-specific retrieval system over ERP architecture, workflow and migration documentation, using Qdrant for semantic search.',
        'Exposed the knowledge base through an MCP server so AI coding agents retrieve only task-relevant context.',
        'Automated documentation indexing with an n8n workflow (Git to Qdrant), keeping the knowledge base aligned with the codebase.',
        'Explored LLM assistants and n8n-based agent automation on top of the retrieval layer.',
      ],
      resumeStack: 'Qdrant, MCP, n8n, LLM APIs',
    },
  ],

  ai: {
    intro:
      'I treat AI features as production software: scoped retrieval, explicit interfaces, verification against source of truth, and automation that stays in sync with the codebase.',
    pillars: [
      { title: 'RAG and semantic search', detail: 'Domain-specific retrieval on Qdrant, built for precise, task-relevant context.' },
      { title: 'MCP servers', detail: 'Exposing internal knowledge to AI agents through the Model Context Protocol.' },
      { title: 'Agentic workflows', detail: 'LangChain, LangGraph and n8n for agent and automation workflows.' },
      { title: 'LLM application engineering', detail: 'LLM APIs and Generative AI features integrated into Python/FastAPI services.' },
    ],
  },
  architecture: [
    { title: 'Layered backend design', detail: 'Thin routes, services for business rules, repositories for data access, schemas for validation.' },
    { title: 'Enterprise integrations', detail: 'Shopify, Magento, WordPress, eBay, UPS and FedEx integrations with webhooks and inventory synchronization.' },
    { title: 'Secure by design', detail: 'Server-side JWT and RBAC, input validation, financial data masking and auditability.' },
    { title: 'Data integrity', detail: 'Additive Alembic migrations, schema validation and readiness gates before traffic is served.' },
  ],
  leadership: [
    { title: 'Technical ownership', detail: 'Led development and architecture of a fintech portal from scratch as Lead Software Engineer at SimpliFi.' },
    { title: 'Team leadership', detail: 'Led React front-end development for an e-signature platform and multiple portals at Koderlabs.' },
    { title: 'Quality culture', detail: 'Implemented Cypress end-to-end testing to catch regressions early.' },
    // CONFIRM: add a verified mentoring / teaching entry (e.g. SQUAD CODERSDEV) once role, dates and scope are provided.
  ],

  education: [{ degree: 'Bachelor of Science in Computer Science', school: 'Virtual University' }],
  languages: ['English', 'Urdu'],
}

export const resumeUrl = `${import.meta.env.BASE_URL}resume/`
export const pdfUrl = `${import.meta.env.BASE_URL}Muhammad_Muzammil_CV.pdf`
