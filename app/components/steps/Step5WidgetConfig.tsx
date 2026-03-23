'use client';
import { Capability, WidgetConfig } from '../../types';
import WidgetPreview from '../WidgetPreview';

interface Props {
  capability: Capability;
  onUpdate: (updates: Partial<Capability>) => void;
}

function updateWidget(capability: Capability, widgetUpdates: Partial<WidgetConfig>, onUpdate: (u: Partial<Capability>) => void) {
  onUpdate({ widget: { ...capability.widget, ...widgetUpdates } });
}

function ToggleSwitch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => onChange(!checked)}>
      <div style={{
        width: 40, height: 22, borderRadius: 99,
        background: checked ? 'var(--primary)' : 'var(--border)',
        position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}>
        <div style={{
          width: 18, height: 18, borderRadius: '50%', background: 'white',
          position: 'absolute', top: 2,
          left: checked ? 20 : 2,
          transition: 'left 0.2s',
          boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
        }} />
      </div>
      {label && <span style={{ fontSize: 13, color: 'var(--text)' }}>{label}</span>}
    </div>
  );
}

function RadioGroup<T extends string>({
  value, onChange, options
}: {
  value: T;
  onChange: (v: T) => void;
  options: { id: T; label: string; description?: string }[];
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {options.map(opt => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          style={{
            background: value === opt.id ? 'var(--primary-light)' : 'var(--surface)',
            border: `1.5px solid ${value === opt.id ? 'var(--primary)' : 'var(--border)'}`,
            borderRadius: 'var(--radius)',
            padding: '10px 14px',
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{
            width: 16, height: 16, borderRadius: '50%',
            border: `2px solid ${value === opt.id ? 'var(--primary)' : 'var(--border)'}`,
            background: value === opt.id ? 'var(--primary)' : 'var(--elevated)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            {value === opt.id && (
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'white' }} />
            )}
          </div>
          <div>
            <div style={{
              fontSize: 13, fontWeight: value === opt.id ? 600 : 400,
              color: value === opt.id ? 'var(--primary)' : 'var(--text)',
            }}>{opt.label}</div>
            {opt.description && (
              <div style={{ fontSize: 11, color: 'var(--text-subtle)', marginTop: 1 }}>{opt.description}</div>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

export default function Step5WidgetConfig({ capability, onUpdate }: Props) {
  const w = capability.widget;
  const uw = (updates: Partial<WidgetConfig>) => updateWidget(capability, updates, onUpdate);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
          Widget configuration
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Configure how this capability will be presented. The preview updates in real time.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
        {/* Left: Config */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Widget type */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '18px',
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>
              Widget type
            </div>
            <RadioGroup
              value={w.type}
              onChange={v => uw({ type: v })}
              options={[
                { id: 'overview', label: 'Overview', description: 'Score + summary + top 2 actions' },
                { id: 'actions', label: 'Actions', description: 'Full prioritised action list' },
                { id: 'detailed', label: 'Detailed', description: 'Score + actions + how-to guidance' },
              ]}
            />
          </div>

          {/* Widget size */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '18px',
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>
              Widget size
            </div>
            <RadioGroup
              value={w.size}
              onChange={v => uw({ size: v })}
              options={[
                { id: 'third', label: '1/3 width', description: 'Compact sidebar placement' },
                { id: 'two-thirds', label: '2/3 width', description: 'Medium prominence on the page' },
                { id: 'full', label: 'Full width', description: 'Hero placement, maximum visibility' },
              ]}
            />
          </div>

          {/* Execution mode */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '18px',
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>
              Execution mode
            </div>
            <RadioGroup
              value={w.executionMode}
              onChange={v => uw({ executionMode: v })}
              options={[
                { id: 'on-load', label: 'On page load', description: 'Generated fresh each visit (slower, higher cost)' },
                { id: 'scheduled', label: 'Scheduled', description: 'Run periodically and serve cached results' },
                { id: 'user-triggered', label: 'User triggered', description: 'Client user clicks "Refresh" to generate' },
              ]}
            />
            {w.executionMode === 'scheduled' && (
              <div className="animate-fade-in" style={{ marginTop: 12 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6, display: 'block' }}>
                  Schedule frequency
                </label>
                <select
                  value={w.schedule}
                  onChange={e => uw({ schedule: e.target.value })}
                >
                  <option value="1h">Every hour</option>
                  <option value="6h">Every 6 hours</option>
                  <option value="24h">Daily (every 24 hours)</option>
                  <option value="7d">Weekly</option>
                  <option value="30d">Monthly</option>
                </select>
              </div>
            )}
          </div>

          {/* Display options */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', padding: '18px',
            display: 'flex', flexDirection: 'column', gap: 14,
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
              Display options
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 13, color: 'var(--text)' }}>Urgency colour coding</div>
                  <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>Red / amber / green indicators on actions</div>
                </div>
                <ToggleSwitch checked={w.urgencyColors} onChange={v => uw({ urgencyColors: v })} />
              </div>

              {capability.dataSources.includes('ecosystem') && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text)' }}>Peer comparison</div>
                    <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>Show percentile vs. ecosystem peers</div>
                  </div>
                  <ToggleSwitch checked={w.peerComparison} onChange={v => uw({ peerComparison: v })} />
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 13, color: 'var(--text)' }}>User feedback (👍 👎)</div>
                  <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>Collect feedback for model training</div>
                </div>
                <ToggleSwitch checked={w.feedbackEnabled} onChange={v => uw({ feedbackEnabled: v })} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: 13, color: 'var(--text)' }}>Widget active</div>
                  <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>Enable or disable the widget on publish</div>
                </div>
                <ToggleSwitch checked={w.active} onChange={v => uw({ active: v })} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Live preview */}
        <div style={{ position: 'sticky', top: 80 }}>
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', overflow: 'hidden',
          }}>
            <div style={{
              padding: '14px 18px',
              borderBottom: '1px solid var(--border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Live preview</span>
              <span style={{
                background: 'var(--success-light)', color: 'var(--success)',
                fontSize: 10, fontWeight: 600,
                padding: '2px 8px', borderRadius: 99,
              }}>Updates in real time</span>
            </div>
            <div style={{ padding: 16 }}>
              <WidgetPreview capability={capability} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
