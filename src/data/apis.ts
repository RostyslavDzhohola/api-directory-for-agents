export type AuthType = "api-key" | "oauth" | "no-auth";

export type ApiCategory =
  | "communication"
  | "productivity"
  | "search"
  | "browser"
  | "devtools"
  | "payments"
  | "data"
  | "support"
  | "crm";

export type ApiLink = {
  label: string;
  href: string;
};

export type AgentActionExample = {
  title: string;
  prompt: string;
};

export type ApiEntry = {
  slug: string;
  name: string;
  tagline: string;
  category: ApiCategory;
  auth: AuthType;
  pricingNotes: string;
  description: string;
  whyAgentsUseIt: string[];
  links: ApiLink[];
  agentActions: AgentActionExample[];
};

// v1: curated, local-only data. Keep it opinionated and “agent-centric”.
export const apis: ApiEntry[] = [
  {
    slug: "telegram-bot-api",
    name: "Telegram Bot API",
    tagline: "Message users and groups; build chat-based agents.",
    category: "communication",
    auth: "api-key",
    pricingNotes: "Free. You authenticate via a bot token.",
    description:
      "Telegram’s Bot API lets an agent send/receive messages, files, and interactive buttons in Telegram chats.",
    whyAgentsUseIt: [
      "Fast human-in-the-loop approvals (yes/no buttons).",
      "Notifications with rich formatting and attachments.",
      "A lightweight ‘agent inbox’ that works on mobile.",
    ],
    links: [
      { label: "Docs", href: "https://core.telegram.org/bots/api" },
      { label: "BotFather", href: "https://t.me/BotFather" },
    ],
    agentActions: [
      {
        title: "Send an approval request",
        prompt:
          "Message me on Telegram: ‘Ship the Vercel deploy?’ with Approve/Reject buttons.",
      },
      {
        title: "Post a daily summary",
        prompt:
          "Send a concise end-of-day summary of tasks completed with links.",
      },
      {
        title: "Collect structured input",
        prompt:
          "Ask for three fields (title, priority, due date) and confirm before saving.",
      },
    ],
  },
  {
    slug: "google-gmail",
    name: "Gmail API",
    tagline: "Read, search, label, and send email.",
    category: "productivity",
    auth: "oauth",
    pricingNotes: "Free within Google API quotas.",
    description:
      "Programmatic access to Gmail for reading threads, sending replies, and managing labels.",
    whyAgentsUseIt: [
      "Turn email into a triage queue with auto-labeling.",
      "Draft replies with context and guardrails.",
      "Extract tasks, invoices, leads, and follow-ups.",
    ],
    links: [
      { label: "Docs", href: "https://developers.google.com/gmail/api" },
    ],
    agentActions: [
      {
        title: "Triage unread messages",
        prompt:
          "Find unread emails from the last 24h and summarize them with suggested actions.",
      },
      {
        title: "Draft a reply",
        prompt:
          "Draft a polite reply asking for next steps; do not send until I approve.",
      },
      {
        title: "Auto-label receipts",
        prompt:
          "Detect purchase receipts and apply the label ‘Receipts’ and archive.",
      },
    ],
  },
  {
    slug: "google-calendar",
    name: "Google Calendar API",
    tagline: "Create, update, and query events.",
    category: "productivity",
    auth: "oauth",
    pricingNotes: "Free within Google API quotas.",
    description:
      "Create and manage calendar events, attendees, and reminders.",
    whyAgentsUseIt: [
      "Turn tasks into time-blocks.",
      "Schedule meetings from natural language.",
      "Check availability before committing.",
    ],
    links: [
      {
        label: "Docs",
        href: "https://developers.google.com/calendar/api",
      },
    ],
    agentActions: [
      {
        title: "Book a time block",
        prompt:
          "Add a 60-minute ‘Deep work’ block tomorrow morning and set a reminder.",
      },
      {
        title: "Find conflicts",
        prompt:
          "Check if I’m free Thu 2-4pm and propose 3 alternatives if not.",
      },
      {
        title: "Prepare agenda",
        prompt:
          "For my next meeting, send me the agenda and relevant docs 30 minutes before.",
      },
    ],
  },
  {
    slug: "brave-search",
    name: "Brave Search API",
    tagline: "Web search for agents (fast, cheap, no scraping).",
    category: "search",
    auth: "api-key",
    pricingNotes: "Usage-based. Free tier available; paid tiers scale with requests.",
    description:
      "A search API that returns web results (titles, URLs, snippets) suitable for agent research.",
    whyAgentsUseIt: [
      "Reliable discovery without brittle scraping.",
      "Good for ‘find sources’ and ‘get leads’ workflows.",
      "Predictable latency and quotas.",
    ],
    links: [
      { label: "Docs", href: "https://brave.com/search/api/" },
    ],
    agentActions: [
      {
        title: "Research a topic",
        prompt:
          "Search the web for: ‘best APIs for invoice parsing’ and summarize top 5 findings with links.",
      },
      {
        title: "Find competitors",
        prompt:
          "Search for ‘agent API marketplace’ and extract comparable products with positioning.",
      },
    ],
  },
  {
    slug: "browserless",
    name: "Browserless",
    tagline: "Headless browser automation for agents.",
    category: "browser",
    auth: "api-key",
    pricingNotes: "Paid; priced by concurrency/usage.",
    description:
      "Hosted Chrome for Playwright/Puppeteer - run reliable web automations without managing browsers.",
    whyAgentsUseIt: [
      "Automate sites that don’t expose APIs.",
      "Render JS-heavy pages for extraction.",
      "Do deterministic UI actions (click/type) with logs.",
    ],
    links: [
      { label: "Site", href: "https://www.browserless.io/" },
      { label: "Docs", href: "https://docs.browserless.io/" },
    ],
    agentActions: [
      {
        title: "Log into a dashboard and export",
        prompt:
          "Open the analytics dashboard, download the CSV report, and save it to Drive.",
      },
      {
        title: "Fill a form",
        prompt:
          "Navigate to the form, fill fields from structured data, and submit.",
      },
    ],
  },
  {
    slug: "vercel",
    name: "Vercel",
    tagline: "Ship web apps and previews in minutes.",
    category: "devtools",
    auth: "api-key",
    pricingNotes: "Free tier + paid plans; team features cost more.",
    description:
      "Deploy Next.js (and more) with instant previews and environment management.",
    whyAgentsUseIt: [
      "One-command deploys for rapid iteration.",
      "Preview URLs are perfect for approvals.",
      "Simple env var + secrets workflows.",
    ],
    links: [
      { label: "Docs", href: "https://vercel.com/docs" },
      { label: "API", href: "https://vercel.com/docs/rest-api" },
    ],
    agentActions: [
      {
        title: "Create a preview deploy",
        prompt:
          "Deploy the current branch to a preview URL and send it to Telegram for review.",
      },
      {
        title: "Audit env vars",
        prompt:
          "List required env vars and check which are missing on production.",
      },
    ],
  },
  {
    slug: "github",
    name: "GitHub",
    tagline: "Repos, issues, PRs, actions - the agent’s control plane.",
    category: "devtools",
    auth: "oauth",
    pricingNotes: "API is free; usage depends on GitHub plan.",
    description:
      "Automate code review, issue triage, PR creation, and CI workflows.",
    whyAgentsUseIt: [
      "Turn natural language into PRs with diffs.",
      "Track work in issues and projects.",
      "Integrate checks and approvals.",
    ],
    links: [
      { label: "REST API", href: "https://docs.github.com/en/rest" },
      { label: "GraphQL API", href: "https://docs.github.com/en/graphql" },
    ],
    agentActions: [
      {
        title: "Open a PR",
        prompt:
          "Create a PR with the changes and request review from @teammate.",
      },
      {
        title: "Triage issues",
        prompt:
          "Label new issues by type (bug/feature/question) and propose next actions.",
      },
    ],
  },
  {
    slug: "apify",
    name: "Apify",
    tagline: "Scrapers and automations as APIs.",
    category: "data",
    auth: "api-key",
    pricingNotes: "Usage-based; many actors are pay-per-run.",
    description:
      "Run prebuilt ‘actors’ (scrapers/ETL) and store datasets for downstream use.",
    whyAgentsUseIt: [
      "Bootstrap data collection without custom scraping.",
      "Standardize outputs (datasets) for pipelines.",
      "Replace fragile browser scripts with maintained actors.",
    ],
    links: [
      { label: "Site", href: "https://apify.com/" },
      { label: "Docs", href: "https://docs.apify.com/" },
    ],
    agentActions: [
      {
        title: "Scrape a directory",
        prompt:
          "Run an actor to scrape a list of companies and output a clean CSV.",
      },
      {
        title: "Monitor changes",
        prompt:
          "Re-run the actor weekly and alert me when new items appear.",
      },
    ],
  },
  {
    slug: "stripe",
    name: "Stripe",
    tagline: "Payments, subscriptions, invoices.",
    category: "payments",
    auth: "api-key",
    pricingNotes: "Transaction-based fees + optional billing products.",
    description:
      "A full-stack payments platform with robust APIs for billing and financial workflows.",
    whyAgentsUseIt: [
      "Answer ‘who paid’ questions instantly.",
      "Automate invoice follow-ups and dunning.",
      "Trigger workflows from payment events.",
    ],
    links: [
      { label: "Docs", href: "https://docs.stripe.com/api" },
    ],
    agentActions: [
      {
        title: "Look up a customer",
        prompt:
          "Find the customer by email and summarize their subscription status.",
      },
      {
        title: "Generate an invoice link",
        prompt:
          "Create an invoice for $500 consulting and return a payment link.",
      },
    ],
  },
  {
    slug: "twilio",
    name: "Twilio",
    tagline: "SMS, voice, and phone workflows.",
    category: "communication",
    auth: "api-key",
    pricingNotes: "Usage-based (per message/minute).",
    description:
      "Send SMS, make calls, buy numbers, and build communication flows.",
    whyAgentsUseIt: [
      "Reach users outside chat apps.",
      "Deliver OTPs, alerts, and confirmations.",
      "Automate call routing and follow-ups.",
    ],
    links: [
      { label: "Docs", href: "https://www.twilio.com/docs" },
    ],
    agentActions: [
      {
        title: "Send an urgent alert",
        prompt:
          "Text me if a build fails, with the error summary.",
      },
      {
        title: "Two-factor verification",
        prompt:
          "Send a verification code and confirm it matches before continuing.",
      },
    ],
  },
  {
    slug: "slack",
    name: "Slack API",
    tagline: "Bots, messages, workflows, and approvals.",
    category: "communication",
    auth: "oauth",
    pricingNotes: "Depends on Slack plan; API access is generally free.",
    description:
      "Build Slack bots that can read/post messages, manage channels, and trigger workflows.",
    whyAgentsUseIt: [
      "Meet teams where they already work.",
      "Human approval loops in a shared channel.",
      "Automate standups, incident updates, and summaries.",
    ],
    links: [
      { label: "Docs", href: "https://api.slack.com/" },
    ],
    agentActions: [
      {
        title: "Post a release note",
        prompt:
          "Summarize the PRs merged today and post release notes to #shipping.",
      },
      {
        title: "Collect approvals",
        prompt:
          "Ask for approval from @ops before running the migration.",
      },
    ],
  },
  {
    slug: "discord",
    name: "Discord API",
    tagline: "Bots for communities and internal tools.",
    category: "communication",
    auth: "oauth",
    pricingNotes: "Free.",
    description:
      "Programmatically interact with Discord guilds, channels, and messages via bots.",
    whyAgentsUseIt: [
      "Agent ops in community servers.",
      "Ticketing/FAQ automation.",
      "Notifications for builds and incidents.",
    ],
    links: [
      { label: "Docs", href: "https://discord.com/developers/docs/intro" },
    ],
    agentActions: [
      {
        title: "Answer FAQs",
        prompt:
          "Watch #support for repeated questions and answer with links to docs.",
      },
      {
        title: "Moderation assistant",
        prompt:
          "Flag messages that look like spam and request a human check.",
      },
    ],
  },
  {
    slug: "notion",
    name: "Notion API",
    tagline: "Docs and databases as structured memory.",
    category: "productivity",
    auth: "oauth",
    pricingNotes: "Free; limited by workspace plan.",
    description:
      "Read/write Notion pages and databases; great for lightweight internal tools.",
    whyAgentsUseIt: [
      "Persist agent outputs (research, specs, notes).",
      "Use databases as a source of truth.",
      "Generate pages from templates.",
    ],
    links: [
      { label: "Docs", href: "https://developers.notion.com/" },
    ],
    agentActions: [
      {
        title: "Write a spec page",
        prompt:
          "Create a Notion page with the project spec and add a task list.",
      },
      {
        title: "Sync status",
        prompt:
          "Update the weekly status database with what shipped and what’s blocked.",
      },
    ],
  },
  {
    slug: "airtable",
    name: "Airtable",
    tagline: "Spreadsheet-like database with an API.",
    category: "data",
    auth: "api-key",
    pricingNotes: "Depends on Airtable plan.",
    description:
      "CRUD records, views, and attachments - often used as an ops database.",
    whyAgentsUseIt: [
      "Quick structured storage for leads and ops.",
      "Easy to hand-edit by humans.",
      "Simple integrations with other tools.",
    ],
    links: [
      { label: "Docs", href: "https://airtable.com/developers/web/api/introduction" },
    ],
    agentActions: [
      {
        title: "Add a lead",
        prompt:
          "When I paste a company URL, add a row with name, domain, and notes.",
      },
      {
        title: "Deduplicate",
        prompt:
          "Find duplicate leads by domain and propose merges.",
      },
    ],
  },
  {
    slug: "google-drive",
    name: "Google Drive API",
    tagline: "Files, folders, permissions, and uploads.",
    category: "productivity",
    auth: "oauth",
    pricingNotes: "Free within quotas.",
    description:
      "Upload/download files, manage folders, and set sharing permissions.",
    whyAgentsUseIt: [
      "Deliver artifacts (CSVs, PDFs, images) to humans.",
      "Create shared folders per project.",
      "Use Drive as a ‘handoff’ mechanism.",
    ],
    links: [
      { label: "Docs", href: "https://developers.google.com/drive/api" },
    ],
    agentActions: [
      {
        title: "Upload a report",
        prompt:
          "Upload the generated PDF report to Drive and share with the team.",
      },
      {
        title: "Find the latest doc",
        prompt:
          "Search Drive for the newest ‘contract’ file and return the link.",
      },
    ],
  },
  {
    slug: "linear",
    name: "Linear",
    tagline: "Issue tracking with a clean API.",
    category: "productivity",
    auth: "oauth",
    pricingNotes: "Paid per seat.",
    description:
      "Create issues, comment, move states, and query project status.",
    whyAgentsUseIt: [
      "Turn customer feedback into tickets.",
      "Keep engineering work structured.",
      "Generate changelogs and status updates.",
    ],
    links: [
      { label: "Docs", href: "https://developers.linear.app/docs/graphql/working-with-the-graphql-api" },
    ],
    agentActions: [
      {
        title: "Create an issue",
        prompt:
          "Convert this bug report into a Linear issue with steps to reproduce.",
      },
      {
        title: "Daily standup summary",
        prompt:
          "Summarize issues moved to Done in the last 24h.",
      },
    ],
  },
  {
    slug: "jira",
    name: "Jira",
    tagline: "Enterprise issue tracking and workflows.",
    category: "productivity",
    auth: "oauth",
    pricingNotes: "Paid; varies by plan.",
    description:
      "Integrate with Jira to create/update issues, comment, and automate workflows.",
    whyAgentsUseIt: [
      "Operate in enterprise environments.",
      "Automate repetitive ticket updates.",
      "Sync status with other systems.",
    ],
    links: [
      {
        label: "Docs",
        href: "https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/",
      },
    ],
    agentActions: [
      {
        title: "Update ticket status",
        prompt:
          "Move the ticket to ‘In Review’ and add a summary comment.",
      },
      {
        title: "Generate a release summary",
        prompt:
          "Summarize all tickets in the current sprint that are Done.",
      },
    ],
  },
  {
    slug: "zendesk",
    name: "Zendesk",
    tagline: "Support tickets and customer history.",
    category: "support",
    auth: "oauth",
    pricingNotes: "Paid; depends on plan.",
    description:
      "Access tickets, users, and macros; automate support workflows.",
    whyAgentsUseIt: [
      "Draft responses using ticket context.",
      "Tag/route tickets automatically.",
      "Summarize customer history for agents.",
    ],
    links: [
      { label: "Docs", href: "https://developer.zendesk.com/api-reference/" },
    ],
    agentActions: [
      {
        title: "Summarize a ticket",
        prompt:
          "Summarize the ticket thread and propose a response; wait for approval.",
      },
      {
        title: "Auto-route",
        prompt:
          "Classify tickets (billing/bug/how-to) and assign to the right group.",
      },
    ],
  },
  {
    slug: "intercom",
    name: "Intercom",
    tagline: "In-app support and customer messaging.",
    category: "support",
    auth: "oauth",
    pricingNotes: "Paid; depends on plan.",
    description:
      "Read conversations, users, and send messages; power support agents.",
    whyAgentsUseIt: [
      "Respond faster with consistent tone.",
      "Detect churn risk from conversation signals.",
      "Convert chats into issues/tasks.",
    ],
    links: [
      { label: "Docs", href: "https://developers.intercom.com/" },
    ],
    agentActions: [
      {
        title: "Draft a response",
        prompt:
          "Propose a helpful response with links to docs, then ask for approval.",
      },
      {
        title: "Escalate to engineering",
        prompt:
          "If it’s a bug, create a Linear issue and attach conversation context.",
      },
    ],
  },
  {
    slug: "hubspot",
    name: "HubSpot",
    tagline: "CRM, deals, and lifecycle automation.",
    category: "crm",
    auth: "oauth",
    pricingNotes: "Free tier + paid hubs.",
    description:
      "Access contacts, companies, deals, and engagement timelines.",
    whyAgentsUseIt: [
      "Keep sales data clean and enriched.",
      "Automate follow-ups and reminders.",
      "Generate pipeline summaries.",
    ],
    links: [
      { label: "Docs", href: "https://developers.hubspot.com/docs/api/overview" },
    ],
    agentActions: [
      {
        title: "Log a call summary",
        prompt:
          "After a meeting, write a concise call summary to the deal record.",
      },
      {
        title: "Create a follow-up task",
        prompt:
          "Create a task for a follow-up email next Tuesday.",
      },
    ],
  },
  {
    slug: "openai",
    name: "OpenAI API",
    tagline: "Text, tools, and multimodal reasoning.",
    category: "devtools",
    auth: "api-key",
    pricingNotes: "Usage-based by tokens and modality.",
    description:
      "Language and multimodal models for agent reasoning, classification, extraction, and generation.",
    whyAgentsUseIt: [
      "Natural language planning + tool selection.",
      "Structured extraction from messy text.",
      "Summarization and drafting with constraints.",
    ],
    links: [
      { label: "Docs", href: "https://platform.openai.com/docs" },
    ],
    agentActions: [
      {
        title: "Extract structured data",
        prompt:
          "Extract invoice fields into JSON: vendor, total, due date, line items.",
      },
      {
        title: "Classify support messages",
        prompt:
          "Classify incoming messages as bug/billing/how-to and provide a short rationale.",
      },
    ],
  },
];

export const categories: { value: ApiCategory; label: string }[] = [
  { value: "communication", label: "Communication" },
  { value: "productivity", label: "Productivity" },
  { value: "search", label: "Search" },
  { value: "browser", label: "Browser" },
  { value: "devtools", label: "Devtools" },
  { value: "payments", label: "Payments" },
  { value: "data", label: "Data" },
  { value: "support", label: "Support" },
  { value: "crm", label: "CRM" },
];

export const authTypes: { value: AuthType; label: string }[] = [
  { value: "no-auth", label: "No auth" },
  { value: "api-key", label: "API key" },
  { value: "oauth", label: "OAuth" },
];
