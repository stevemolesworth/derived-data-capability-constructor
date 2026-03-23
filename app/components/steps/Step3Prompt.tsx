'use client';
import { useState, useRef, useEffect } from 'react';
import { Capability, DILIGENT_PRODUCTS } from '../../types';

interface Props {
  capability: Capability;
  onUpdate: (updates: Partial<Capability>) => void;
  onAdvance: () => void;
}

function generateRefinedPrompt(draft: string, capability: Capability): string {
  const product = DILIGENT_PRODUCTS.find(p => p.id === capability.product);
  const productName = product?.name ?? 'the product';
  const hasEcosystem = capability.dataSources.includes('ecosystem');
  const isGlobal = capability.dataScope === 'global';

  const capabilityName = capability.name || 'Derived Data Capability';

  return `CAPABILITY: ${capabilityName}
CONTEXT: ${isGlobal ? 'Drawing on cross-product data from all Diligent modules' : `Scoped to ${productName} data`}${hasEcosystem ? ', with access to anonymised Diligent ecosystem benchmarks' : ''}.

JOB TO BE DONE: ${draft.trim().endsWith('?') ? draft.trim().slice(0, -1) : draft.trim()}, structured to answer three questions for the client user:

1. HOW AM I DOING — Assess the organisation's current performance in this area
2. WHAT CAN I IMPROVE — Surface prioritised, actionable recommendations
3. HOW DO I DO THOSE THINGS — Provide step-by-step guidance, flagging where Diligent can assist

DATA INPUTS:
${isGlobal ? '• Cross-product activity data (all Diligent modules)\n' : `• ${productName} activity, documents, and history\n`}• Client profile and organisational context${hasEcosystem ? '\n• Anonymised peer benchmarks from the Diligent ecosystem' : ''}

OUTPUT REQUIREMENTS:

→ HOW AM I DOING
  - A health score (0–100) with 30-day trend indicator
  - 2–3 sentence plain-language executive summary${hasEcosystem ? '\n  - Peer percentile ranking vs. similar organisations' : ''}
  - Flag any items with imminent regulatory deadlines

→ WHAT CAN I IMPROVE
  - 3–5 prioritised recommendations ranked by: regulatory exposure × (impact ÷ effort)
  - Each action tagged with: Impact level | Effort estimate | Regulatory requirement (Y/N)

→ HOW DO I DO IT
  - Step-by-step guidance for the top 2 recommendations
  - Identify steps that Diligent can automate or assist with
  - Include a clear call-to-action for Diligent-assisted activities

CONSTRAINTS:
- Prioritise regulatory requirements above best-practice improvements
- Use plain language suitable for both board-level and operational audiences
- Keep the summary scannable — this is a widget, not a report`;
}

const TIPS = [
  'What specific area of GRC does this capability address?',
  'Who are the primary users of this insight — board, compliance team, or operations?',
  'What action or decision should this insight drive?',
  'What would "good" look like for this metric?',
];

type RefineState = 'idle' | 'refining' | 'done';

export default function Step3Prompt({ capability, onUpdate, onAdvance }: Props) {
  const [refineState, setRefineState] = useState<RefineState>(
    capability.refinedPrompt ? 'done' : 'idle'
  );
  const [displayedText, setDisplayedText] = useState(capability.refinedPrompt);
  const [isEditing, setIsEditing] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, []);

  const handleRefine = () => {
    if (!capability.draftPrompt.trim()) return;
    setRefineState('refining');
    setDisplayedText('');
    onUpdate({ promptApproved: false });

    const fullText = generateRefinedPrompt(capability.draftPrompt, capability);
    let index = 0;
    const chunkSize = 3;

    const typeNext = () => {
      if (index < fullText.length) {
        const chunk = fullText.slice(0, index + chunkSize);
        setDisplayedText(chunk);
        index += chunkSize;
        intervalRef.current = setTimeout(typeNext, 8);
      } else {
        setDisplayedText(fullText);
        setRefineState('done');
        onUpdate({ refinedPrompt: fullText });
      }
    };

    setTimeout(typeNext, 400);
  };

  const handleApprove = () => {
    onUpdate({ promptApproved: true, refinedPrompt: displayedText });
  };

  const handleRefinedEdit = (val: string) => {
    setDisplayedText(val);
    onUpdate({ refinedPrompt: val, promptApproved: false });
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>
          Define the job to be done
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Describe what you want this capability to do. Our AI will refine your description into a structured prompt ready for testing.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: refineState !== 'idle' ? '1fr 1fr' : '1fr', gap: 20 }}>
        {/* Left: Draft prompt */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
              Your draft description
            </label>
            <span style={{ fontSize: 11, color: 'var(--text-subtle)' }}>Step 1 of 2</span>
          </div>

          <textarea
            placeholder="Describe the job to be done in your own words. No need to be precise — our AI will help structure it.

For example: 'Show how well we're doing with policy compliance and what we should fix first'"
            value={capability.draftPrompt}
            onChange={e => onUpdate({ draftPrompt: e.target.value })}
            style={{ minHeight: 160, lineHeight: 1.6 }}
          />

          {/* Tips */}
          <div style={{
            background: 'var(--primary-light)',
            border: '1px solid var(--primary-border)',
            borderRadius: 'var(--radius)',
            padding: '12px 14px',
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary)', marginBottom: 8 }}>
              💡 Consider including:
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {TIPS.map((tip, i) => (
                <li key={i} style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', gap: 6 }}>
                  <span style={{ color: 'var(--primary)', flexShrink: 0 }}>→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleRefine}
            disabled={!capability.draftPrompt.trim() || refineState === 'refining'}
            style={{
              background: refineState === 'refining'
                ? 'var(--border)'
                : !capability.draftPrompt.trim()
                ? 'var(--elevated)'
                : 'linear-gradient(135deg, var(--ai-accent), #5a89c0)',
              color: !capability.draftPrompt.trim() ? 'var(--text-subtle)' : 'white',
              border: 'none',
              borderRadius: 'var(--radius)',
              padding: '12px 20px',
              fontSize: 14,
              fontWeight: 600,
              cursor: !capability.draftPrompt.trim() ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              transition: 'all 0.15s',
              boxShadow: capability.draftPrompt.trim() && refineState !== 'refining'
                ? '0 4px 14px rgba(125, 163, 212, 0.35)'
                : 'none',
            }}
          >
            {refineState === 'refining' ? (
              <>
                <span style={{ animation: 'pulse-soft 1s infinite' }}>✦</span>
                Refining your prompt...
              </>
            ) : (
              <>
                ✦ Refine with AI
              </>
            )}
          </button>
        </div>

        {/* Right: Refined prompt */}
        {refineState !== 'idle' && (
          <div className="animate-slide-in" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                  AI-refined prompt
                </label>
                <span style={{
                  background: 'var(--ai-light)', color: 'var(--ai-accent)',
                  border: '1px solid var(--ai-border)',
                  fontSize: 10, fontWeight: 600,
                  padding: '2px 8px', borderRadius: 99,
                }}>
                  {refineState === 'refining' ? 'Generating...' : 'AI Generated'}
                </span>
              </div>
              {refineState === 'done' && !isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  style={{
                    background: 'none', border: 'none',
                    color: 'var(--text-muted)', fontSize: 11,
                    cursor: 'pointer', fontWeight: 500,
                  }}
                >
                  Edit →
                </button>
              )}
            </div>

            <div style={{ position: 'relative', flex: 1 }}>
              <textarea
                value={displayedText}
                onChange={e => handleRefinedEdit(e.target.value)}
                readOnly={!isEditing && refineState === 'refining'}
                className={refineState === 'refining' ? 'typewriter-cursor' : ''}
                style={{
                  minHeight: 260,
                  fontFamily: '"SF Mono", "Fira Code", monospace',
                  fontSize: 11,
                  lineHeight: 1.7,
                  background: 'var(--elevated)',
                  border: `1.5px solid ${capability.promptApproved ? 'var(--success)' : refineState === 'done' ? 'var(--ai-accent)' : 'var(--border)'}`,
                  color: 'var(--text)',
                  resize: 'vertical',
                }}
              />
              {refineState === 'refining' && (
                <div style={{
                  position: 'absolute', bottom: 12, right: 12,
                  width: 8, height: 18,
                  background: 'var(--ai-accent)',
                  borderRadius: 2,
                  animation: 'pulse-soft 0.6s infinite',
                }} />
              )}
            </div>

            {refineState === 'done' && (
              <div style={{ display: 'flex', gap: 10 }}>
                {capability.promptApproved ? (
                  <>
                    <div style={{
                      flex: 1,
                      background: 'var(--success-light)',
                      border: '1px solid var(--success-border)',
                      borderRadius: 'var(--radius)',
                      padding: '10px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: 13,
                      fontWeight: 600,
                      color: 'var(--success)',
                    }}>
                      <span>✓</span> Prompt approved
                    </div>
                    <button
                      onClick={onAdvance}
                      style={{
                        background: 'var(--primary)', color: 'white', border: 'none',
                        borderRadius: 'var(--radius)', padding: '10px 18px',
                        fontSize: 13, fontWeight: 600, cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Test prompt →
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={handleApprove}
                      style={{
                        flex: 1,
                        background: 'var(--success)',
                        color: 'white',
                        border: 'none',
                        borderRadius: 'var(--radius)',
                        padding: '10px 16px',
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      ✓ Approve prompt
                    </button>
                    <button
                      onClick={handleRefine}
                      style={{
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius)',
                        padding: '10px 16px',
                        fontSize: 13,
                        fontWeight: 500,
                        cursor: 'pointer',
                        color: 'var(--text-muted)',
                      }}
                    >
                      ↺ Re-refine
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
