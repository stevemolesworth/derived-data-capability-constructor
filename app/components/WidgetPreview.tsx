'use client';
import { Capability, DILIGENT_PRODUCTS } from '../types';

interface Props {
  capability: Capability;
  showTestOutput?: boolean;
}

const urgencyData = [
  { label: 'Update 8 overdue policy reviews', level: 'high', tag: 'Regulatory' },
  { label: 'Schedule Q2 board meeting', level: 'high', tag: 'Deadline' },
  { label: 'Renew 3 expiring certifications', level: 'medium', tag: 'Compliance' },
  { label: 'Complete insider risk training', level: 'medium', tag: 'Best Practice' },
  { label: 'Review conflict of interest declarations', level: 'low', tag: 'Governance' },
];

const urgencyColors = {
  high: { dot: '#DC2626', bg: '#FEF2F2', text: '#991B1B', badge: '#FCA5A5' },
  medium: { dot: '#D97706', bg: '#FFFBEB', text: '#92400E', badge: '#FCD34D' },
  low: { dot: '#2563EB', bg: '#EFF6FF', text: '#1D4ED8', badge: '#93C5FD' },
};

function ScoreRing({ score, size = 64 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color = score >= 75 ? '#16A34A' : score >= 50 ? '#D97706' : '#DC2626';

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E2E8F0" strokeWidth={6} />
      <circle
        cx={size / 2} cy={size / 2} r={radius} fill="none"
        stroke={color} strokeWidth={6}
        strokeDasharray={circumference}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s ease' }}
      />
      <text
        x={size / 2} y={size / 2 + 1}
        textAnchor="middle" dominantBaseline="middle"
        style={{ fontSize: size * 0.22, fontWeight: 700, fill: color, transform: `rotate(90deg) translate(0, -${size}px)` }}
      >
      </text>
    </svg>
  );
}

export default function WidgetPreview({ capability, showTestOutput = false }: Props) {
  const product = DILIGENT_PRODUCTS.find(p => p.id === capability.product);
  const { type, size, urgencyColors: useColors, peerComparison, feedbackEnabled } = capability.widget;
  const score = 74;

  const scoreColor = '#16A34A';
  const scoreLabel = score >= 75 ? 'Good' : score >= 50 ? 'Needs Attention' : 'At Risk';

  const getWidgetWidth = () => {
    if (size === 'full') return '100%';
    if (size === 'two-thirds') return '66%';
    return '33%';
  };

  const itemsToShow = type === 'overview' ? 2 : type === 'actions' ? 5 : 3;

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif' }}>
      {/* Product chrome */}
      <div style={{
        background: '#0F2251',
        borderRadius: '10px 10px 0 0',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%', background: '#FF5F57',
        }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#FFBD2E' }} />
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#28CA41' }} />
        <span style={{ marginLeft: 8, color: '#8BA3C7', fontSize: 11 }}>
          {product?.name ?? 'Diligent Product'} — Overview
        </span>
      </div>

      {/* Product page chrome */}
      <div style={{
        background: '#F8FAFF',
        border: '1px solid #D1DCE8',
        borderTop: 'none',
        borderRadius: '0 0 10px 10px',
        padding: 16,
        minHeight: 280,
      }}>
        {/* Page nav mock */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 14, borderBottom: '1px solid #E2E8F0', paddingBottom: 10 }}>
          {['Overview', 'Policies', 'Reports', 'Settings'].map((tab, i) => (
            <span key={tab} style={{
              fontSize: 12, fontWeight: i === 0 ? 600 : 400,
              color: i === 0 ? '#1E50C8' : '#8A9AB0',
              borderBottom: i === 0 ? '2px solid #1E50C8' : 'none',
              paddingBottom: 8, cursor: 'pointer',
            }}>
              {tab}
            </span>
          ))}
        </div>

        {/* Widget positioned in page */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {/* The DDCC widget */}
          <div style={{
            width: getWidgetWidth(),
            minWidth: 220,
            background: '#FFFFFF',
            border: '1.5px solid #1E50C8',
            borderRadius: 10,
            overflow: 'hidden',
            boxShadow: '0 2px 12px rgba(30, 80, 200, 0.12)',
            flex: size === 'full' ? '1 1 100%' : size === 'two-thirds' ? '1 1 60%' : '0 0 auto',
          }}>
            {/* Widget header */}
            <div style={{
              background: 'linear-gradient(135deg, #1E50C8 0%, #2D5BE3 100%)',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div>
                <div style={{ color: 'white', fontSize: 11, fontWeight: 600, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  AI Insight
                </div>
                <div style={{ color: 'white', fontSize: 13, fontWeight: 600, marginTop: 1 }}>
                  {capability.name || 'Capability Name'}
                </div>
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.2)',
                borderRadius: 6,
                padding: '3px 8px',
                color: 'white',
                fontSize: 10,
                fontWeight: 500,
              }}>
                Live
              </div>
            </div>

            {/* Widget body */}
            <div style={{ padding: '12px 14px' }}>
              {/* Score section */}
              {(type === 'overview' || type === 'detailed') && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ position: 'relative' }}>
                    <ScoreRing score={score} size={52} />
                    <div style={{
                      position: 'absolute', top: '50%', left: '50%',
                      transform: 'translate(-50%, -50%)',
                      textAlign: 'center',
                    }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: scoreColor, lineHeight: 1 }}>
                        {score}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#0E1B33' }}>
                      {score}<span style={{ fontSize: 11, color: '#8A9AB0' }}>/100</span>
                    </div>
                    <div style={{ fontSize: 11, color: scoreColor, fontWeight: 600 }}>
                      ↑ +5 this quarter
                    </div>
                    {peerComparison && (
                      <div style={{ fontSize: 10, color: '#8A9AB0', marginTop: 2 }}>
                        68th percentile of peers
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Summary */}
              {type === 'overview' && (
                <div style={{ fontSize: 11, color: '#4B5A6E', lineHeight: 1.5, marginBottom: 10 }}>
                  Policy adherence is strong, but 8 items are overdue for review. Board cadence has declined versus last quarter.
                </div>
              )}

              {/* Actions */}
              {(type === 'actions' || type === 'detailed') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 8 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#8A9AB0', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>
                    Priority Actions
                  </div>
                  {urgencyData.slice(0, itemsToShow).map((item, i) => {
                    const colors = useColors ? urgencyColors[item.level as keyof typeof urgencyColors] : urgencyColors.low;
                    return (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 7,
                        background: useColors ? colors.bg : '#F8FAFF',
                        borderRadius: 6, padding: '5px 8px',
                      }}>
                        {useColors && (
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: colors.dot, flexShrink: 0 }} />
                        )}
                        <span style={{ fontSize: 11, color: '#0E1B33', flex: 1, lineHeight: 1.3 }}>{item.label}</span>
                        <span style={{
                          fontSize: 9, fontWeight: 600, padding: '1px 5px',
                          background: useColors ? colors.badge : '#E2E8F0',
                          color: useColors ? colors.text : '#4B5A6E',
                          borderRadius: 4, flexShrink: 0,
                        }}>
                          {item.tag}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Detailed: How to do it */}
              {type === 'detailed' && (
                <div style={{
                  background: '#F5F3FF', borderRadius: 6, padding: '8px 10px', marginBottom: 8,
                  border: '1px solid #DDD6FE',
                }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: '#7C3AED', marginBottom: 4 }}>
                    ✦ How to resolve: Update overdue policy reviews
                  </div>
                  <div style={{ fontSize: 10, color: '#4B5A6E', lineHeight: 1.5 }}>
                    1. Navigate to Policy Manager → Overdue Reviews<br />
                    2. Assign reviewers and set completion deadlines<br />
                    3. Diligent can auto-send reminders to assignees
                  </div>
                  <button style={{
                    marginTop: 6, fontSize: 10, fontWeight: 600,
                    background: '#7C3AED', color: 'white', border: 'none',
                    borderRadius: 5, padding: '4px 10px', cursor: 'pointer',
                  }}>
                    Let Diligent help →
                  </button>
                </div>
              )}

              {/* Footer */}
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                borderTop: '1px solid #E2E8F0', paddingTop: 8, marginTop: 4,
              }}>
                <span style={{ fontSize: 10, color: '#8A9AB0' }}>
                  Updated {capability.widget.executionMode === 'scheduled' ? `every ${capability.widget.schedule}` : 'on demand'}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {feedbackEnabled && (
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, padding: 2 }}>👍</button>
                      <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, padding: 2 }}>👎</button>
                    </div>
                  )}
                  <button style={{
                    fontSize: 10, color: '#1E50C8', background: 'none', border: 'none',
                    cursor: 'pointer', fontWeight: 600,
                  }}>
                    View detail →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Rest of page content (placeholder) */}
          {size !== 'full' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, minWidth: 100 }}>
              <div style={{ height: 32, background: '#E2E8F0', borderRadius: 6 }} />
              <div style={{ height: 20, background: '#F0F4FA', borderRadius: 4, width: '80%' }} />
              <div style={{ height: 20, background: '#F0F4FA', borderRadius: 4, width: '60%' }} />
              <div style={{ height: 60, background: '#F8FAFF', borderRadius: 6, border: '1px solid #E2E8F0', marginTop: 4 }} />
            </div>
          )}
        </div>

        {/* Powered by badge */}
        <div style={{
          marginTop: 12, display: 'flex', alignItems: 'center', gap: 4,
          color: '#8A9AB0', fontSize: 9,
        }}>
          <div style={{
            width: 12, height: 12, background: '#1E50C8', borderRadius: 3,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 7, fontWeight: 700,
          }}>D</div>
          Powered by Diligent Derived Data
        </div>
      </div>
    </div>
  );
}
