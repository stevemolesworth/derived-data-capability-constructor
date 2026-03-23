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
          <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)', marginBottom: 4 }}>Derived Data Capability Builder</h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>
            Build, configure, and publish AI-powered insight widgets for Diligent products.{' '}
            <a href="/about" style={{ color: 'var(--primary)', fontWeight: 500, textDecoration: 'none', borderBottom: '1px solid #C3D4F8' }}>
              Learn more →
            </a>
          </p>
        </div>
        <button
          onClick={onCreateNew}
          style={{
            background: 'linear-gradient(135deg, #1E50C8, #2D5BE3)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius)',
            padding: '10px 20px',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 4px 14px rgba(30, 80, 200, 0.3)',
            flexShrink: 0,
          }}
        >
          <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
          Create new capability
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total capabilities', value: capabilities.length, icon: '⚡', color: 'var(--primary)', bg: 'var(--primary-light)' },
          { label: 'Published', value: published.length, icon: '●', color: 'var(--success)', bg: 'var(--success-light)' },
          { label: 'Draft', value: draft.length, icon: '○', color: 'var(--warning)', bg: 'var(--warning-light)' },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px 18px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: stat.bg,
                  color: stat.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                }}
              >
                {stat.icon}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{stat.label}</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: stat.color }}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Capabilities grid */}
      {capabilities.length === 0 ? (
        <div
          style={{
            background: 'var(--surface)',
            border: '2px dashed var(--border)',
            borderRadius: 'var(--radius-xl)',
            padding: '60px 32px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>✦</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>No capabilities yet</div>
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
              padding: '12px 24px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            + Create first capability
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Section: Published */}
          {published.length > 0 && (
            <>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
                Published ({published.length})
              </div>
              {published.map((cap) => (
                <CapabilityCard key={cap.id} capability={cap} onEdit={onEdit} />
              ))}
            </>
          )}

          {/* Section: Draft */}
          {draft.length > 0 && (
            <>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginTop: 8,
                  marginBottom: 4,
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
        padding: '18px 20px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        transition: 'all 0.15s',
        borderLeft: `4px solid ${isPublished ? '#16A34A' : '#D97706'}`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)';
        (e.currentTarget as HTMLElement).style.borderColor = isPublished ? '#16A34A' : '#D97706';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        (e.currentTarget as HTMLElement).style.borderColor = isPublished ? '#16A34A' : '#FCD34D';
      }}
    >
      {/* Product icon */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          background: 'var(--primary-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          flexShrink: 0,
        }}
      >
        {product?.icon ?? '⚡'}
      </div>

      {/* Main info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {cap.name}
          </span>
          <span
            style={{
              background: isPublished ? 'var(--success-light)' : 'var(--warning-light)',
              color: isPublished ? 'var(--success)' : 'var(--warning)',
              border: `1px solid ${isPublished ? '#86EFAC' : '#FCD34D'}`,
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
                background: '#DCFCE7',
                color: '#16A34A',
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>{product?.name ?? 'No product'}</span>
          <span>·</span>
          <span style={{ fontFamily: 'monospace', fontSize: 11 }}>{cap.id}</span>
          <span>·</span>
          <span>Updated {timeAgo(cap.updatedAt)}</span>
        </div>
      </div>

      {/* Progress */}
      {!isPublished && (
        <div style={{ flexShrink: 0, textAlign: 'center', minWidth: 80 }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Progress</div>
          <div style={{ display: 'flex', gap: 3 }}>
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <div
                key={s}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 2,
                  background: s <= stepsDone ? 'var(--primary)' : 'var(--border)',
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text-subtle)', marginTop: 3 }}>{stepsDone}/6 steps</div>
        </div>
      )}

      {/* Analytics (published only) */}
      {isPublished && (
        <div style={{ flexShrink: 0, display: 'flex', gap: 20, textAlign: 'right' }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{cap.analytics.lastServed ? timeAgo(cap.analytics.lastServed) : '—'}</div>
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
            <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
              {cap.analytics.averageTokenUse > 0 ? cap.analytics.averageTokenUse.toLocaleString() : '—'}
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-subtle)' }}>Avg tokens</div>
          </div>
        </div>
      )}

      {/* Arrow */}
      <span style={{ color: 'var(--text-subtle)', fontSize: 16, flexShrink: 0 }}>→</span>
    </div>
  );
}
