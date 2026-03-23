'use client';
import { useState } from 'react';
import { Capability, DILIGENT_PRODUCTS } from '../../types';

interface Props {
  capability: Capability;
  onUpdate: (updates: Partial<Capability>) => void;
}

type RunState = 'idle' | 'running' | 'done';

const MOCK_ACTIONS = [
  {
    id: 1,
    level: 'high',
    regulatory: true,
    title: 'Review 8 overdue policy documents',
    impact: 'High',
    effort: 'Low',
    detail: `Step 1: Navigate to Policy Manager → Policies → Filter by "Overdue"\nStep 2: Assign a reviewer to each overdue item\nStep 3: Set a review deadline no more than 14 days out\n\nDiligent can automatically notify assigned reviewers and track completion progress.`,
  },
  {
    id: 2,
    level: 'high',
    regulatory: true,
    title: 'Schedule Q2 board meeting before deadline',
    impact: 'High',
    effort: 'Low',
    detail: `Step 1: Open Diligent Boards → Meeting Scheduler\nStep 2: Send availability request to board members\nStep 3: Confirm venue/format and issue invitations with agenda\n\nDiligent Boards can prepare the meeting pack automatically from existing materials.`,
  },
  {
    id: 3,
    level: 'medium',
    regulatory: false,
    title: 'Update 3 expiring compliance certifications',
    impact: 'Medium',
    effort: 'Medium',
    detail: `Step 1: Identify which certifications expire within 90 days\nStep 2: Engage certification bodies to initiate renewal\nStep 3: Upload renewed certificates to the document library`,
  },
  {
    id: 4,
    level: 'medium',
    regulatory: false,
    title: 'Complete mandatory insider risk training',
    impact: 'Medium',
    effort: 'Low',
    detail: `Step 1: Access the Learning Management System via Diligent\nStep 2: Assign training modules to incomplete staff members\nStep 3: Set a completion deadline and monitor progress`,
  },
  {
    id: 5,
    level: 'low',
    regulatory: false,
    title: 'Review conflict of interest declarations',
    impact: 'Low',
    effort: 'Low',
    detail: `Step 1: Pull the list of outstanding declarations from Entity Management\nStep 2: Follow up with individuals who have not completed their annual declaration\nStep 3: Escalate unresolved conflicts to the compliance team`,
  },
];

const levelColors = {
  high: { bg: 'var(--danger-light)', border: 'var(--danger-border)', text: 'var(--danger)', dot: 'var(--danger)', badge: 'var(--danger-light)' },
  medium: { bg: 'var(--warning-light)', border: 'var(--warning-border)', text: 'var(--warning)', dot: 'var(--warning)', badge: 'var(--warning-light)' },
  low: { bg: 'var(--ai-light)', border: 'var(--ai-border)', text: 'var(--ai-accent)', dot: 'var(--ai-accent)', badge: 'var(--ai-light)' },
};

export default function Step4TestRun({ capability, onUpdate }: Props) {
  const [runState, setRunState] = useState<RunState>(capability.testRunComplete ? 'done' : 'idle');
  const [expandedAction, setExpandedAction] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const product = DILIGENT_PRODUCTS.find(p => p.id === capability.product);

  const handleRunTest = () => {
    setRunState('running');
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setRunState('done');
          onUpdate({ testRunComplete: true });
          return 100;
        }
        return p + Math.random() * 12;
      });
    }, 120);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
          Test & review output
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Run your approved prompt against live data to preview what users will see. Review the output before proceeding to widget configuration.
        </p>
      </div>

      {!capability.promptApproved && (
        <div style={{
          background: 'var(--warning-light)', border: '1px solid var(--warning-border)',
          borderRadius: 'var(--radius)', padding: '12px 16px',
          fontSize: 13, color: 'var(--warning)',
          display: 'flex', gap: 8, alignItems: 'center',
        }}>
          <span>⚠️</span>
          <span>Your prompt hasn't been approved yet. Go back to Step 3 to refine and approve it before testing.</span>
        </div>
      )}

      {runState === 'idle' && (
        <div style={{
          background: 'var(--surface)',
          border: '2px dashed var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '40px 32px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
        }}>
          <div style={{ fontSize: 48 }}>🧪</div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>
              Ready to run a test
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 360 }}>
              This will execute your prompt against{' '}
              {capability.dataScope === 'global' ? 'cross-product data' : `${product?.name ?? 'product'} data`}
              {capability.dataSources.includes('ecosystem') ? ' and ecosystem benchmarks' : ''}.
              Results are simulated for this prototype.
            </div>
          </div>
          <button
            onClick={handleRunTest}
            disabled={!capability.promptApproved}
            style={{
              background: capability.promptApproved ? 'var(--primary)' : 'var(--elevated)',
              color: capability.promptApproved ? 'white' : 'var(--text-subtle)',
              border: 'none',
              borderRadius: 'var(--radius)',
              padding: '12px 28px',
              fontSize: 14,
              fontWeight: 600,
              cursor: capability.promptApproved ? 'pointer' : 'not-allowed',
            }}
          >
            ▶ Run test
          </button>
        </div>
      )}

      {runState === 'running' && (
        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '32px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>
            Querying data and generating insight...
          </div>
          <div style={{ width: '100%', maxWidth: 360 }}>
            <div style={{
              background: 'var(--elevated)', borderRadius: 99, height: 8, overflow: 'hidden',
            }}>
              <div style={{
                background: 'linear-gradient(90deg, var(--primary), var(--ai-accent))',
                height: '100%',
                width: `${Math.min(progress, 100)}%`,
                borderRadius: 99,
                transition: 'width 0.2s ease',
              }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-subtle)', marginTop: 8 }}>
              {progress < 30 ? 'Fetching data...' : progress < 60 ? 'Running analysis...' : progress < 85 ? 'Generating recommendations...' : 'Finalising output...'}
            </div>
          </div>
        </div>
      )}

      {runState === 'done' && (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Section 1: How am I doing */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}>
            <div style={{
              background: 'var(--primary)',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <span style={{ color: 'white', fontSize: 16 }}>📊</span>
              <span style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>1 — How am I doing?</span>
            </div>
            <div style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: 48, fontWeight: 800, color: 'var(--success)',
                    lineHeight: 1, fontVariantNumeric: 'tabular-nums',
                  }}>74</div>
                  <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>out of 100</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{
                      background: 'var(--success-light)', color: 'var(--success)',
                      fontSize: 11, fontWeight: 600,
                      padding: '2px 8px', borderRadius: 99,
                    }}>↑ +5 this quarter</span>
                    {capability.dataSources.includes('ecosystem') && (
                      <span style={{
                        background: 'var(--ai-light)', color: 'var(--ai-accent)',
                        fontSize: 11, fontWeight: 600,
                        padding: '2px 8px', borderRadius: 99,
                      }}>68th percentile of peers</span>
                    )}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    Overall governance posture is <strong>good</strong> and trending upward. Policy adherence is strong across most domains, but 8 documents are overdue for review — two of which carry regulatory significance. Board meeting cadence has declined versus last quarter.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: What to improve */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}>
            <div style={{
              background: 'var(--warning)',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <span style={{ color: 'white', fontSize: 16 }}>⚡</span>
              <span style={{ color: 'white', fontWeight: 700, fontSize: 14 }}>2 — What can I improve?</span>
            </div>
            <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {MOCK_ACTIONS.map((action) => {
                const colors = levelColors[action.level as keyof typeof levelColors];
                const isExpanded = expandedAction === action.id;
                return (
                  <div key={action.id} style={{
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                    borderRadius: 'var(--radius)',
                    overflow: 'hidden',
                  }}>
                    <button
                      onClick={() => setExpandedAction(isExpanded ? null : action.id)}
                      style={{
                        width: '100%',
                        background: 'none',
                        border: 'none',
                        padding: '10px 14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        textAlign: 'left',
                      }}
                    >
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: colors.dot, flexShrink: 0 }} />
                      <span style={{ flex: 1, fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>
                        {action.title}
                      </span>
                      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                        {action.regulatory && (
                          <span style={{
                            fontSize: 10, fontWeight: 600,
                            background: 'var(--danger-light)', color: 'var(--danger)',
                            padding: '1px 6px', borderRadius: 4,
                          }}>Regulatory</span>
                        )}
                        <span style={{
                          fontSize: 10, fontWeight: 600, padding: '1px 6px', borderRadius: 4,
                          background: colors.badge, color: colors.text,
                        }}>
                          {action.impact} impact
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--text-subtle)', marginLeft: 4 }}>
                          {isExpanded ? '▲' : '▼'}
                        </span>
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="animate-fade-in" style={{
                        padding: '0 14px 12px 14px',
                        borderTop: `1px solid ${colors.border}`,
                      }}>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6, whiteSpace: 'pre-line', paddingTop: 10 }}>
                          {action.detail.split('\n\n')[0]}
                        </div>
                        <button style={{
                          marginTop: 10, fontSize: 11, fontWeight: 600,
                          background: 'var(--ai-accent)', color: 'white', border: 'none',
                          borderRadius: 6, padding: '5px 12px', cursor: 'pointer',
                          display: 'inline-flex', alignItems: 'center', gap: 5,
                        }}>
                          ✦ See how Diligent can help →
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feedback row */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
                Happy with this output?
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                If not, go back to Step 3 to edit your prompt or Step 2 to change data sources.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => onUpdate({ testRunComplete: false })}
                style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)', padding: '8px 16px',
                  fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--text-muted)',
                }}
              >
                ← Refine
              </button>
              <div style={{
                background: 'var(--success-light)', border: '1px solid var(--success-border)',
                borderRadius: 'var(--radius)', padding: '8px 16px',
                fontSize: 13, fontWeight: 600, color: 'var(--success)',
                display: 'flex', alignItems: 'center', gap: 6,
              }}>
                ✓ Output approved
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
