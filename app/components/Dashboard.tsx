'use client';
import { Capability, DILIGENT_PRODUCTS } from '../types';

interface Props {
  capabilities: Capability[];
  onCreateNew: () => void;
  onEdit: (id: string) => void;
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return `${months} month${months > 1 ? 's' : ''} ago`;
}

export default function Dashboard({ capabilities, onCreateNew, onEdit }: Props) {
  const published = capabilities.filter((c) => c.status === 'published');
  const draft = capabilities.filter((c) => c.status === 'draft');
  const totalInteractions = capabilities.reduce((sum, c) => sum + c.analytics.interactions, 0);

  return (
    <div style={{ padding: '32px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 300, color: 'var(--text)', marginBottom: 4, letterSpacing: '-0.01em' }}>Derived Data Capability Builder</h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            Build, configure, and publish AI-powered insight widgets for Diligent products.{' '}
            <a href="/about" style={{ color: 'var(--ai-accent)', fontWeight: 500, textDecoration: 'none', borderBottom: '1px solid var(--ai-border)' }}>
              Learn more →
            </a>
          </p>
        </div>
        <button
          onClick={onCreateNew}
          style={{
            background: 'var(--primary)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius)',
            padding: '9px 18px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 16, lineHeight: 1 }}>+</span>
          Create capability
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total capabilities', value: capabilities.length, color: 'var(--text)', bg: 'var(--surface)' },
          { label: 'Published', value: published.length, color: 'var(--success)', bg: 'var(--surface)' },
          { label: 'Draft', value: draft.length, color: 'var(--warning)', bg: 'var(--surface)' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: stat.bg,
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px 20px',
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
              {stat.label}
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Capabilities list */}
      {capabilities.length === 0 ? (
        <div
          style={{
            background: 'var(--surface)',
            border: '1px dashed var(--border)',
            borderRadius: 'var(--radius-xl)',
            padding: '60px 32px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 36, marginBottom: 16, opacity: 0.4 }}>✦</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>No capabilities yet</div>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24, maxWidth: 360, margin: '0 auto 24px' }}>
            Create your first derived data capability to add AI-powered GRC insights to a Diligent product.
          </div>
          <button
            onClick={onCreateNew}
            style={{
              background: 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius)',
              padding: '10px 24px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            + Create first capability
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {published.length > 0 && (
            <>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2 }}>
                Published ({published.length})
              </div>
              {published.map((cap) => (
                <CapabilityCard key={cap.id} capability={cap} onEdit={onEdit} />
              ))}
            </>
          )}
          {draft.length > 0 && (
            <>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: 'var(--text-subtle)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginTop: 12,
                  marginBottom: 2,
                }}
              >
                Drafts ({draft.length})
              </div>
              {draft.map((cap) => (
                <CapabilityCard key={cap.id} capability={cap} onEdit={onEdit} />
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function CapabilityCard({ capability: cap, onEdit }: { capability: Capability; onEdit: (id: string) => void }) {
  const product = DILIGENT_PRODUCTS.find((p) => p.id === cap.product);
  const isPublished = cap.status === 'published';

  const stepsDone = [!!(cap.name && cap.product), cap.dataSources.length > 0, cap.promptApproved, cap.testRunComplete, true, isPublished].filter(
    Boolean,
  ).length;

  return (
    <div
      onClick={() => onEdit(cap.id)}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px 20px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        transition: 'all 0.15s',
        borderLeft: `3px solid ${isPublished ? 'var(--success)' : 'var(--warning)'}`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = 'var(--surface-hover)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = 'var(--surface)';
      }}
    >
      {/* Product icon */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: 'var(--elevated)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20,
          flexShrink: 0,
        }}
      >
        {product?.icon ?? '⚡'}
      </div>

      {/* Main info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {cap.name}
          </span>
          <span
            style={{
              background: isPublished ? 'var(--success-light)' : 'var(--warning-light)',
              color: isPublished ? 'var(--success)' : 'var(--warning)',
              border: `1px solid ${isPublished ? 'var(--success-border)' : 'var(--warning-border)'}`,
              fontSize: 10,
              fontWeight: 600,
              padding: '1px 7px',
              borderRadius: 99,
              flexShrink: 0,
            }}
          >
            {isPublished ? 'Published' : 'Draft'}
          </span>
          {cap.widget.active && isPublished && (
            <span
              style={{
                background: 'var(--success-light)',
                color: 'var(--success)',
                border: '1px solid var(--success-border)',
                fontSize: 10,
                fontWeight: 600,
                padding: '1px 7px',
                borderRadius: 99,
                flexShrink: 0,
              }}
            >
              Active
            </span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>{product?.name ?? 'No product'}</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--text-subtle)' }}>{cap.id}</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span>Updated {timeAgo(cap.updatedAt)}</span>
        </div>
      </div>

      {/* Progress (draft) */}
      {!isPublished && (
        <div style={{ flexShrink: 0, textAlign: 'center', minWidth: 80 }}>
          <div style={{ fontSize: 10, color: 'var(--text-subtle)', marginBottom: 5 }}>Progress</div>
          <div style={{ display: 'flex', gap: 3 }}>
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <div
                key={s}
                style={{
                  width: 8,
                  height: 4,
                  borderRadius: 2,
                  background: s <= stepsDone ? 'var(--primary)' : 'var(--border)',
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-subtle)', marginTop: 3 }}>{stepsDone}/6 steps</div>
        </div>
      )}

      {/* Analytics (published) */}
      {isPublished && (
        <div style={{ flexShrink: 0, display: 'flex', gap: 20, textAlign: 'right' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: cap.analytics.lastServed ? 'var(--text)' : 'var(--danger)' }}>
              {cap.analytics.lastServed ? timeAgo(cap.analytics.lastServed) : '—'}
            </div>
            <div
              style={{
                fontSize: 10,
                color: cap.analytics.lastServed ? 'var(--text-subtle)' : 'var(--danger)',
                fontWeight: cap.analytics.lastServed ? 400 : 600,
              }}
            >
              {cap.analytics.lastServed ? 'Last served' : 'Never served'}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>
              {cap.analytics.averageTokenUse > 0 ? cap.analytics.averageTokenUse.toLocaleString() : '—'}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-subtle)' }}>Avg tokens</div>
          </div>
        </div>
      )}

      <span style={{ color: 'var(--text-subtle)', fontSize: 14, flexShrink: 0 }}>→</span>
    </div>
  );
}
