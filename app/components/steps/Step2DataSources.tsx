'use client';
import { Capability, DataSource, DILIGENT_PRODUCTS } from '../../types';

interface Props {
  capability: Capability;
  onUpdate: (updates: Partial<Capability>) => void;
}

const scopeOptions = [
  {
    id: 'product' as const,
    label: 'Product-specific',
    description: 'Use data from your selected product only',
    icon: '📦',
    detail: 'Tighter scope, faster insights, relevant to a specific workflow.',
  },
  {
    id: 'global' as const,
    label: 'Global (all products)',
    description: 'Draw on data across all Diligent products',
    icon: '🌐',
    detail: 'Broader view enables cross-functional GRC insights and holistic risk scoring.',
  },
];

const sourceOptions = [
  {
    id: 'client' as const,
    label: "Client's own data",
    description: 'The organisation\'s specific activity, documents, and history',
    icon: '🏢',
    detail: 'Ensures insights are grounded in the client\'s actual position and context.',
  },
  {
    id: 'ecosystem' as const,
    label: 'Diligent Ecosystem',
    description: 'Anonymised benchmark data from the broader Diligent client base',
    icon: '🔗',
    detail: 'Enables peer comparison and industry benchmarking. All data is anonymised and aggregated.',
  },
];

export default function Step2DataSources({ capability, onUpdate }: Props) {
  const selectedProduct = DILIGENT_PRODUCTS.find(p => p.id === capability.product);

  const toggleSource = (source: DataSource) => {
    const current = capability.dataSources;
    if (current.includes(source)) {
      if (current.length === 1) return; // must have at least one
      onUpdate({ dataSources: current.filter(s => s !== source) });
    } else {
      onUpdate({ dataSources: [...current, source] });
    }
  };

  const ecosystemSelected = capability.dataSources.includes('ecosystem');

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
          Data sources
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Define the scope and origin of data that will power this capability.
          {selectedProduct && (
            <span style={{ marginLeft: 6, color: 'var(--primary)', fontWeight: 500 }}>
              {selectedProduct.icon} {selectedProduct.name}
            </span>
          )}
        </p>
      </div>

      {/* Data scope */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          Data scope
        </label>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
          How broad should the data pool be for this capability?
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {scopeOptions.map(opt => (
            <button
              key={opt.id}
              onClick={() => onUpdate({ dataScope: opt.id })}
              style={{
                background: capability.dataScope === opt.id ? 'var(--primary-light)' : 'var(--surface)',
                border: `2px solid ${capability.dataScope === opt.id ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                padding: '14px 16px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
              }}
            >
              <span style={{ fontSize: 24, flexShrink: 0, marginTop: 2 }}>{opt.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <span style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: capability.dataScope === opt.id ? 'var(--primary)' : 'var(--text)',
                  }}>
                    {opt.label}
                  </span>
                  {capability.dataScope === opt.id && (
                    <span style={{
                      background: 'var(--primary)', color: 'white', fontSize: 10,
                      fontWeight: 600, padding: '1px 6px', borderRadius: 99,
                    }}>Selected</span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{opt.description}</div>
                <div style={{ fontSize: 11, color: 'var(--text-subtle)', fontStyle: 'italic' }}>{opt.detail}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Data source */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          Data sources
        </label>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>
          Select one or more sources. You must keep at least one selected.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {sourceOptions.map(opt => {
            const selected = capability.dataSources.includes(opt.id);
            const isEcosystem = opt.id === 'ecosystem';
            return (
              <button
                key={opt.id}
                onClick={() => toggleSource(opt.id)}
                style={{
                  background: selected ? (isEcosystem ? 'var(--ai-light)' : 'var(--primary-light)') : 'var(--surface)',
                  border: `2px solid ${selected ? (isEcosystem ? 'var(--ai-accent)' : 'var(--primary)') : 'var(--border)'}`,
                  borderRadius: 'var(--radius)',
                  padding: '14px 16px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 14,
                }}
              >
                <div style={{
                  width: 20, height: 20, borderRadius: 4,
                  border: `2px solid ${selected ? (isEcosystem ? 'var(--ai-accent)' : 'var(--primary)') : 'var(--border)'}`,
                  background: selected ? (isEcosystem ? 'var(--ai-accent)' : 'var(--primary)') : 'var(--elevated)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, marginTop: 2,
                  transition: 'all 0.15s',
                }}>
                  {selected && <span style={{ color: 'white', fontSize: 12, lineHeight: 1 }}>✓</span>}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 18 }}>{opt.icon}</span>
                    <span style={{
                      fontSize: 14, fontWeight: 600,
                      color: selected ? (isEcosystem ? 'var(--ai-accent)' : 'var(--primary)') : 'var(--text)',
                    }}>{opt.label}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{opt.description}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-subtle)', fontStyle: 'italic' }}>{opt.detail}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Ecosystem note */}
      {ecosystemSelected && (
        <div className="animate-fade-in" style={{
          background: 'var(--ai-light)',
          border: '1px solid var(--ai-border)',
          borderRadius: 'var(--radius)',
          padding: '12px 16px',
          fontSize: 12,
          color: 'var(--ai-accent)',
        }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>✦ Ecosystem data selected — peer comparison enabled</div>
          <p style={{ color: 'var(--ai-accent)', lineHeight: 1.5 }}>
            This will allow the capability to benchmark your client's position against anonymised, aggregated data from similar organisations in the Diligent ecosystem. Peer comparison can be toggled on/off in the widget configuration step.
          </p>
          <p style={{ color: 'var(--text-subtle)', marginTop: 6, fontSize: 11 }}>
            Note: "Diligent Ecosystem" is a working title — a more client-friendly term is under consideration.
          </p>
        </div>
      )}
    </div>
  );
}
