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

// Mock audit log entries for the published compliance capability
const COMP_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: 'log-001',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-opus-4-6',
    tokens: 4218,
    outputSummary: 'Score: 74/100 · 5 actions · Peer: 68th pct',
  },
  {
    id: 'log-002',
    timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-opus-4-6',
    tokens: 4105,
    outputSummary: 'Score: 72/100 · 5 actions · Peer: 65th pct',
  },
  {
    id: 'log-003',
    timestamp: new Date(Date.now() - 50 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-sonnet-4-6',
    tokens: 2843,
    outputSummary: 'Score: 71/100 · 4 actions · Peer: 65th pct',
  },
  {
    id: 'log-004',
    timestamp: new Date(Date.now() - 74 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-sonnet-4-6',
    tokens: 2761,
    outputSummary: 'Score: 69/100 · 6 actions · Peer: 62nd pct',
  },
  {
    id: 'log-005',
    timestamp: new Date(Date.now() - 98 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-sonnet-4-6',
    tokens: 2934,
    outputSummary: 'Score: 70/100 · 5 actions · Peer: 63rd pct',
  },
  {
    id: 'log-006',
    timestamp: new Date(Date.now() - 122 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-opus-4-6',
    tokens: 4387,
    outputSummary: 'Score: 68/100 · 7 actions · Peer: 61st pct',
  },
  {
    id: 'log-007',
    timestamp: new Date(Date.now() - 146 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-opus-4-6',
    tokens: 4102,
    outputSummary: 'Score: 67/100 · 6 actions · Peer: 60th pct',
  },
  {
    id: 'log-008',
    timestamp: new Date(Date.now() - 170 * 60 * 60 * 1000).toISOString(),
    llm: 'claude-sonnet-4-6',
    tokens: 2698,
    outputSummary: 'Score: 65/100 · 7 actions · Peer: 58th pct',
  },
];

const COMP_AVG_TOKENS = Math.round(
  COMP_AUDIT_LOG.reduce((s, e) => s + e.tokens, 0) / COMP_AUDIT_LOG.length
);

export const MOCK_CAPABILITIES: Capability[] = [
  {
    id: 'DDCC-M8X2A1-COMP',
    name: 'Compliance Health Monitor',
    description: 'Tracks policy compliance status across the organisation and surfaces overdue items with prioritised remediation actions.',
    product: 'policy',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'Show how well we are doing with our policies',
    refinedPrompt: `CAPABILITY: Compliance Health Monitor
CONTEXT: Evaluate the organisation's current policy compliance posture and communicate actionable insights.

JOB TO BE DONE: Assess and communicate policy compliance performance by:
1. Analysing policy review completion rates, overdue items, and expiry schedules
2. Benchmarking against peer organisations in the Diligent ecosystem (anonymised)
3. Identifying the highest-impact gaps based on regulatory exposure

OUTPUT REQUIREMENTS:
→ HOW AM I DOING: A compliance health score (0-100) with 30-day trend, 2-sentence executive summary, and peer percentile ranking
→ WHAT TO IMPROVE: Top 3-5 prioritised actions ranked by regulatory risk × remediation effort ratio
→ HOW TO DO IT: For each action, provide step-by-step guidance and flag where Diligent can automate or assist

CONSTRAINTS: Flag any items with regulatory deadlines separately. Use plain language suitable for board-level communication.`,
    promptApproved: true,
    testRunComplete: true,
    widget: {
      type: 'overview',
      size: 'third',
      executionMode: 'scheduled',
      schedule: '24h',
      urgencyColors: true,
      peerComparison: true,
      feedbackEnabled: true,
      active: true,
    },
    status: 'published',
    embedCode: '',
    analytics: {
      impressions: 1247,
      interactions: 342,
      thumbsUp: 287,
      thumbsDown: 23,
      lastServed: COMP_AUDIT_LOG[0].timestamp,
      averageTokenUse: COMP_AVG_TOKENS,
    },
    auditLog: COMP_AUDIT_LOG,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'DDCC-N9Y3B2-BOARD',
    name: 'Board Effectiveness Score',
    description: 'Measures board meeting cadence, attendance, document preparation quality and compares against governance best practice.',
    product: 'boards',
    dataScope: 'global',
    dataSources: ['client', 'ecosystem'],
    draftPrompt: 'How effective is our board governance compared to best practice?',
    refinedPrompt: `CAPABILITY: Board Effectiveness Score
CONTEXT: Evaluate board governance quality and effectiveness against peer organisations and industry standards.

JOB TO BE DONE: Assess board governance performance by:
1. Analysing meeting frequency, quorum rates, pre-read delivery timing, and action item completion
2. Comparing against anonymised peer data from the Diligent ecosystem
3. Identifying governance gaps relative to regulatory expectations and best practice

OUTPUT REQUIREMENTS:
→ HOW AM I DOING: A board effectiveness score (0-100) with quarterly trend, peer percentile, and key highlights
→ WHAT TO IMPROVE: 3-5 prioritised governance improvements ranked by impact on stakeholder trust and compliance
→ HOW TO DO IT: Specific, actionable steps with Diligent Boards feature references where applicable

CONSTRAINTS: Separate regulatory requirements from best-practice recommendations. Flag any items within 30 days of a board meeting.`,
    promptApproved: true,
    testRunComplete: false,
    widget: {
      type: 'detailed',
      size: 'two-thirds',
      executionMode: 'scheduled',
      schedule: '7d',
      urgencyColors: true,
      peerComparison: true,
      feedbackEnabled: false,
      active: false,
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
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
