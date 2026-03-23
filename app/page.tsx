'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Capability, createNewCapability, MOCK_CAPABILITIES } from './types';
import Dashboard from './components/Dashboard';
import Wizard from './components/Wizard';

type AppView = 'dashboard' | 'wizard';

function parseUrl(): { capId: string | null; step: number } {
  if (typeof window === 'undefined') return { capId: null, step: 1 };
  const params = new URLSearchParams(window.location.search);
  return {
    capId: params.get('cap'),
    step: parseInt(params.get('step') ?? '1', 10) || 1,
  };
}

function buildUrl(view: AppView, capId?: string, step?: number): string {
  if (view === 'dashboard') return '/';
  const params = new URLSearchParams();
  if (capId) params.set('cap', capId);
  if (step && step > 1) params.set('step', String(step));
  return `/?${params.toString()}`;
}

export default function Home() {
  const [view, setView] = useState<AppView>('dashboard');
  const [capabilities, setCapabilities] = useState<Capability[]>(MOCK_CAPABILITIES);
  const [currentCapability, setCurrentCapability] = useState<Capability | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [sessionId, setSessionId] = useState('');
  const isPopState = useRef(false);

  useEffect(() => {
    setSessionId(`sess-${Math.random().toString(36).substring(2, 10)}`);
    const { capId, step } = parseUrl();
    if (capId) {
      const cap = MOCK_CAPABILITIES.find(c => c.id === capId);
      if (cap) {
        setCurrentCapability({ ...cap });
        setCurrentStep(step);
        setView('wizard');
      }
    }
  }, []);

  useEffect(() => {
    if (isPopState.current) { isPopState.current = false; return; }
    const url = buildUrl(view, currentCapability?.id, currentStep);
    const current = window.location.pathname + window.location.search;
    if (url !== current) {
      window.history.pushState({ view, capId: currentCapability?.id, step: currentStep }, '', url);
    }
  }, [view, currentCapability?.id, currentStep]);

  useEffect(() => {
    const onPopState = (e: PopStateEvent) => {
      isPopState.current = true;
      const state = e.state as { view?: AppView; capId?: string; step?: number } | null;
      if (!state || state.view === 'dashboard') {
        setView('dashboard'); setCurrentCapability(null); setCurrentStep(1); return;
      }
      const { capId, step } = parseUrl();
      const id = state.capId ?? capId;
      const targetStep = state.step ?? step;
      if (id) {
        setCapabilities(prev => {
          const cap = prev.find(c => c.id === id);
          if (cap) { setCurrentCapability({ ...cap }); setCurrentStep(targetStep); setView('wizard'); }
          else { setView('dashboard'); setCurrentCapability(null); }
          return prev;
        });
      } else { setView('dashboard'); setCurrentCapability(null); }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleCreateNew = useCallback(() => {
    const newCap = createNewCapability();
    setCurrentCapability(newCap); setCurrentStep(1); setView('wizard');
  }, []);

  const handleEdit = useCallback((id: string) => {
    setCapabilities(prev => {
      const cap = prev.find(c => c.id === id);
      if (!cap) return prev;
      setCurrentCapability({ ...cap });
      let step = 1;
      if (cap.name && cap.product) step = 2;
      if (cap.dataSources.length > 0 && step >= 2) step = 3;
      if (cap.promptApproved && step >= 3) step = 4;
      if (cap.testRunComplete && step >= 4) step = 5;
      if (cap.status === 'published') step = 6;
      setCurrentStep(step); setView('wizard');
      return prev;
    });
  }, []);

  const handleUpdate = useCallback((updates: Partial<Capability>) => {
    setCurrentCapability(prev => prev ? { ...prev, ...updates, updatedAt: new Date().toISOString() } : prev);
  }, []);

  const handleSaveDraft = useCallback(() => {
    setCurrentCapability(prev => {
      if (!prev) return prev;
      setCapabilities(caps => {
        const exists = caps.find(c => c.id === prev.id);
        return exists ? caps.map(c => c.id === prev.id ? prev : c) : [...caps, prev];
      });
      return prev;
    });
  }, []);

  const handlePublish = useCallback(() => {
    setCurrentCapability(prev => {
      if (!prev) return prev;
      const published = { ...prev, status: 'published' as const, updatedAt: new Date().toISOString() };
      setCapabilities(caps => {
        const exists = caps.find(c => c.id === published.id);
        return exists ? caps.map(c => c.id === published.id ? published : c) : [...caps, published];
      });
      setCurrentStep(6);
      return published;
    });
  }, []);

  const handleCancel = useCallback(() => {
    handleSaveDraft(); setView('dashboard'); setCurrentCapability(null);
  }, [handleSaveDraft]);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* 3px brand bar */}
      <div style={{ height: 3, background: '#e5252e', position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200 }} />

      {/* App header */}
      <header style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
        padding: '0 32px',
        height: 56,
        marginTop: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 3,
        zIndex: 100,
        boxShadow: 'var(--shadow-sm)',
      }}>
        <button
          onClick={handleCancel}
          style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
        >
          <div style={{
            width: 30, height: 30, borderRadius: 7,
            background: '#e5252e',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 700, fontSize: 14,
          }}>
            D
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', lineHeight: 1.2 }}>DDCC</div>
            <div style={{ fontSize: 11, color: 'var(--text-subtle)', lineHeight: 1.2 }}>Derived Data Capability Constructor</div>
          </div>
          <div style={{
            marginLeft: 4,
            background: 'var(--ai-light)',
            border: '1px solid var(--ai-border)',
            color: 'var(--ai-accent)',
            fontSize: 10, fontWeight: 600,
            padding: '2px 7px', borderRadius: 99,
          }}>
            v0.1
          </div>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 11, color: 'var(--text-subtle)', fontFamily: 'monospace' }}>{sessionId}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: '#e5252e',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: 11, fontWeight: 700,
            }}>D</div>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Diligent Team</span>
          </div>
        </div>
      </header>

      {view === 'dashboard' ? (
        <Dashboard capabilities={capabilities} onCreateNew={handleCreateNew} onEdit={handleEdit} />
      ) : currentCapability ? (
        <Wizard
          capability={currentCapability}
          currentStep={currentStep}
          onUpdate={handleUpdate}
          onStepChange={setCurrentStep}
          onSaveDraft={handleSaveDraft}
          onPublish={handlePublish}
          onCancel={handleCancel}
        />
      ) : null}
    </div>
  );
}
