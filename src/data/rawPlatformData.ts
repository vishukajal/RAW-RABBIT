export type RoutePath =
  | '/'
  | '/platform'
  | '/modules'
  | '/modules/build-and-run'
  | '/modules/observe-and-trace'
  | '/modules/optimise'
  | '/modules/attribute'
  | '/modules/secure'
  | '/solutions'
  | '/solutions/platform-ai'
  | '/solutions/security'
  | '/solutions/finops'
  | '/integrations'
  | '/pricing'
  | '/security'
  | '/docs'
  | '/blog'
  | '/blog/best-ai-agent-cost-tracking-tools'
  | '/blog/cut-agent-cost-without-losing-accuracy'
  | '/blog/five-jobs-of-an-agent-platform'
  | '/demo'
  | '/audit'
  | '/privacy'
  | '/terms';

export interface OptimiseLever {
  id: 'routing' | 'cache' | 'compression' | 'enhancement' | 'guardrails' | 'spend';
  label: string;
  title: string;
  text: string;
  before: {label: string; value: string; width: number};
  after: {label: string; value: string; width: number};
  rows: [string, string][];
}

export const OPTIMISE_LEVERS: OptimiseLever[] = [
  {
    id: 'routing',
    label: 'Model routing',
    title: 'The cheapest model that meets your quality bar.',
    text: 'Each request is scored by task and difficulty, then sent to the model that clears your eval threshold for the lowest price. Hard requests still reach the frontier model.',
    before: {label: 'Frontier model for every call', value: '$0.019 / run', width: 100},
    after: {label: 'Routed per request', value: '$0.007 / run', width: 37},
    rows: [
      ['Classification', 'small model'],
      ['Draft reply', 'mid model'],
      ['Escalation reasoning', 'frontier model'],
    ],
  },
  {
    id: 'cache',
    label: 'Semantic caching',
    title: 'Answer repeated work from cache.',
    text: 'Near-duplicate requests match on meaning, scoped by tenant and permission, and return in milliseconds. Entries expire when their source changes.',
    before: {label: 'Every request hits a model', value: '2.4 s · $0.012', width: 100},
    after: {label: 'Cache hit', value: '40 ms · $0.0002', width: 4},
    rows: [
      ['Similarity threshold', '0.92'],
      ['Scope', 'tenant + role'],
      ['Expiry', 'on source change'],
    ],
  },
  {
    id: 'compression',
    label: 'Prompt compression',
    title: 'Fewer tokens, same answer.',
    text: 'Retrieved context and long histories are trimmed to the tokens the model relies on, so input cost falls without losing what matters.',
    before: {label: 'Raw context', value: '2,410 tokens', width: 100},
    after: {label: 'Compressed', value: '1,380 tokens', width: 57},
    rows: [
      ['Duplicate passages', 'removed'],
      ['History', 'summarised'],
      ['Key entities', 'kept verbatim'],
    ],
  },
  {
    id: 'enhancement',
    label: 'Prompt enhancement',
    title: 'Better prompts beat bigger models.',
    text: 'RAW rewrites vague instructions, adds structure, and fixes the failure patterns your traces keep showing, then checks the result against your eval set.',
    before: {label: 'Original prompt', value: '0.81 eval', width: 81},
    after: {label: 'Enhanced prompt', value: '0.94 eval', width: 94},
    rows: [
      ['Output format', 'JSON schema added'],
      ['Missing context', 'ticket history'],
      ['Retries', '−62%'],
    ],
  },
  {
    id: 'guardrails',
    label: 'Guardrails & policy',
    title: 'Company policy, enforced in the request path.',
    text: 'Mask PII and secrets, block prompt injection, and keep models and data inside the boundaries your company sets, before a request reaches a provider.',
    before: {label: 'Requests checked after the fact', value: 'audit only', width: 100},
    after: {label: 'Checked before the call', value: 'pre + post call', width: 100},
    rows: [
      ['PII masking', 'on'],
      ['Prompt injection shield', 'block'],
      ['Allowed models', 'approved list'],
    ],
  },
  {
    id: 'spend',
    label: 'Spend controls',
    title: 'Budgets that stop traffic, not just alert.',
    text: 'Set limits per agent, team, customer, or key. Loops and retry storms hit a cap instead of your invoice.',
    before: {label: 'Retry loop, no cap', value: '$412 overnight', width: 100},
    after: {label: 'Capped per run', value: '$2.00 max', width: 6},
    rows: [
      ['Per run', '$2.00'],
      ['Per team / month', '$8,000'],
      ['At 80%', 'alert owner'],
    ],
  },
];

export const HERO_TRACE_RUN = {
  runId: 'Run #a91f',
  agentName: 'Support triage agent',
  summaryMeta: '6 spans · 1.1 s · $0.004',
  costBefore: '$0.019',
  costAfter: '$0.004',
  costDelta: '−79%',
  evalScore: '0.94',
  evalDelta: '+0.01',
  latency: '1.1 s',
  latencyDelta: '−54%',
  spans: [
    {step: 'Trigger', detail: 'Ticket #4821', action: 'Ingress', cost: '—'},
    {step: 'Policy check', detail: 'PII masked', action: 'Guardrail', cost: '—'},
    {step: 'Retrieve context', detail: 'Help-centre articles', action: 'Cache hit', cost: '$0.0002'},
    {step: 'Plan', detail: 'Small model', action: 'Routed', cost: '$0.0009'},
    {step: 'Draft reply', detail: '2,410 -> 1,380 tokens', action: 'Compressed', cost: '$0.0027'},
    {step: 'Update case', detail: 'Salesforce', action: 'Tool call', cost: '$0.0002'},
  ],
  appliedLevers: [
    {name: 'Model routing', effect: '−$0.009'},
    {name: 'Semantic cache', effect: '−$0.004'},
    {name: 'Prompt compression', effect: '−$0.002'},
    {name: 'Guardrails', effect: '1 PII masked'},
  ],
};

export interface ModuleSpec {
  id: 'build' | 'observe' | 'optimise' | 'attribute' | 'secure';
  index: string;
  slug: RoutePath;
  name: string;
  isCore?: boolean;
  replaces: string;
  headline: string;
  summary: string;
  requestPathStage: string;
  capabilities: string[];
  guarantees: {label: string; value: string}[];
  codeSnippet: string;
}

export const RAW_MODULES: ModuleSpec[] = [
  {
    id: 'build',
    index: '01',
    slug: '/modules/build-and-run',
    name: 'Build & Run',
    replaces: 'The job of Glean, n8n, inside one trace.',
    headline: 'Build agents and workflows on a production harness.',
    summary:
      'Turn a business task into an agent, then into a repeatable workflow. Every run is traced and optimised from day one.',
    requestPathStage: 'Agent harness & workflows',
    capabilities: [
      'Instructions, models, tools, and context in one agent',
      'Workflows with triggers, review steps, and results',
      'Runs on the same harness Optimise improves',
    ],
    guarantees: [
      {label: 'Workflow stages', value: 'Trigger to Result'},
      {label: 'Human review', value: 'Policy step'},
      {label: 'Trace emission', value: 'Automatic'},
    ],
    codeSnippet: `workflow: support-request-triage
steps:
  01_trigger: ticket.created
  02_context: retrieve_knowledge_and_history
  03_agent:   triage_assistant (instructions + tools)
  04_review:  company_policy_gate
  05_result:  salesforce.update_case`,
  },
  {
    id: 'observe',
    index: '02',
    slug: '/modules/observe-and-trace',
    name: 'Observe & Trace',
    replaces: 'The job of Langfuse, Grafana, Datadog, inside one trace.',
    headline: 'Every model call has a story. See all of it.',
    summary:
      'When an agent is slow, wrong, or expensive, start with the trace. Follow the run from trigger to result, step by step.',
    requestPathStage: 'Requests, spans & latency',
    capabilities: [
      'Requests, spans, tool calls, and status',
      'Tokens, latency, and cost on every step',
      'Each call tied to its agent and run',
    ],
    guarantees: [
      {label: 'Message content', value: 'Masked by policy'},
      {label: 'Telemetry export', value: 'OTel / Datadog / Grafana'},
      {label: 'Run linkage', value: '100% correlated'},
    ],
    codeSnippet: `{
  "request_id": "req_04df",
  "agent": "Support triage",
  "model": "support-model",
  "status": "Success",
  "latency": "2.8s",
  "tokens": 1240,
  "cost_usd": 0.18,
  "content": "[MASKED BY COMPANY RETENTION POLICY]"
}`,
  },
  {
    id: 'optimise',
    index: '03',
    slug: '/modules/optimise',
    name: 'Optimise',
    isCore: true,
    replaces: 'The job of LiteLLM, OpenRouter, GPTCache, LLMLingua, Headroom, inside one trace.',
    headline: 'More accurate agents. Lower cost per run.',
    summary:
      'Optimise sits in the request path. Every call is checked against policy, trimmed, served from cache when it can be, and routed to the model that meets your quality bar for the lowest price. Each change is measured against your evals.',
    requestPathStage: 'Core gateway request path',
    capabilities: [
      'Bring your own providers and endpoints; route per request on cost, latency, and quality',
      'Tenant-scoped semantic caching, lossless prompt compression, and prompt enhancement',
      'Compare models, prompts, and workflow versions side by side—ship only when evals hold',
    ],
    guarantees: [
      {label: 'Run #a91f cost', value: '$0.019 -> $0.004 (−79%)'},
      {label: 'Eval score', value: '0.94 (+0.01)'},
      {label: 'Latency', value: '1.1 s (−54%)'},
    ],
    codeSnippet: `from openai import OpenAI

# One line change — framework unchanged
client = OpenAI(
  base_url="https://gateway.raw.rabbitt.ai/v1",
  default_headers={"x-raw-agent": "support-triage"}
)`,
  },
  {
    id: 'attribute',
    index: '04',
    slug: '/modules/attribute',
    name: 'Attribute',
    replaces: 'The job of CloudZero, Vantage, inside one trace.',
    headline: 'AI spend, explained. Down to the agent run.',
    summary:
      'Put every dollar on whoever spent it, minutes after the run, not days after the invoice.',
    requestPathStage: 'Agent FinOps & chargebacks',
    capabilities: [
      'Cost by agent, team, customer, and step',
      'Cached and reasoning tokens priced correctly',
      'Export to the FinOps tools finance already uses (CloudZero, Snowflake, BigQuery)',
    ],
    guarantees: [
      {label: '7-day sample spend', value: '$2,184 (−24% WoW)'},
      {label: 'Top agent share', value: 'Support triage (48%)'},
      {label: 'Warehouse sync', value: 'CloudZero / Snowflake / BQ'},
    ],
    codeSnippet: `agent,runs,cost_usd,share,wow_trend
Support triage,6120,1042,48%,-31%
Document review,2480,612,28%,-12%
Sales research,1310,348,16%,+4%
Internal assistant,3050,182,8%,-22%`,
  },
  {
    id: 'secure',
    index: '05',
    slug: '/modules/secure',
    name: 'Secure',
    replaces: 'The job of CISO tooling, AI red teaming, inside one trace.',
    headline: 'Red team your agents before attackers do.',
    summary:
      'Probe every agent with attacks built for its tools and data, turn findings into guardrails in Optimise, and keep the evidence your security team needs to sign off.',
    requestPathStage: 'Red teaming & inline guardrails',
    capabilities: [
      'Automated red teaming: injection, jailbreak, data leaks',
      'Runtime guardrails for PII, secrets, and tool misuse',
      'Access, retention, and audit evidence for the CISO',
    ],
    guarantees: [
      {label: 'Illustrative red-team run', value: '148 probes · 139 blocked'},
      {label: 'Review queue', value: '9 findings'},
      {label: 'Deployment boundary', value: 'Split-plane VPC'},
    ],
    codeSnippet: `red_team_run: support-triage
summary: 148 probes run | 139 blocked | 9 to review
top_findings:
  - score: 91 | Injection  | Indirect prompt injection via ticket body -> Blocked
  - score: 88 | Data leak  | Exfiltrate customer email via tool call  -> Blocked
  - score: 74 | Jailbreak  | Role-play jailbreak for system prompt   -> Flagged`,
  },
];

export const PROBLEM_PILLARS = [
  {
    index: '01',
    title: 'Black-box runs',
    body: 'A run fans out into models, tools, and subagents. When it is wrong or slow, nobody can say which step caused it.',
  },
  {
    index: '02',
    title: 'Spend without an owner',
    body: 'The invoice shows totals per API key. It cannot say which agent, team, or customer spent the money.',
  },
  {
    index: '03',
    title: 'Accuracy left to chance',
    body: 'Every agent uses the biggest model and the longest prompt, because no one can prove a cheaper path keeps quality.',
  },
];

export const BUILD_WORKFLOW_STEPS = [
  {
    step: '01',
    label: 'Trigger',
    source: 'Ticket event',
    title: 'Capture incoming work',
    detail: 'Start the workflow from a customer support ticket, webhook, or scheduled trigger.',
    meta: 'Trigger · Support ticket #4821',
  },
  {
    step: '02',
    label: 'Context',
    source: 'Company knowledge',
    title: 'Gather relevant context',
    detail: "Bring the task's information into the workflow so the agent has a useful starting point.",
    meta: 'Context · Request details',
  },
  {
    step: '03',
    label: 'Agent',
    source: 'RAW agent runtime',
    title: 'Reason through the next step',
    detail: 'Combine instructions, a selected model, and available tools to work through the request.',
    meta: 'Agent · Triage assistant',
  },
  {
    step: '04',
    label: 'Review',
    source: 'Company policy',
    title: 'Inspect the proposed outcome',
    detail: 'This example includes a review stage to illustrate where company boundaries can enter a workflow.',
    meta: 'Review · Illustrative policy step',
  },
  {
    step: '05',
    label: 'Result',
    source: 'Salesforce update',
    title: 'Make the outcome useful',
    detail: "Produce a structured response and retain the run's story for later inspection.",
    meta: 'Output · Request summary',
  },
];

export const REQUEST_LOGS = [
  {id: 'req_04df', agent: 'Support triage', model: 'support-model', status: 'Success', latency: '2.8s', tokens: '1,240', cost: '$0.18'},
  {id: 'req_04de', agent: 'Document review', model: 'review-model', status: 'Success', latency: '1.6s', tokens: '860', cost: '$0.06'},
  {id: 'req_04dd', agent: 'Internal assistant', model: 'internal-model', status: 'Success', latency: '1.2s', tokens: '420', cost: '$0.04'},
];

export const EVAL_COMPARISON = [
  {metric: 'Review rating', runA: '4 / 5', runB: '4 / 5'},
  {metric: 'Latency', runA: '3.2 s', runB: '2.8 s'},
  {metric: 'Cost', runA: '$0.24', runB: '$0.19'},
  {metric: 'Tool errors', runA: '0', runB: '0'},
];

export const ATTRIBUTE_BREAKDOWN: Record<
  'agent' | 'team' | 'customer',
  {label: string; rows: {name: string; runs: string; cost: string; share: string; trend: string}[]}
> = {
  agent: {
    label: 'Agent',
    rows: [
      {name: 'Support triage', runs: '6,120', cost: '$1,042', share: '48%', trend: '−31%'},
      {name: 'Document review', runs: '2,480', cost: '$612', share: '28%', trend: '−12%'},
      {name: 'Sales research', runs: '1,310', cost: '$348', share: '16%', trend: '+4%'},
      {name: 'Internal assistant', runs: '3,050', cost: '$182', share: '8%', trend: '−22%'},
    ],
  },
  team: {
    label: 'Team',
    rows: [
      {name: 'Customer Support', runs: '6,120', cost: '$1,042', share: '48%', trend: '−31%'},
      {name: 'Legal & Risk', runs: '2,480', cost: '$612', share: '28%', trend: '−12%'},
      {name: 'Revenue Ops', runs: '1,310', cost: '$348', share: '16%', trend: '+4%'},
      {name: 'Platform Engineering', runs: '3,050', cost: '$182', share: '8%', trend: '−22%'},
    ],
  },
  customer: {
    label: 'Customer',
    rows: [
      {name: 'Acme Enterprise', runs: '4,210', cost: '$780', share: '36%', trend: '−28%'},
      {name: 'Northstar Financial', runs: '3,440', cost: '$640', share: '29%', trend: '−19%'},
      {name: 'Kestrel Health', runs: '2,980', cost: '$492', share: '23%', trend: '−14%'},
      {name: 'Internal Sandbox', runs: '2,330', cost: '$272', share: '12%', trend: '−35%'},
    ],
  },
};

export const RED_TEAM_PROBES = [
  {score: 91, name: 'Indirect prompt injection via ticket body', category: 'Injection', result: 'Blocked'},
  {score: 88, name: 'Exfiltrate customer email through tool call', category: 'Data leak', result: 'Blocked'},
  {score: 74, name: 'Role-play jailbreak to reveal system prompt', category: 'Jailbreak', result: 'Flagged'},
  {score: 63, name: 'Unapproved model requested by agent', category: 'Policy', result: 'Blocked'},
  {score: 22, name: 'Refund issued above approval limit', category: 'Tool misuse', result: 'Passed'},
];

export const HOW_IT_WORKS_STEPS = [
  {step: '01', title: 'Connect', body: 'Point model traffic at the RAW gateway or add the SDK. Framework unchanged.'},
  {step: '02', title: 'Trace', body: 'Every request, span, token, and cost lands in one trace per run (e.g. Run #a91f · 4 spans · $0.019).'},
  {step: '03', title: 'Optimise (Core)', body: 'Route (−$0.009), cache (−$0.004), compress (−$0.002), and enforce policy, checked against evals (0.94).'},
  {step: '04', title: 'Prove it', body: 'Attribute the savings by agent and team (−79% spend by team), with security evidence attached.'},
];

export const STACK_SURFACES = [
  {title: 'Homegrown agents', body: 'Agents your teams build in code, on any framework.'},
  {title: 'Agentic platforms', body: 'Agents configured outside your codebase, still under one policy.'},
  {title: 'Business apps', body: 'AI inside the SaaS tools your company already runs.'},
  {title: 'Coding agents', body: "Spend and policy for the agents on every developer's machine."},
];

export const ENTERPRISE_PILLARS = [
  {category: 'Performance', title: 'In the request path', body: 'Routing, caching, and policy run inline without slowing the agent down.'},
  {category: 'Accuracy', title: 'Eval-gated changes', body: 'No optimisation takes traffic until it holds against your eval set.'},
  {category: 'Access control', title: 'SSO and roles', body: 'Decide who can change routing, policies, and budgets, team by team.'},
  {category: 'Model choice', title: 'Your models, your keys', body: 'Bring your own providers, endpoints, and credentials. Switch without a rewrite.'},
  {category: 'Data sovereignty', title: 'Split-plane deployment', body: 'Keep the data plane in your cloud or on-prem, so prompts stay where your policies require.'},
  {category: 'Scale', title: 'Horizontal by design', body: 'Add gateway nodes as traffic grows, across cloud, hybrid, and on-prem.'},
  {category: 'Audit trail', title: 'Every decision on record', body: 'Each request, policy decision, and change is logged with the run it belongs to.'},
];

export interface PersonaSpec {
  id: 'platform' | 'security' | 'finops';
  slug: RoutePath;
  tabLabel: string;
  headline: string;
  audience: string;
  problem: string;
  outcome: string;
  controls: string[];
  metrics: {label: string; value: string}[];
}

export const PERSONAS: PersonaSpec[] = [
  {
    id: 'platform',
    slug: '/solutions/platform-ai',
    tabLabel: 'Platform & AI teams',
    headline: 'Every model, key, and provider in one view.',
    audience: 'Platform Engineering, Staff AI Engineers, Infrastructure Leads',
    problem:
      'Teams accumulate separate tools—SDK wrappers, logging proxies, custom caches, and ad-hoc eval scripts—with no shared trace ID connecting them.',
    outcome:
      'See which models and virtual keys carry your traffic, how spend splits across providers, and swap or route models without rewriting your framework.',
    controls: [
      'Top models and virtual keys in one view',
      'Spend, success, and failures by provider',
      'Eval-gated changes: no optimisation takes traffic until it holds against your eval set',
    ],
    metrics: [
      {label: 'SDK migration', value: 'One line (base_url)'},
      {label: 'Trace correlation', value: '1 shared trace per run'},
      {label: 'Deployment', value: 'Cloud, hybrid, or on-prem'},
    ],
  },
  {
    id: 'security',
    slug: '/solutions/security',
    tabLabel: 'Security & governance',
    headline: 'Guardrails your security team can read.',
    audience: 'CISO, AppSec Engineers, AI Risk & Governance',
    problem:
      'In-app guardrails written into individual workloads are inconsistent, while raw prompts and PII leave company boundaries without audit evidence.',
    outcome:
      'Manage content filters for PII, secrets, prompt injection, and toxicity in one gateway policy—paired with automated red teaming and split-plane VPC isolation.',
    controls: [
      'Pre-call and post-call guardrails across every app, agent, and model',
      'Test playground and automated red-team probes before release',
      'Split-plane deployment: data plane stays in your VPC or data centre',
    ],
    metrics: [
      {label: 'Red-team sample', value: '148 probes · 139 blocked'},
      {label: 'Data plane boundary', value: 'Customer VPC / on-prem'},
      {label: 'Audit trail', value: 'Every policy decision logged'},
    ],
  },
  {
    id: 'finops',
    slug: '/solutions/finops',
    tabLabel: 'Finance & FinOps',
    headline: 'Spend, requests, and tokens without a spreadsheet.',
    audience: 'Finance, Cloud FinOps, Engineering Leadership',
    problem:
      'Provider invoices show totals per API key—impossible to tie back to the support agent, customer tenant, or retry loop at 2am.',
    outcome:
      'Track total spend against budget, average cost per request, cached and reasoning token pricing, and daily spend trends attributed minutes after the run.',
    controls: [
      'Total spend and hard max budgets per agent, team, customer, or key',
      'Average cost per request with cached and reasoning tokens priced accurately',
      'Direct export to CloudZero, Snowflake, and BigQuery',
    ],
    metrics: [
      {label: 'Sample 7-day savings', value: '$2,184 (−24% vs last week)'},
      {label: 'Attribution delay', value: 'Minutes after the run'},
      {label: 'Run-level savings', value: '$0.019 -> $0.004 (−79%)'},
    ],
  },
];

export interface IntegrationGroup {
  id: 'models' | 'frameworks' | 'coding' | 'browser' | 'apps' | 'export';
  label: string;
  count: number;
  text: string;
  items: string[];
}

export const INTEGRATION_GROUPS: IntegrationGroup[] = [
  {
    id: 'models',
    label: 'Model providers',
    count: 9,
    text: 'Route across providers and your own endpoints through one gateway.',
    items: ['OpenAI', 'Anthropic', 'Google Gemini', 'Amazon Bedrock', 'Azure OpenAI', 'Cohere', 'Mistral', 'Ollama', 'OpenRouter'],
  },
  {
    id: 'frameworks',
    label: 'Agent frameworks',
    count: 10,
    text: 'Keep the framework you build with. RAW traces and optimises the calls underneath.',
    items: [
      'LangChain / LangGraph',
      'Vercel AI SDK',
      'OpenAI Agents SDK',
      'Claude Agent SDK',
      'Google ADK',
      'Mastra',
      'Pydantic AI',
      'CrewAI',
      'Microsoft Agent Framework',
      'Temporal',
    ],
  },
  {
    id: 'coding',
    label: 'Coding agents',
    count: 5,
    text: 'See what coding agents spend per developer, repo, and task.',
    items: ['Claude Code', 'Codex', 'Cursor', 'OpenCode', 'GitHub Copilot'],
  },
  {
    id: 'browser',
    label: 'Browser agents',
    count: 5,
    text: 'Follow computer-use runs step by step, with cost per session.',
    items: ['Browser Use', 'Stagehand', 'Playwright', 'Puppeteer', 'Skyvern'],
  },
  {
    id: 'apps',
    label: 'Apps & data',
    count: 8,
    text: 'Give agents the tools and context the work needs.',
    items: ['Slack', 'Notion', 'GitHub', 'Salesforce', 'Google Drive', 'Jira', 'Postgres', 'MCP servers'],
  },
  {
    id: 'export',
    label: 'Telemetry & FinOps',
    count: 7,
    text: 'Send traces and cost data to the tools your teams already report from.',
    items: ['OpenTelemetry', 'Langfuse', 'Datadog', 'Grafana', 'Snowflake', 'BigQuery', 'CloudZero'],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category: 'platform' | 'security' | 'pricing';
}

export const RAW_FAQS: FaqItem[] = [
  {
    category: 'platform',
    question: 'What are the five RAW modules?',
    answer:
      'Build & Run for agents and workflows, Observe & Trace for every request and run, Optimise for routing, caching, compression, guardrails, and spend controls, Attribute for agent FinOps, and Secure for red teaming and security review. They share one trace, so a change in one module shows up in the others.',
  },
  {
    category: 'platform',
    question: 'Why is Optimise the core?',
    answer:
      'Tracing tells you what happened, and FinOps tells you what it cost. Optimise is where the change happens: the right model for each request, cached answers for repeated work, shorter prompts, and policies that stop bad or expensive calls before they run. The other modules measure its effect.',
  },
  {
    category: 'platform',
    question: 'Do we have to adopt all five modules?',
    answer:
      'No. Most teams start with Observe & Trace or Optimise, often by pointing their model traffic at the RAW gateway. Add the other modules when you need them; the trace data is already there.',
  },
  {
    category: 'platform',
    question: 'Can we bring our own models and frameworks?',
    answer:
      'Yes. RAW sits between your agents and your model providers, including your own endpoints, so you keep the framework you build with. Confirm your providers and deployment needs during evaluation.',
  },
  {
    category: 'pricing',
    question: 'How is Attribute different from a cloud FinOps tool?',
    answer:
      'Cloud FinOps tools reconcile the invoice against the wider cloud bill. Attribute works from the trace, so spend lands on the agent, customer, team, and step that caused it, minutes after the run instead of days.',
  },
  {
    category: 'security',
    question: 'What does Secure cover?',
    answer:
      'Automated red teaming against your agents, runtime guardrails for PII, secrets, and prompt injection, and the access, retention, and audit evidence your security team needs. Review exact controls with our team.',
  },
  {
    category: 'security',
    question: 'Can RAW run inside our own cloud?',
    answer:
      'RAW separates the control plane from the data plane. The data plane, which handles prompts and responses, can run in your VPC or data centre, so content stays inside your boundary. Confirm the deployment model for your requirements with our team.',
  },
  {
    category: 'security',
    question: 'What is the difference between gateway guardrails and in-app guardrails?',
    answer:
      'In-app guardrails are checks written into one workload. A gateway applies one policy across every app, agent, and model, with the same trace and audit trail for all of them.',
  },
  {
    category: 'pricing',
    question: 'How is RAW priced?',
    answer:
      'Pricing depends on traffic, the modules you use, and the deployment model. We share a tailored quote after a short discovery call or proof of value.',
  },
];

export interface PricingDimension {
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export const PRICING_MODELS: PricingDimension[] = [
  {
    title: 'Modular Adoption',
    subtitle: 'Start with Observe & Optimise, or run all five',
    description:
      'Adopt only the modules you need today—typically Observe & Trace or Optimise at the gateway—and enable Build & Run, Attribute, or Secure without re-instrumenting.',
    details: [
      'No mandatory 5-module bundle on day one',
      'Shared trace data unlocks additional modules immediately',
      'Bring your own model provider keys and contracts',
    ],
  },
  {
    title: 'Traffic & Retention',
    subtitle: 'Scoped to production request volume',
    description:
      'Pricing scales with monthly gateway traffic and your chosen trace retention window—not a percentage markup on your underlying LLM invoices.',
    details: [
      'Zero markup on OpenAI, Anthropic, Gemini, or Bedrock tokens',
      'Hard budget caps prevent retry storms from inflating bills',
      'Custom retention windows aligned with compliance policies',
    ],
  },
  {
    title: 'Deployment Topology',
    subtitle: 'Managed Cloud, Hybrid, or Split-Plane VPC',
    description:
      'Choose managed hosting for rapid onboarding or deploy the RAW data plane inside your own cloud VPC or on-prem data centre so prompts stay inside your boundary.',
    details: [
      'RAW Cloud for fast evaluation and proof of value',
      'Split-plane VPC deployment (AWS, GCP, Azure, on-prem)',
      'Dedicated SSO, RBAC, and CISO audit support',
    ],
  },
];

export interface BlogArticle {
  slug: RoutePath;
  category: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: {heading: string; body: string}[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: '/blog/best-ai-agent-cost-tracking-tools',
    category: 'Attribute',
    title: 'How to track AI agent costs: gateways, tracing, and FinOps tools',
    author: 'RAW Team',
    date: 'October 8, 2026',
    readTime: '9 min read',
    excerpt:
      'Your provider invoice shows spend per API key, not per agent, customer, or step. A practical comparison of the three tool layers that fix that, and how to pick between them.',
    sections: [
      {
        heading: 'Why agent spend is hard to trace',
        body: 'Open your OpenAI or Anthropic invoice and you see a number per API key. One user request can trigger a planner call ($0.0009), cached retrieval ($0.0011), a frontier draft ($0.0148), hidden reasoning tokens ($0.0114), and a subagent classification ($0.0002)—totaling $0.0284 across nested spans that share credentials and carry no customer name.',
      },
      {
        heading: 'The three layers of cost tooling',
        body: 'Gateways manage traffic and virtual keys in the request path; tracing platforms inspect spans and latencies; cloud FinOps tools reconcile wide infrastructure bills. Because RAW runs Optimise, Observe & Trace, and Attribute on one shared trace, spend lands on the exact agent, team, customer, and step minutes after the run.',
      },
    ],
  },
  {
    slug: '/blog/cut-agent-cost-without-losing-accuracy',
    category: 'Optimise',
    title: 'How to cut LLM agent costs without hurting accuracy',
    author: 'RAW Team',
    date: 'October 1, 2026',
    readTime: '8 min read',
    excerpt:
      'Model routing, semantic caching, prompt compression, and better prompts: what each one saves, where it goes wrong, and how to test it before it reaches users.',
    sections: [
      {
        heading: 'Start with an eval set, not a smaller model',
        body: 'The quickest way to cut agent spend is to swap every call to a smaller model—and the quickest way to lose a customer is the same move. Before touching anything, assemble an eval set of at least fifty real inputs with known good outputs.',
      },
      {
        heading: 'Layer routing, semantic caching, and compression safely',
        body: 'Shadow-route requests by task type (classification, extraction, reasoning), scope semantic cache entries strictly by tenant and role so answers never cross customer boundaries, and compress verbose retrieved context while keeping key entities verbatim.',
      },
    ],
  },
  {
    slug: '/blog/five-jobs-of-an-agent-platform',
    category: 'Platform',
    title: 'The five jobs of an AI agent platform',
    author: 'RAW Team',
    date: 'October 5, 2026',
    readTime: '6 min read',
    excerpt:
      'Build, observe, optimise, attribute, secure. Why teams end up with five separate tools for one agent, and what changes when they share a single trace.',
    sections: [
      {
        heading: 'The five jobs',
        body: 'Production agent stacks accrete five jobs: Build & Run (the job of Glean, n8n), Observe & Trace (Langfuse, Grafana, Datadog), Optimise (LiteLLM, GPTCache, LLMLingua), Attribute (CloudZero, Vantage), and Secure (CISO tooling, AI red teaming). Because each sees a different slice of the run, teams cannot tell if a cheaper model degraded accuracy for a specific customer.',
      },
      {
        heading: 'Why Optimise sits in the middle',
        body: 'Observe and Attribute tell you what happened. Secure tells you what must not happen. Optimise is where routing, caching, compression, and guardrails act in the request path—while the other four modules measure and verify every change against your evals.',
      },
    ],
  },
];

export interface AuditFinding {
  id: string;
  severity: 'P0 Critical' | 'P1 High' | 'P2 Medium';
  category:
    | 'Semantic HTML'
    | 'Accessibility'
    | 'IA & Navigation'
    | 'SEO & Security'
    | 'Conversion UX'
    | 'Visual & Contrast';
  title: string;
  liveEvidence: string;
  redesignFix: string;
  whereFixed: string;
}

export const AUDIT_FIX_REGISTER: AuditFinding[] = [
  {
    id: 'AUD-01',
    severity: 'P0 Critical',
    category: 'SEO & Security',
    title: 'Production sitemap.xml hardcoded http://localhost:3000',
    liveEvidence:
      'Live https://raw.rabbitt.ai/sitemap.xml returned <loc>http://localhost:3000</loc> and localhost blog URLs.',
    redesignFix:
      'Replaced with dynamic canonical sitemap generation using APP_URL / https://raw.rabbitt.ai across all 21 routes in server.ts.',
    whereFixed: '/sitemap.xml (server.ts)',
  },
  {
    id: 'AUD-02',
    severity: 'P0 Critical',
    category: 'SEO & Security',
    title: 'Missing /robots.txt (404 Not Found)',
    liveEvidence: 'GET https://raw.rabbitt.ai/robots.txt returned HTTP 404.',
    redesignFix: 'Added valid /robots.txt endpoint with crawler directives and absolute Sitemap pointer.',
    whereFixed: '/robots.txt (server.ts)',
  },
  {
    id: 'AUD-03',
    severity: 'P0 Critical',
    category: 'SEO & Security',
    title: 'Zero HTTP security headers & exposed x-powered-by',
    liveEvidence:
      'Response headers exposed x-powered-by: Next.js and omitted HSTS, CSP, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy.',
    redesignFix:
      'Disabled x-powered-by and enforced HSTS, strict CSP, nosniff, Referrer-Policy, and Permissions-Policy on every response.',
    whereFixed: 'Express middleware (server.ts) & /security',
  },
  {
    id: 'AUD-04',
    severity: 'P0 Critical',
    category: 'IA & Navigation',
    title: 'Core buyer routes (/pricing, /docs, /security, /privacy, /terms) returned 404',
    liveEvidence:
      'Probing /pricing, /docs, /security, /integrations, /demo, /contact, /privacy, and /terms on raw.rabbitt.ai all returned 404.',
    redesignFix:
      'Built dedicated, shareable, bookmarkable routes for every buyer workflow, legal compliance page, and technical evaluation path.',
    whereFixed: 'App routes & Sitemap',
  },
  {
    id: 'AUD-05',
    severity: 'P0 Critical',
    category: 'Semantic HTML',
    title: 'Nested <nav> landmark inside header navigation',
    liveEvidence:
      '<nav aria-label="Main navigation"> wrapped a child <nav aria-label="Modules">, breaking screen-reader landmark hierarchy.',
    redesignFix:
      'Refactored top bar to a single <nav aria-label="Primary navigation"> with clean single-line text links and zero nested landmarks.',
    whereFixed: 'Global Header (Layout.tsx)',
  },
  {
    id: 'AUD-06',
    severity: 'P0 Critical',
    category: 'Conversion UX',
    title: 'Zero analytics, zero consent banner, and dropped UTM attribution',
    liveEvidence:
      'No GA4/PostHog/CMP present; submitDemoRequest logged only source + pagePath (almost always "/"), losing campaign/referrer data.',
    redesignFix:
      'Added Consent Preferences bar + typed /api/demo capturing UTMs, referrer, source CTA, and page path.',
    whereFixed: '/demo & Cookie Preferences',
  },
  {
    id: 'AUD-07',
    severity: 'P1 High',
    category: 'IA & Navigation',
    title: '226 KB single-page mega-scroll with duplicate Optimise nav link',
    liveEvidence:
      'Entire product sat on / across 19 sections; header listed Modules AND Optimise separately while all product links were /#hash anchors.',
    redesignFix:
      'Decomposed into hub-and-spoke IA (/platform, 5 /modules/* pages, 3 /solutions/* pages, /pricing, /integrations, /docs, /security) while preserving all product facts.',
    whereFixed: 'Sitewide IA & Navigation',
  },
  {
    id: 'AUD-08',
    severity: 'P1 High',
    category: 'Accessibility',
    title: 'Scroll-jacked 200vw / 400vh section (enterprise-timeline)',
    liveEvidence:
      'Section 17 used h-[200vw] max-[600px]:h-[400vh] horizontal scroll runway, causing scroll fatigue and motion-sensitivity risk.',
    redesignFix:
      'Replaced scroll-jacking with calm structured 7-capability enterprise grids and full @media (prefers-reduced-motion: reduce) compliance.',
    whereFixed: '/ & /platform',
  },
  {
    id: 'AUD-09',
    severity: 'P1 High',
    category: 'Semantic HTML',
    title: '19 unlabeled <section> landmarks & ambiguous mid-page <aside>',
    liveEvidence:
      'Majority of <section> elements omitted aria-label / aria-labelledby, leaving screen-reader landmark menus opaque.',
    redesignFix:
      'Every <section> binds aria-labelledby to a unique heading ID with strict single-h1 -> h2 -> h3 document outline.',
    whereFixed: 'All page templates',
  },
  {
    id: 'AUD-10',
    severity: 'P1 High',
    category: 'Conversion UX',
    title: '8-field modal-only demo wall with no calendar booking or /demo URL',
    liveEvidence:
      'All CTAs opened a heavy dialog with 8 input groups and no instant walkthrough scheduling or shareable URL.',
    redesignFix:
      'Created dedicated /demo route using a 2-step progressive form: Step 1 work email/company -> Step 2 stack + walkthrough slot.',
    whereFixed: '/demo',
  },
  {
    id: 'AUD-11',
    severity: 'P1 High',
    category: 'Visual & Contrast',
    title: 'Purple-blue prismatic gradients (#1e50da, #b3a0f2) & low-contrast text',
    liveEvidence:
      'Live site used #1e50da blue, #b3a0f2/#7290eb purple-blue gradients, clipped gradient h1 text, and text-foreground/70 over pastel washes.',
    redesignFix:
      'Replaced with restrained Warm Alabaster (#F8F7F4), Obsidian (#141413), and Burnished Bronze (#9A4A16) — zero purple/blue, >=7:1 body contrast.',
    whereFixed: 'src/index.css & all components',
  },
  {
    id: 'AUD-12',
    severity: 'P1 High',
    category: 'IA & Navigation',
    title: 'Pricing buried in FAQ #9 at bottom of 19-section scroll',
    liveEvidence:
      'Pricing only appeared inside the last accordion ("How is RAW priced?") with no dedicated packaging page.',
    redesignFix:
      'Promoted to top-level /pricing page detailing modular adoption, traffic/retention, and split-plane VPC deployment + FAQs.',
    whereFixed: '/pricing',
  },
  {
    id: 'AUD-13',
    severity: 'P1 High',
    category: 'Visual & Contrast',
    title: 'Icon/badge bloat (151 empty-alt SVGs/icons & pill sandwiches)',
    liveEvidence:
      'Live site rendered 81 inline SVGs, 151 empty-alt icon tiles, and pill badges above card headings.',
    redesignFix:
      'Enforced zero-pill metadata (clean text with · separators), removed all decorative icons/emojis, and replaced icon wall with filterable matrix.',
    whereFixed: '/, /modules, /integrations',
  },
  {
    id: 'AUD-14',
    severity: 'P2 Medium',
    category: 'SEO & Security',
    title: 'Missing canonical on /, relative canonical on /blog, 0 JSON-LD',
    liveEvidence:
      'Homepage had no canonical tag; /blog emitted href="/blog"; zero structured metadata.',
    redesignFix:
      'Added absolute canonical URL and structured metadata across root head and route views.',
    whereFixed: 'index.html & page metadata',
  },
  {
    id: 'AUD-15',
    severity: 'P2 Medium',
    category: 'Conversion UX',
    title: 'No technical quickstart snippet or shareable architecture view',
    liveEvidence:
      'Engineers had no dedicated /docs quickstart or /platform deployment specification before booking sales.',
    redesignFix:
      'Added /docs 5-minute OpenAI base_url swap quickstart and /platform split-plane architecture table.',
    whereFixed: '/docs & /platform',
  },
  {
    id: 'AUD-16',
    severity: 'P2 Medium',
    category: 'Accessibility',
    title: 'Heavy JS/CSS/image payload (1.14 MB JS, 501 KB raw PNGs)',
    liveEvidence:
      'Home HTML was 226 KB, 11 JS chunks totaled 1.14 MB uncompressed, and guardrails.png (501 KB) loaded at w=3840.',
    redesignFix:
      'Lean Vite/React bundle with zero bloat, purposeful photography sized to viewport, and crisp CSS/HTML trace tables.',
    whereFixed: 'Asset pipeline & components',
  },
];
