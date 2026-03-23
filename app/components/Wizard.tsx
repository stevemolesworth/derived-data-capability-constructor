'use client';
import { Capability } from '../types';
import Step1Basics from './steps/Step1Basics';
import Step2DataSources from './steps/Step2DataSources';
import Step3Prompt from './steps/Step3Prompt';
import Step4TestRun from './steps/Step4TestRun';
import Step5WidgetConfig from './steps/Step5WidgetConfig';
import Step6Publish from './steps/Step6Publish';

const STEPS = [
  { id: 1, label: 'Basics', shortLabel: '1' },
  { id: 2, label: 'Data sources', shortLabel: '2' },
  { id: 3, label: 'Define the job', shortLabel: '3' },
  { id: 4, label: 'Test & review', shortLabel: '4' },
  { id: 5, label: 'Widget config', shortLabel: '5' },
  { id: 6, label: 'Publish', shortLabel: '6' },
];

function canProceed(step: number, capability: Capability): boolean {
  if (step === 1) return !!(capability.name.trim() && capability.product);
  if (step === 2) return capability.dataSources.length > 0;
  if (step === 3) return capability.promptApproved;
  if (step === 4) return capability.testRunComplete;
  if (step === 5) return true;
  return true;
}

interface Props {
  capability: Capability;
  currentStep: number;
  onUpdate: (updates: Partial<Capability>) => void;
  onStepChange: (step: number) => void;
  onSaveDraft: () => void;
  onPublish: () => void;
  onCancel: () => void;
}

export default function Wizard({
  capability, currentStep, onUpdate, onStepChange, onSaveDraft, onPublish, onCancel
}: Props) {
  const canGoNext = canProceed(currentStep, capability);
  const isLastStep = currentStep === 6;
  const isPublished = capability.status === 'published';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Wizard header */}
      <div style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: 60,
        zIndex: 50,
      }}>
        {/* Breadcrumb */}
        <div style={{ padding: '12px 32px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={onCancel}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 12, color: 'var(--text-muted)', fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 4,
            }}
          >
            ← Dashboard
          </button>
          <span style={{ color: 'var(--border)', fontSize: 12 }}>/</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {capability.name || 'New capability'}
          </span>
          <span style={{
            marginLeft: 8,
            background: isPublished ? 'var(--success-light)' : 'var(--primary-light)',
            color: isPublished ? 'var(--success)' : 'var(--primary)',
            border: `1px solid ${isPublished ? '#86EFAC' : '#C3D4F8'}`,
            fontSize: 10, fontWeight: 600, padding: '1px 8px', borderRadius: 99,
          }}>
            {isPublished ? 'Published' : 'Draft'}
          </span>
        </div>

        {/* Step progress */}
        <div style={{ padding: '0 32px', display: 'flex', alignItems: 'stretch', overflowX: 'auto' }}>
          {STEPS.map((step, i) => {
            const isActive = step.id === currentStep;
            const isComplete = step.id < currentStep || (step.id === 6 && isPublished);
            const isClickable = step.id <= currentStep || isComplete;
            return (
              <button
                key={step.id}
                onClick={() => isClickable && onStepChange(step.id)}
                disabled={!isClickable}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                  padding: '14px 20px',
                  background: 'none',
                  border: 'none',
                  borderBottom: isActive
                    ? '2px solid var(--primary)'
                    : '2px solid transparent',
                  cursor: isClickable ? 'pointer' : 'not-allowed',
                  opacity: isClickable ? 1 : 0.5,
                  minWidth: 100,
                  flexShrink: 0,
                  transition: 'all 0.15s',
                }}
              >
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: isComplete
                    ? 'var(--success)'
                    : isActive
                    ? 'var(--primary)'
                    : 'var(--border)',
                  color: isComplete || isActive ? 'white' : 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700,
                  transition: 'all 0.2s',
                }}>
                  {isComplete ? '✓' : step.id}
                </div>
                <span style={{
                  fontSize: 11,
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--primary)' : isComplete ? 'var(--success)' : 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                }}>
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div style={{ flex: 1, padding: '32px', maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        {currentStep === 1 && <Step1Basics capability={capability} onUpdate={onUpdate} />}
        {currentStep === 2 && <Step2DataSources capability={capability} onUpdate={onUpdate} />}
        {currentStep === 3 && <Step3Prompt capability={capability} onUpdate={onUpdate} />}
        {currentStep === 4 && <Step4TestRun capability={capability} onUpdate={onUpdate} />}
        {currentStep === 5 && <Step5WidgetConfig capability={capability} onUpdate={onUpdate} />}
        {currentStep === 6 && (
          <Step6Publish
            capability={capability}
            onUpdate={onUpdate}
            onPublish={onPublish}
          />
        )}
      </div>

      {/* Footer navigation */}
      {!isPublished && (
        <div style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          bottom: 0,
          zIndex: 50,
        }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={onCancel}
              style={{
                background: 'none', border: 'none',
                color: 'var(--text-muted)', fontSize: 13,
                cursor: 'pointer', fontWeight: 500, padding: '8px 4px',
              }}
            >
              Cancel
            </button>
            <button
              onClick={onSaveDraft}
              style={{
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: '8px 16px',
                fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--text-muted)',
              }}
            >
              Save draft
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>
              Step {currentStep} of {STEPS.length}
            </span>
            {currentStep > 1 && (
              <button
                onClick={() => onStepChange(currentStep - 1)}
                style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)', padding: '9px 18px',
                  fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--text)',
                }}
              >
                ← Back
              </button>
            )}
            {!isLastStep ? (
              <button
                onClick={() => canGoNext && onStepChange(currentStep + 1)}
                disabled={!canGoNext}
                style={{
                  background: canGoNext ? 'var(--primary)' : '#E2E8F0',
                  color: canGoNext ? 'white' : 'var(--text-subtle)',
                  border: 'none',
                  borderRadius: 'var(--radius)', padding: '9px 24px',
                  fontSize: 13, fontWeight: 600,
                  cursor: canGoNext ? 'pointer' : 'not-allowed',
                  transition: 'all 0.15s',
                }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={onPublish}
                style={{
                  background: 'linear-gradient(135deg, #1E50C8, #2D5BE3)',
                  color: 'white', border: 'none',
                  borderRadius: 'var(--radius)', padding: '9px 24px',
                  fontSize: 13, fontWeight: 700, cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(30, 80, 200, 0.35)',
                }}
              >
                🚀 Publish
              </button>
            )}
          </div>
        </div>
      )}

      {isPublished && (
        <div style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          padding: '16px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          bottom: 0,
        }}>
          <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>
            ✓ Capability is live
          </span>
          <button
            onClick={onCancel}
            style={{
              background: 'var(--primary)', color: 'white',
              border: 'none', borderRadius: 'var(--radius)',
              padding: '9px 20px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
            }}
          >
            ← Back to dashboard
          </button>
        </div>
      )}
    </div>
  );
}
