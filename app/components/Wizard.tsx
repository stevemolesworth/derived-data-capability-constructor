'use client';
import { Capability } from '../types';
import Step1Basics from './steps/Step1Basics';
import Step2DataSources from './steps/Step2DataSources';
import Step3Prompt from './steps/Step3Prompt';
import Step4TestRun from './steps/Step4TestRun';
import Step5WidgetConfig from './steps/Step5WidgetConfig';
import Step6Publish from './steps/Step6Publish';

const STEPS = [
  { id: 1, label: 'Basics' },
  { id: 2, label: 'Data sources' },
  { id: 3, label: 'Define the job' },
  { id: 4, label: 'Test & review' },
  { id: 5, label: 'Widget config' },
  { id: 6, label: 'Publish' },
];

function canProceed(step: number, capability: Capability): boolean {
  if (step === 1) return !!(capability.name.trim() && capability.product);
  if (step === 2) return capability.dataSources.length > 0;
  if (step === 3) return capability.promptApproved;
  if (step === 4) return capability.testRunComplete;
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

export default function Wizard({ capability, currentStep, onUpdate, onStepChange, onSaveDraft, onPublish, onCancel }: Props) {
  const canGoNext = canProceed(currentStep, capability);
  const isLastStep = currentStep === 6;
  const isPublished = capability.status === 'published';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Wizard header */}
      <div style={{
        background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 59, zIndex: 50,
      }}>
        {/* Breadcrumb */}
        <div style={{
          padding: '10px 32px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <button onClick={onCancel} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontSize: 12, color: 'var(--text-muted)', fontWeight: 500,
            display: 'flex', alignItems: 'center', gap: 4, padding: 0,
          }}>
            ← Dashboard
          </button>
          <span style={{ color: 'var(--border)', fontSize: 12 }}>/</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{capability.name || 'New capability'}</span>
          <span style={{
            marginLeft: 8,
            background: isPublished ? 'var(--success-light)' : 'var(--warning-light)',
            color: isPublished ? 'var(--success)' : 'var(--warning)',
            border: `1px solid ${isPublished ? 'var(--success-border)' : 'var(--warning-border)'}`,
            fontSize: 10, fontWeight: 600, padding: '1px 8px', borderRadius: 99,
          }}>
            {isPublished ? 'Published' : 'Draft'}
          </span>
        </div>

        {/* Step progress */}
        <div style={{ padding: '0 32px', display: 'flex', alignItems: 'stretch', overflowX: 'auto' }}>
          {STEPS.map((step) => {
            const isActive = step.id === currentStep;
            const isComplete = step.id < currentStep || (step.id === 6 && isPublished);
            const isClickable = step.id <= currentStep || isComplete || (step.id === currentStep + 1 && canGoNext);
            return (
              <button
                key={step.id}
                onClick={() => isClickable && onStepChange(step.id)}
                disabled={!isClickable}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
                  padding: '12px 20px', background: 'none', border: 'none',
                  borderBottom: isActive ? '2px solid var(--primary)' : '2px solid transparent',
                  cursor: isClickable ? 'pointer' : 'not-allowed',
                  opacity: isClickable ? 1 : 0.4, minWidth: 90, flexShrink: 0, transition: 'all 0.15s',
                }}
              >
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: isComplete ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--elevated)',
                  color: isComplete || isActive ? 'white' : 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, transition: 'all 0.2s',
                  border: `1px solid ${isComplete ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--border)'}`,
                }}>
                  {isComplete ? '✓' : step.id}
                </div>
                <span style={{
                  fontSize: 11, fontWeight: isActive ? 600 : 400, whiteSpace: 'nowrap',
                  color: isActive ? 'var(--text)' : isComplete ? 'var(--success)' : 'var(--text-muted)',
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
        {currentStep === 3 && <Step3Prompt capability={capability} onUpdate={onUpdate} onAdvance={() => onStepChange(4)} />}
        {currentStep === 4 && <Step4TestRun capability={capability} onUpdate={onUpdate} />}
        {currentStep === 5 && <Step5WidgetConfig capability={capability} onUpdate={onUpdate} />}
        {currentStep === 6 && <Step6Publish capability={capability} onUpdate={onUpdate} onPublish={onPublish} />}
      </div>

      {/* Footer nav */}
      {!isPublished && (
        <div style={{
          background: 'var(--surface)', borderTop: '1px solid var(--border)',
          padding: '14px 32px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', position: 'sticky', bottom: 0, zIndex: 50,
        }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onCancel} style={{
              background: 'none', border: 'none', color: 'var(--text-muted)',
              fontSize: 13, cursor: 'pointer', fontWeight: 500, padding: '8px 4px',
            }}>Cancel</button>
            <button onClick={onSaveDraft} style={{
              background: 'var(--elevated)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)', padding: '7px 16px',
              fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--text-muted)',
            }}>Save draft</button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--text-subtle)' }}>Step {currentStep} of {STEPS.length}</span>
            {currentStep > 1 && (
              <button onClick={() => onStepChange(currentStep - 1)} style={{
                background: 'var(--elevated)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius)', padding: '8px 18px',
                fontSize: 13, fontWeight: 500, cursor: 'pointer', color: 'var(--text)',
              }}>← Back</button>
            )}
            {!isLastStep ? (
              <button
                onClick={() => canGoNext && onStepChange(currentStep + 1)}
                disabled={!canGoNext}
                style={{
                  background: canGoNext ? 'var(--primary)' : 'var(--elevated)',
                  color: canGoNext ? 'white' : 'var(--text-subtle)',
                  border: `1px solid ${canGoNext ? 'var(--primary)' : 'var(--border)'}`,
                  borderRadius: 'var(--radius)', padding: '8px 22px',
                  fontSize: 13, fontWeight: 600, cursor: canGoNext ? 'pointer' : 'not-allowed', transition: 'all 0.15s',
                }}
              >Continue →</button>
            ) : (
              <button onClick={onPublish} style={{
                background: 'var(--primary)', color: 'white', border: 'none',
                borderRadius: 'var(--radius)', padding: '8px 22px',
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
              }}>🚀 Publish</button>
            )}
          </div>
        </div>
      )}

      {isPublished && (
        <div style={{
          background: 'var(--surface)', borderTop: '1px solid var(--border)',
          padding: '14px 32px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', position: 'sticky', bottom: 0,
        }}>
          <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>✓ Capability is live</span>
          <button onClick={onCancel} style={{
            background: 'var(--primary)', color: 'white', border: 'none',
            borderRadius: 'var(--radius)', padding: '8px 18px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
          }}>← Back to dashboard</button>
        </div>
      )}
    </div>
  );
}
