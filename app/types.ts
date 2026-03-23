export type DataScope = 'product' | 'global';
export type DataSource = 'client' | 'ecosystem';
export type WidgetType = 'overview' | 'actions' | 'detailed';
export type WidgetSize = 'third' | 'two-thirds' | 'full';
export type ExecutionMode = 'on-load' | 'scheduled' | 'user-triggered';
export type CapabilityStatus = 'draft' | 'published';

export interface WidgetConfig {
  type: WidgetType;
  size: WidgetSize;
  executionMode: ExecutionMode;
  schedule: string;
  urgencyColors: boolean;
  peerComparison: boolean;
  feedbackEnabled: boolean;
  active: boolean;
}

export interface CapabilityAnalytics {
  impressions: number;
  interactions: number;
  thumbsUp: number;
  thumbsDown: number;
  lastServed: string | null;   // ISO timestamp, null = never served
  averageTokenUse: number;     // average tokens per run, 0 = no runs yet
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;           // ISO timestamp
  llm: string;                 // e.g. "claude-opus-4-6"
  tokens: number;
  outputSummary: string;       // brief description of what was rendered
}

export interface Capability {
  id: string;
  name: string;
  description: string;
  product: string;
  dataScope: DataScope;
  dataSources: DataSource[];
  draftPrompt: string;
  refinedPrompt: string;
  promptApproved: boolean;
  testRunComplete: boolean;
  widget: WidgetConfig;
  status: CapabilityStatus;
  embedCode: string;
  analytics: CapabilityAnalytics;
  auditLog: AuditLogEntry[];
  createdAt: string;
  updatedAt: string;
}

export const DILIGENT_PRODUCTS = [
  { id: 'boards', name: 'Boards & Governance', icon: '🏛️' },
  { id: 'entities', name: 'Entity Management', icon: '🏢' },
  { id: 'policy', name: 'Policy Manager', icon: '📋' },
  { id: 'risk', name: 'Risk & Compliance', icon: '🛡️' },
  { id: 'audit', name: 'Audit Management', icon: '🔍' },
  { id: 'esg', name: 'ESG & Sustainability', icon: '🌱' },
  { id: 'insider', name: 'Insider Risk Management', icon: '🔐' },
  { id: 'contracts', name: 'Contracts & Obligations', icon: '📄' },
  { id: 'connected-compliance', name: 'Connected Compliance', icon: '🔗' },
];

export function generateCapabilityId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `DDCC-${timestamp}-${random}`;
}

export function generateEmbedCode(capability: Capability): string {
  return `<script src="https://data.diligent.com/dd/embed.js"
  data-capability-id="${capability.id}"
  data-product="${capability.product}"
  data-size="${capability.widget.size}"
  data-type="${capability.widget.type}"
  data-mode="${capability.widget.executionMode}"
  data-theme="light"
  async>
</script>
<div id="ddcc-widget-${capability.id}"></div>`;
}

export function createNewCapability(): Capability {
  const id = generateCapabilityId();
  return {
    id,
    name: '',
    description: '',
    product: '',
    dataScope: 'product',
    dataSources: ['client'],
    draftPrompt: '',
    refinedPrompt: '',
    promptApproved: false,
    testRunComplete: false,
    widget: {
      type: 'overview',
      size: 'third',
      executionMode: 'scheduled',
      schedule: '24h',
      urgencyColors: true,
      peerComparison: false,
      feedbackEnabled: false,
      active: true,
    },
    status: 'draft',
    embedCode: '',
    analytics: {
      impressions: 0,
      interactions: 0,
      thumbsUp: 0,
      thumbsDown: 0,
      lastServed: null,
      averageTokenUse: 0,
    },
    auditLog: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

// Audit logs for published capabilities
const GEI_AUDIT_LOG: AuditLogEntry[] = [
  { id: 'gei-001', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 4831, outputSummary: 'Score: 71/100 · 5 actions · Peer: 72nd pct' },
  { id: 'gei-002', timestamp: new Date(Date.now() - 27 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 4762, outputSummary: 'Score: 69/100 · 6 actions · Peer: 70th pct' },
  { id: 'gei-003', timestamp: new Date(Date.now() - 51 * 60 * 60 * 1000).toISOString(), llm: 'claude-sonnet-4-6', tokens: 3104, outputSummary: 'Score: 68/100 · 5 actions · Peer: 69th pct' },
  { id: 'gei-004', timestamp: new Date(Date.now() - 75 * 60 * 60 * 1000).toISOString(), llm: 'claude-sonnet-4-6', tokens: 2991, outputSummary: 'Score: 67/100 · 7 actions · Peer: 67th pct' },
  { id: 'gei-005', timestamp: new Date(Date.now() - 99 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 4644, outputSummary: 'Score: 65/100 · 6 actions · Peer: 65th pct' },
  { id: 'gei-006', timestamp: new Date(Date.now() - 123 * 60 * 60 * 1000).toISOString(), llm: 'claude-sonnet-4-6', tokens: 3022, outputSummary: 'Score: 64/100 · 7 actions · Peer: 63rd pct' },
];

const DTE_AUDIT_LOG: AuditLogEntry[] = [
  { id: 'dte-001', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 5102, outputSummary: 'Follow-through: 58% · 4 stalled actions · 3 repeat deferrals' },
  { id: 'dte-002', timestamp: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 5044, outputSummary: 'Follow-through: 55% · 5 stalled actions · 2 repeat deferrals' },
  { id: 'dte-003', timestamp: new Date(Date.now() - 49 * 60 * 60 * 1000).toISOString(), llm: 'claude-sonnet-4-6', tokens: 3287, outputSummary: 'Follow-through: 52% · 6 stalled actions · 4 repeat deferrals' },
  { id: 'dte-004', timestamp: new Date(Date.now() - 73 * 60 * 60 * 1000).toISOString(), llm: 'claude-sonnet-4-6', tokens: 3198, outputSummary: 'Follow-through: 49% · 7 stalled actions · 3 repeat deferrals' },
];

const avgTokens = (log: AuditLogEntry[]) =>
  Math.round(log.reduce((s, e) => s + e.tokens, 0) / log.length);

export const MOCK_CAPABILITIES: Capability[] = [
  // ── 1: Governance Effectiveness Intelligence — PUBLISHED ──────────────────
  {
    id: 'DDCC-GEI001-BOARDS',
    name: 'Governance Effectiveness Intelligence',
    description: 'Turns board meeting activity into a structured evidence base that answers whether the board is governing well — based on agenda coverage, topic depth, and what peer organisations are prioritising.',
    product: 'boards',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'How effective is our governance and what does the evidence actually show?',
    refinedPrompt: `CAPABILITY: Governance Effectiveness Intelligence
CONTEXT: Drawing on cross-product data from all Diligent modules, with access to anonymised Diligent ecosystem benchmarks.

JOB TO BE DONE: Assess and communicate board governance effectiveness by synthesising meeting activity into a structured evidence base, structured to answer three questions for the client user:

1. HOW AM I DOING — Assess the board's current governance quality based on what meetings covered, how much time was spent on strategy vs. operations, and whether material risks received adequate attention
2. WHAT CAN I IMPROVE — Surface the highest-priority governance gaps: topics under-covered, risks not discussed, agenda patterns that suggest the board is operating below standard
3. HOW DO I DO THOSE THINGS — Provide specific, actionable guidance for closing those gaps, flagging where Diligent can assist

DATA INPUTS:
• Cross-product activity data (all Diligent modules)
• Client profile and organisational context
• Anonymised peer benchmarks from the Diligent ecosystem

OUTPUT REQUIREMENTS:

→ HOW AM I DOING
  - A governance effectiveness score (0–100) with quarterly trend indicator
  - 2–3 sentence plain-language assessment of governance quality
  - Peer percentile ranking vs. similar organisations
  - Governance Topical Index: breakdown of board time across risk, compliance, strategy, and operational minutiae

→ WHAT CAN I IMPROVE
  - 3–5 prioritised recommendations ranked by: governance risk exposure × (impact ÷ effort)
  - Each action tagged with: Impact level | Effort estimate | Regulatory requirement (Y/N)

→ HOW DO I DO IT
  - Step-by-step guidance for the top 2 recommendations
  - Identify steps that Diligent can automate or assist with
  - Include a clear call-to-action for Diligent-assisted activities

CONSTRAINTS:
- Prioritise regulatory requirements above best-practice improvements
- Use plain language suitable for both board-level and operational audiences
- Keep the summary scannable — this is a widget, not a report`,
    promptApproved: true,
    testRunComplete: true,
    widget: {
      type: 'overview',
      size: 'two-thirds',
      executionMode: 'scheduled',
      schedule: '7d',
      urgencyColors: true,
      peerComparison: true,
      feedbackEnabled: true,
      active: true,
    },
    status: 'published',
    embedCode: '',
    analytics: {
      impressions: 892,
      interactions: 241,
      thumbsUp: 198,
      thumbsDown: 14,
      lastServed: GEI_AUDIT_LOG[0].timestamp,
      averageTokenUse: avgTokens(GEI_AUDIT_LOG),
    },
    auditLog: GEI_AUDIT_LOG,
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },

  // ── 2: Risk Exposure & Coverage Index — PUBLISHED ─────────────────────────
  {
    id: 'DDCC-RCI002-BOARDS',
    name: 'Risk Exposure & Coverage Index',
    description: 'Analyses whether the board is discussing its highest-exposure risks with the frequency and depth they warrant, benchmarked against peer organisations facing similar risk profiles.',
    product: 'boards',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'Are we discussing our risks with the right frequency and depth?',
    refinedPrompt: `CAPABILITY: Risk Exposure & Coverage Index
CONTEXT: Drawing on cross-product data from all Diligent modules, with access to anonymised Diligent ecosystem benchmarks.

JOB TO BE DONE: Assess whether the board's risk discussions are proportionate to actual exposure levels, structured to answer three questions:

1. HOW AM I DOING — Map the organisation's top risk categories against board agenda coverage, surfacing mismatches between what is most exposed and what is most discussed
2. WHAT CAN I IMPROVE — Identify the risks receiving insufficient board attention relative to their exposure level and peer norms
3. HOW DO I DO THOSE THINGS — Provide specific guidance for rebalancing risk coverage in future agendas and board materials

OUTPUT REQUIREMENTS:

→ HOW AM I DOING
  - A risk coverage score (0–100) with trend
  - Peer percentile ranking vs. similar organisations
  - Risk coverage heatmap: exposure level vs. discussion frequency across top 8 risk categories

→ WHAT CAN I IMPROVE
  - 3–5 risks where coverage is materially below exposure level
  - Each flagged with: Exposure rating | Discussion frequency | Peer norm for this risk type

→ HOW DO I DO IT
  - Agenda restructuring recommendations for the next 2 board meetings
  - Suggested standing items to add or elevate based on risk profile
  - Diligent features that support structured risk reporting to the board`,
    promptApproved: true,
    testRunComplete: true,
    widget: {
      type: 'detailed',
      size: 'two-thirds',
      executionMode: 'scheduled',
      schedule: '7d',
      urgencyColors: true,
      peerComparison: true,
      feedbackEnabled: true,
      active: true,
    },
    status: 'published',
    embedCode: '',
    analytics: {
      impressions: 634,
      interactions: 187,
      thumbsUp: 154,
      thumbsDown: 19,
      lastServed: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      averageTokenUse: 4388,
    },
    auditLog: [
      { id: 'rci-001', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 4512, outputSummary: 'Coverage: 61/100 · 4 under-covered risks · Peer: 58th pct' },
      { id: 'rci-002', timestamp: new Date(Date.now() - 29 * 60 * 60 * 1000).toISOString(), llm: 'claude-opus-4-6', tokens: 4401, outputSummary: 'Coverage: 59/100 · 5 under-covered risks · Peer: 56th pct' },
      { id: 'rci-003', timestamp: new Date(Date.now() - 53 * 60 * 60 * 1000).toISOString(), llm: 'claude-sonnet-4-6', tokens: 3251, outputSummary: 'Coverage: 57/100 · 5 under-covered risks · Peer: 54th pct' },
    ],
    createdAt: new Date(Date.now() - 38 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },

  // ── 3: Decision-to-Execution Follow-Through — PUBLISHED ───────────────────
  {
    id: 'DDCC-DTE003-BOARDS',
    name: 'Decision-to-Execution Follow-Through',
    description: 'Tracks whether board resolutions and management commitments are being executed, surfacing stalled actions, repeat deferrals, and accountability gaps.',
    product: 'boards',
    dataScope: 'product',
    dataSources: ['client'],
    draftPrompt: 'Are board decisions actually being executed by management?',
    refinedPrompt: `CAPABILITY: Decision-to-Execution Follow-Through
CONTEXT: Scoped to Boards & Governance data.

JOB TO BE DONE: Track whether board resolutions and action items are being executed in a timely manner, structured to answer three questions:

1. HOW AM I DOING — Provide a follow-through rate across all open and recently closed board and committee actions, flagging patterns of deferral or incomplete execution
2. WHAT CAN I IMPROVE — Identify the specific actions and owners that represent the highest accountability risk, ranked by age, regulatory relevance, and repeat deferral count
3. HOW DO I DO THOSE THINGS — Provide escalation guidance and Diligent workflow options for closing the highest-risk open items

OUTPUT REQUIREMENTS:

→ HOW AM I DOING
  - A follow-through rate (% of actions closed on time) with 90-day trend
  - Average time-to-close vs. target
  - Count of actions deferred 2+ times (repeat deferral flag)

→ WHAT CAN I IMPROVE
  - 3–5 highest-risk open actions ranked by: age × regulatory relevance × deferral count
  - Each action tagged with: Owner | Days open | Times deferred | Regulatory (Y/N)

→ HOW DO I DO IT
  - Escalation path for each high-risk item
  - Diligent Actions features that can enforce deadline tracking and owner accountability`,
    promptApproved: true,
    testRunComplete: true,
    widget: {
      type: 'actions',
      size: 'third',
      executionMode: 'scheduled',
      schedule: '24h',
      urgencyColors: true,
      peerComparison: false,
      feedbackEnabled: true,
      active: true,
    },
    status: 'published',
    embedCode: '',
    analytics: {
      impressions: 1103,
      interactions: 389,
      thumbsUp: 312,
      thumbsDown: 31,
      lastServed: DTE_AUDIT_LOG[0].timestamp,
      averageTokenUse: avgTokens(DTE_AUDIT_LOG),
    },
    auditLog: DTE_AUDIT_LOG,
    createdAt: new Date(Date.now() - 52 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },

  // ── 4: Governance Effectiveness Benchmark — DRAFT (test done) ─────────────
  {
    id: 'DDCC-GEB004-BOARDS',
    name: 'Governance Effectiveness Benchmark',
    description: 'Compares governance quality across topical coverage, meeting cadence, and follow-through against anonymised peer organisations of similar size and sector.',
    product: 'boards',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'How do we compare to organisations like us across key governance dimensions?',
    refinedPrompt: `CAPABILITY: Governance Effectiveness Benchmark
CONTEXT: Drawing on cross-product data from all Diligent modules, with access to anonymised Diligent ecosystem benchmarks.

JOB TO BE DONE: Benchmark governance quality against peer organisations, structured to answer three questions:

1. HOW AM I DOING — Provide a multi-dimensional governance benchmark: where this organisation sits vs. peers across topical coverage, cadence, follow-through rate, and material quality
2. WHAT CAN I IMPROVE — Surface the dimensions where the gap to peer median is largest and most addressable
3. HOW DO I DO THOSE THINGS — Provide specific steps to close each identified gap, with reference to how leading peer organisations typically address them

OUTPUT REQUIREMENTS:

→ HOW AM I DOING
  - Overall peer percentile rank with 2-sentence narrative
  - Benchmarked dimensions: agenda topic balance | meeting cadence | action follow-through | pre-read quality
  - Callout of strongest and weakest dimensions vs. peer median

→ WHAT CAN I IMPROVE
  - 3–5 benchmark gaps ranked by: gap size × attainability × governance impact
  - Each flagged with: Current position | Peer median | Top quartile threshold

→ HOW DO I DO IT
  - Practical steps to move from current position toward peer median on the top 2 dimensions
  - Diligent features that support each improvement`,
    promptApproved: true,
    testRunComplete: true,
    widget: {
      type: 'detailed',
      size: 'full',
      executionMode: 'scheduled',
      schedule: '30d',
      urgencyColors: false,
      peerComparison: true,
      feedbackEnabled: true,
      active: false,
    },
    status: 'draft',
    embedCode: '',
    analytics: { impressions: 0, interactions: 0, thumbsUp: 0, thumbsDown: 0, lastServed: null, averageTokenUse: 0 },
    auditLog: [],
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },

  // ── 5: Dogs Not Barking Index — DRAFT (prompt approved, not tested) ────────
  {
    id: 'DDCC-DNB005-BOARDS',
    name: 'Dogs Not Barking Index',
    description: 'Identifies governance blind spots by comparing what the board is not discussing against external signals and topics that peer organisations are treating as urgent.',
    product: 'boards',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'What risks are we not talking about that we should be?',
    refinedPrompt: `CAPABILITY: Dogs Not Barking Index
CONTEXT: Drawing on cross-product data from all Diligent modules, with access to anonymised Diligent ecosystem benchmarks.

JOB TO BE DONE: Surface governance blind spots by identifying topics and risks that are absent from board discussions but present in peer agendas and external risk signals, structured to answer three questions:

1. HOW AM I DOING — Establish a blind spot profile: topics not discussed in the last two quarters that are appearing with increasing frequency in peer board agendas
2. WHAT CAN I IMPROVE — Rank identified blind spots by the combination of external signal strength and the board's current silence on the topic
3. HOW DO I DO THOSE THINGS — Provide guidance on how to introduce each blind spot into the governance agenda, with suggested framing and supporting materials

OUTPUT REQUIREMENTS:

→ HOW AM I DOING
  - Blind spot count with trend (how many new topics emerging in peer agendas but absent from this board)
  - Top 3 blind spots with: topic description | peer agenda frequency | signal strength | last time discussed (if ever)

→ WHAT CAN I IMPROVE
  - 3–5 blind spots ranked by: peer urgency signal × time since last board discussion
  - Each flagged with: Topic category | Risk vector | Peer adoption rate

→ HOW DO I DO IT
  - For each blind spot: a suggested agenda item framing and owner recommendation
  - Reference to relevant Diligent resources or templates`,
    promptApproved: true,
    testRunComplete: false,
    widget: {
      type: 'overview',
      size: 'third',
      executionMode: 'scheduled',
      schedule: '7d',
      urgencyColors: true,
      peerComparison: true,
      feedbackEnabled: false,
      active: false,
    },
    status: 'draft',
    embedCode: '',
    analytics: { impressions: 0, interactions: 0, thumbsUp: 0, thumbsDown: 0, lastServed: null, averageTokenUse: 0 },
    auditLog: [],
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },

  // ── 6: Market Signals Intelligence — DRAFT (early stage) ─────────────────
  {
    id: 'DDCC-MSI006-BOARDS',
    name: 'Market Signals Intelligence',
    description: 'Surfaces what external market signals — regulatory trends, sector events, peer disclosures — are telling the board and how those signals connect to existing governance gaps.',
    product: 'boards',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'What are market signals telling us that the board should be aware of?',
    refinedPrompt: '',
    promptApproved: false,
    testRunComplete: false,
    widget: {
      type: 'overview',
      size: 'two-thirds',
      executionMode: 'user-triggered',
      schedule: '7d',
      urgencyColors: true,
      peerComparison: true,
      feedbackEnabled: false,
      active: false,
    },
    status: 'draft',
    embedCode: '',
    analytics: { impressions: 0, interactions: 0, thumbsUp: 0, thumbsDown: 0, lastServed: null, averageTokenUse: 0 },
    auditLog: [],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
