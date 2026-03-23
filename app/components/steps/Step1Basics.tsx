'use client';
import { Capability, DILIGENT_PRODUCTS } from '../../types';

interface Props {
  capability: Capability;
  onUpdate: (updates: Partial<Capability>) => void;
}

export default function Step1Basics({ capability, onUpdate }: Props) {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
          Capability basics
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Give your derived data capability a name and tell us which product it will live in.
        </p>
      </div>

      {/* Auto-generated ID */}
      <div style={{
        background: 'var(--primary-light)',
        border: '1px solid var(--primary-border)',
        borderRadius: 'var(--radius)',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 2 }}>
            Capability ID
          </div>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', fontFamily: 'monospace' }}>
            {capability.id}
          </div>
        </div>
        <button
          onClick={() => navigator.clipboard?.writeText(capability.id)}
          style={{
            background: 'var(--elevated)',
            border: '1px solid var(--primary-border)',
            borderRadius: 6,
            padding: '5px 10px',
            fontSize: 12,
            color: 'var(--primary)',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Copy ID
        </button>
      </div>

      {/* Capability name */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          Capability name <span style={{ color: 'var(--danger)' }}>*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Compliance Health Monitor, Board Effectiveness Score"
          value={capability.name}
          onChange={e => onUpdate({ name: e.target.value })}
        />
        <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>
          This name will appear in the widget header and in the capability registry.
        </span>
      </div>

      {/* Product selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          Target product <span style={{ color: 'var(--danger)' }}>*</span>
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
          {DILIGENT_PRODUCTS.map(product => (
            <button
              key={product.id}
              onClick={() => onUpdate({ product: product.id })}
              style={{
                background: capability.product === product.id ? 'var(--primary-light)' : 'var(--surface)',
                border: `2px solid ${capability.product === product.id ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: 'var(--radius)',
                padding: '12px 14px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ fontSize: 20 }}>{product.icon}</span>
              <span style={{
                fontSize: 13,
                fontWeight: capability.product === product.id ? 600 : 400,
                color: capability.product === product.id ? 'var(--primary)' : 'var(--text)',
                lineHeight: 1.3,
              }}>
                {product.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
          Description <span style={{ color: 'var(--text-subtle)', fontWeight: 400 }}>(optional)</span>
        </label>
        <textarea
          placeholder="Briefly describe what this capability does and who it's for..."
          value={capability.description}
          onChange={e => onUpdate({ description: e.target.value })}
          style={{ minHeight: 80 }}
        />
      </div>
    </div>
  );
}
