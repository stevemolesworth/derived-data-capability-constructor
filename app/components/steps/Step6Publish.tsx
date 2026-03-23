'use client';
import { useState } from 'react';
import { Capability, DILIGENT_PRODUCTS, generateEmbedCode, AuditLogEntry } from '../../types';
import WidgetPreview from '../WidgetPreview';

interface Props {
  capability: Capability;
  onUpdate: (updates: Partial<Capability>) => void;
  onPublish: () => void;
}

function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false,
  });
}

const LLM_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'claude-opus-4-6':    { bg: 'var(--ai-light)', text: 'var(--ai-accent)', border: 'var(--ai-border)' },
  'claude-sonnet-4-6':  { bg: 'var(--primary-light)', text: 'var(--primary)', border: 'var(--primary-border)' },
};

function LLMBadge({ model }: { model: string }) {
  const colors = LLM_COLORS[model] ?? { bg: 'var(--elevated)', text: 'var(--text-muted)', border: 'var(--border)' };
  return (
    <span style={{
      background: colors.bg, color: colors.text,
      border: `1px solid ${colors.border}`,
      fontSize: 11, fontWeight: 600,
      padding: '2px 8px', borderRadius: 99,
      fontFamily: '"SF Mono", "Fira Code", monospace',
      whiteSpace: 'nowrap',
    }}>
      {model}
    </span>
  );
}

function AuditLog({ entries }: { entries: AuditLogEntry[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? entries : entries.slice(0, 5);

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '14px 20px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>Audit log</span>
          <span style={{
            background: 'var(--primary-light)', color: 'var(--primary)',
            border: '1px solid var(--primary-border)',
            fontSize: 10, fontWeight: 600,
            padding: '1px 7px', borderRadius: 99,
          }}>
            {entries.length} entries
          </span>
        </div>
        <span style={{ fontSize: 11, color: 'var(--text-subtle)' }}>
          One entry per impression — records output state, model, and token use
        </span>
      </div>

      {entries.length === 0 ? (
        <div style={{ padding: '28px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
          No runs recorded yet. The log will populate once the widget is served.
        </div>
      ) : (
        <>
          {/* Table header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '180px 1fr 160px 90px',
            gap: 12, padding: '8px 20px',
            background: 'var(--elevated)',
            borderBottom: '1px solid var(--border)',
          }}>
            {['Timestamp', 'Output state', 'Model', 'Tokens'].map(h => (
              <span key={h} style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          {visible.map((entry, i) => (
            <div key={entry.id} style={{
              display: 'grid',
              gridTemplateColumns: '180px 1fr 160px 90px',
              gap: 12, padding: '10px 20px',
              borderBottom: i < visible.length - 1 ? '1px solid var(--border)' : 'none',
              alignItems: 'center',
            }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                {formatTimestamp(entry.timestamp)}
              </span>
              <span style={{ fontSize: 12, color: 'var(--text)' }}>
                {entry.outputSummary}
              </span>
              <LLMBadge model={entry.llm} />
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', fontVariantNumeric: 'tabular-nums' }}>
                {entry.tokens.toLocaleString()}
              </span>
            </div>
          ))}

          {/* Show more / less */}
          {entries.length > 5 && (
            <button
              onClick={() => setExpanded(v => !v)}
              style={{
                width: '100%', padding: '10px', background: 'var(--elevated)',
                border: 'none', borderTop: '1px solid var(--border)',
                fontSize: 12, fontWeight: 600, color: 'var(--primary)',
                cursor: 'pointer',
              }}
            >
              {expanded ? `▲ Show fewer` : `▼ Show all ${entries.length} entries`}
            </button>
          )}
        </>
      )}
    </div>
  );
}

function SummaryRow({ label, value, icon }: { label: string; value: string; icon?: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 12,
      padding: '10px 0', borderBottom: '1px solid var(--border)',
    }}>
      <span style={{ width: 130, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', flexShrink: 0, paddingTop: 1 }}>
        {label}
      </span>
      <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
        {icon && <span>{icon}</span>}
        {value}
      </span>
    </div>
  );
}

export default function Step6Publish({ capability, onUpdate, onPublish }: Props) {
  const [copied, setCopied] = useState(false);
  const product = DILIGENT_PRODUCTS.find(p => p.id === capability.product);
  const embedCode = generateEmbedCode(capability);

  const handlePublish = () => {
    onUpdate({ status: 'published', embedCode });
    onPublish();
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isPublished = capability.status === 'published';

  const scheduleLabel: Record<string, string> = {
    '1h': 'Every hour',
    '6h': 'Every 6 hours',
    '24h': 'Daily',
    '7d': 'Weekly',
    '30d': 'Monthly',
  };

  const executionLabel: Record<string, string> = {
    'on-load': 'On page load',
    'scheduled': `Scheduled — ${scheduleLabel[capability.widget.schedule] ?? capability.widget.schedule}`,
    'user-triggered': 'User triggered',
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
          {isPublished ? 'Capability published ✓' : 'Review & publish'}
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          {isPublished
            ? 'Your capability is live. Use the embed code below to place the widget in your product.'
            : 'Review your configuration before publishing. You can save as a draft or publish to generate an embed code.'}
        </p>
      </div>

      {isPublished && (
        <div className="animate-fade-in" style={{
          background: 'var(--success-light)',
          border: '1px solid var(--success-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'var(--success)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, flexShrink: 0,
          }}>✓</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--success)' }}>
              {capability.name} is live
            </div>
            <div style={{ fontSize: 12, color: 'var(--success)' }}>
              ID: {capability.id} · Widget is {capability.widget.active ? 'active' : 'inactive'}
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'start' }}>
        {/* Left: Configuration summary */}
        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '20px',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 14 }}>
            Configuration summary
          </div>
          <SummaryRow label="Capability name" value={capability.name || '—'} />
          <SummaryRow label="Capability ID" value={capability.id} />
          <SummaryRow label="Product" value={product?.name ?? '—'} icon={product?.icon} />
          <SummaryRow
            label="Data scope"
            value={capability.dataScope === 'global' ? 'Global (all products)' : 'Product-specific'}
          />
          <SummaryRow
            label="Data sources"
            value={[
              capability.dataSources.includes('client') ? "Client's own data" : null,
              capability.dataSources.includes('ecosystem') ? 'Diligent Ecosystem' : null,
            ].filter(Boolean).join(', ')}
          />
          <SummaryRow label="Widget type" value={capability.widget.type.charAt(0).toUpperCase() + capability.widget.type.slice(1)} />
          <SummaryRow
            label="Widget size"
            value={{ 'third': '1/3 width', 'two-thirds': '2/3 width', 'full': 'Full width' }[capability.widget.size]}
          />
          <SummaryRow
            label="Execution"
            value={executionLabel[capability.widget.executionMode] ?? capability.widget.executionMode}
          />
          <SummaryRow
            label="Options"
            value={[
              capability.widget.urgencyColors ? 'Urgency colours' : null,
              capability.widget.peerComparison ? 'Peer comparison' : null,
              capability.widget.feedbackEnabled ? 'User feedback' : null,
            ].filter(Boolean).join(' · ') || 'None'}
          />
          <div style={{ paddingTop: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 4 }}>Status</div>
            <span style={{
              background: isPublished ? 'var(--success-light)' : 'var(--warning-light)',
              color: isPublished ? 'var(--success)' : 'var(--warning)',
              border: `1px solid ${isPublished ? 'var(--success-border)' : 'var(--warning-border)'}`,
              fontSize: 12, fontWeight: 600,
              padding: '3px 10px', borderRadius: 99,
            }}>
              {isPublished ? '● Published' : '○ Draft'}
            </span>
          </div>
        </div>

        {/* Right: Widget preview + embed code + analytics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Widget preview */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}>
            <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Widget preview</span>
            </div>
            <div style={{ padding: 16 }}>
              <WidgetPreview capability={capability} />
            </div>
          </div>

          {/* Embed code */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
          }}>
            <div style={{
              padding: '14px 18px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Embed code</span>
              {(isPublished) && (
                <button
                  onClick={handleCopy}
                  style={{
                    background: copied ? 'var(--success-light)' : 'var(--primary-light)',
                    color: copied ? 'var(--success)' : 'var(--primary)',
                    border: `1px solid ${copied ? 'var(--success-border)' : 'var(--primary-border)'}`,
                    borderRadius: 6, padding: '4px 10px',
                    fontSize: 12, fontWeight: 600, cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {copied ? '✓ Copied!' : 'Copy code'}
                </button>
              )}
            </div>
            <div style={{
              background: 'var(--elevated)',
              padding: '16px',
              fontFamily: '"SF Mono", "Fira Code", monospace',
              fontSize: 11,
              lineHeight: 1.7,
              color: isPublished ? 'var(--ai-accent)' : 'var(--text-subtle)',
              filter: isPublished ? 'none' : 'blur(2px)',
              userSelect: isPublished ? 'text' : 'none',
              position: 'relative',
            }}>
              <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
                {isPublished ? embedCode : generateEmbedCode({ ...capability, id: 'DDCC-XXXX-XXXX' })}
              </pre>
            </div>
            {!isPublished && (
              <div style={{
                padding: '10px 16px',
                background: 'var(--elevated)',
                borderTop: '1px solid var(--border)',
                fontSize: 12,
                color: 'var(--text-muted)',
                textAlign: 'center',
              }}>
                Publish to reveal embed code
              </div>
            )}
          </div>

          {/* Analytics (post-publish) */}
          {isPublished && (
            <div className="animate-fade-in" style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '18px',
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 14 }}>
                Analytics
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 10 }}>
                {[
                  { label: 'Impressions', value: capability.analytics.impressions.toLocaleString(), icon: '👁' },
                  { label: 'Interactions', value: capability.analytics.interactions.toLocaleString(), icon: '👆' },
                  {
                    label: 'Last served',
                    value: capability.analytics.lastServed ? formatTimestamp(capability.analytics.lastServed) : 'Never',
                    icon: '🕐',
                    danger: !capability.analytics.lastServed,
                  },
                  {
                    label: 'Avg token use',
                    value: capability.analytics.averageTokenUse > 0
                      ? capability.analytics.averageTokenUse.toLocaleString()
                      : '—',
                    icon: '⚡',
                  },
                ].map(stat => (
                  <div key={stat.label} style={{
                    background: 'var(--elevated)', borderRadius: 'var(--radius)',
                    padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10,
                  }}>
                    <span style={{ fontSize: 16 }}>{stat.icon}</span>
                    <div>
                      <div style={{
                        fontSize: 14, fontWeight: 700,
                        color: (stat as { danger?: boolean }).danger ? 'var(--danger)' : 'var(--text)',
                      }}>
                        {stat.value}
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--text-subtle)' }}>{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              {capability.widget.feedbackEnabled && (
                <div style={{ display: 'flex', gap: 10 }}>
                  <div style={{
                    flex: 1, background: 'var(--success-light)', borderRadius: 'var(--radius)',
                    padding: '10px', textAlign: 'center', border: '1px solid var(--success-border)',
                  }}>
                    <div style={{ fontSize: 16, marginBottom: 2 }}>👍</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--success)' }}>
                      {capability.analytics.thumbsUp}
                    </div>
                  </div>
                  <div style={{
                    flex: 1, background: 'var(--danger-light)', borderRadius: 'var(--radius)',
                    padding: '10px', textAlign: 'center', border: '1px solid var(--danger-border)',
                  }}>
                    <div style={{ fontSize: 16, marginBottom: 2 }}>👎</div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--danger)' }}>
                      {capability.analytics.thumbsDown}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Audit log — full width, below the two-column grid */}
      {isPublished && (
        <AuditLog entries={capability.auditLog} />
      )}

      {/* Action buttons */}
      {!isPublished && (
        <div style={{
          display: 'flex', gap: 12, justifyContent: 'flex-end',
          borderTop: '1px solid var(--border)', paddingTop: 20,
        }}>
          <button
            onClick={() => onUpdate({ status: 'draft' })}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: '10px 20px',
              fontSize: 14, fontWeight: 500, cursor: 'pointer', color: 'var(--text-muted)',
            }}
          >
            Save as draft
          </button>
          <button
            onClick={handlePublish}
            style={{
              background: 'var(--primary)',
              color: 'white', border: 'none',
              borderRadius: 'var(--radius)', padding: '10px 28px',
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
              boxShadow: '0 4px 14px var(--primary-border)',
            }}
          >
            🚀 Publish capability
          </button>
        </div>
      )}
    </div>
  );
}
