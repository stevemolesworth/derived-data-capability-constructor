import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Derived Data Capabilities — Diligent',
  description: 'What derived data capabilities are, how they work, and how product teams use the DDCC to build them.',
};

export default function AboutPage() {
  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif', color: '#0E1B33', background: '#FFFFFF' }}>

      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E2E8F0',
        padding: '0 48px', height: 56,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 7,
            background: 'linear-gradient(135deg, #1E50C8, #2D5BE3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontWeight: 800, fontSize: 12,
          }}>D</div>
          <span style={{ fontWeight: 600, fontSize: 14, color: '#0E1B33' }}>Diligent</span>
          <span style={{ color: '#D1DCE8' }}>/</span>
          <span style={{ fontSize: 13, color: '#4B5A6E' }}>Derived Data</span>
          <span style={{ color: '#D1DCE8' }}>/</span>
          <span style={{ fontSize: 13, color: '#4B5A6E' }}>Overview</span>
        </div>
        <Link href="/" style={{
          background: '#F0F4FA', color: '#1E50C8',
          border: '1px solid #D1DCE8',
          borderRadius: 7, padding: '6px 14px',
          fontSize: 13, fontWeight: 600, textDecoration: 'none',
        }}>
          ← Back to DDCC
        </Link>
      </nav>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '56px 48px 96px' }}>

        {/* Page title */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#8A9AB0', textTransform: 'uppercase', marginBottom: 12 }}>
            Internal documentation
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: '#0E1B33', lineHeight: 1.15, letterSpacing: '-0.02em', marginBottom: 16 }}>
            Derived Data Capabilities
          </h1>
          <p style={{ fontSize: 17, color: '#4B5A6E', lineHeight: 1.7, maxWidth: 640 }}>
            A derived data capability is a configurable AI-powered widget that surfaces GRC insight inside a Diligent product. This document explains what they are, what makes them possible, and how product teams use the DDCC to build them.
          </p>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', marginBottom: 48 }} />

        {/* Contents */}
        <nav style={{ marginBottom: 48 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: '#8A9AB0', textTransform: 'uppercase', marginBottom: 12 }}>
            Contents
          </div>
          <ol style={{ paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              ['#the-three-questions', 'The three questions'],
              ['#the-data', 'The underlying data'],
              ['#privacy', 'Privacy and data handling'],
              ['#ddcc', 'Using the DDCC'],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} style={{ fontSize: 14, color: '#1E50C8', textDecoration: 'none' }}>{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Section 1 */}
        <section id="the-three-questions" style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0E1B33', marginBottom: 16, letterSpacing: '-0.01em' }}>
            The three questions
          </h2>
          <p style={{ fontSize: 15, color: '#4B5A6E', lineHeight: 1.75, marginBottom: 20 }}>
            Each derived data capability is designed to answer one or more of three questions that recur across GRC workflows. These questions shape the structure of every capability's output.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 24 }}>
            {[
              {
                q: 'How am I doing?',
                color: '#1E50C8',
                bg: '#EEF3FD',
                border: '#C3D4F8',
                body: 'A current-state assessment for a specific GRC area — typically expressed as a score or health indicator with a short trend and a plain-language summary. Where ecosystem data is available, this can include a peer percentile to give the score context.',
              },
              {
                q: 'What could I improve?',
                color: '#D97706',
                bg: '#FFFBEB',
                border: '#FCD34D',
                body: 'A ranked list of recommended actions. The ranking weights regulatory exposure, likely impact, and estimated effort. The goal is to give users a short, prioritised list rather than a comprehensive compliance checklist.',
              },
              {
                q: 'How can I do it?',
                color: '#7C3AED',
                bg: '#F5F3FF',
                border: '#DDD6FE',
                body: 'Step-by-step guidance for the highest-priority recommendations, including where Diligent products or agentic systems can perform or assist with the work directly. This is where the capability connects insight to action.',
              },
            ].map(item => (
              <div key={item.q} style={{
                background: item.bg,
                border: `1px solid ${item.border}`,
                borderRadius: 10,
                padding: '20px 24px',
              }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: item.color, marginBottom: 8 }}>
                  {item.q}
                </div>
                <p style={{ fontSize: 14, color: '#4B5A6E', lineHeight: 1.7, margin: 0 }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <p style={{ fontSize: 14, color: '#8A9AB0', lineHeight: 1.7 }}>
            Not every capability needs to answer all three. A widget might focus only on the current-state question, or only surface recommended actions. The prompt configuration in the DDCC determines which questions a capability addresses and how much depth each receives.
          </p>
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', marginBottom: 64 }} />

        {/* Section 2 */}
        <section id="the-data" style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0E1B33', marginBottom: 16, letterSpacing: '-0.01em' }}>
            The underlying data
          </h2>
          <p style={{ fontSize: 15, color: '#4B5A6E', lineHeight: 1.75, marginBottom: 20 }}>
            Each capability draws on some combination of two data pools, configured per capability in the DDCC.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
            <div style={{ background: '#F8FAFF', border: '1px solid #D1DCE8', borderRadius: 10, padding: '20px 24px' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0E1B33', marginBottom: 8 }}>
                Client's own data
              </div>
              <p style={{ fontSize: 14, color: '#4B5A6E', lineHeight: 1.7, margin: 0 }}>
                The organisation's own activity within Diligent products — meetings, policies, risk registers, decisions, documents. This is the primary input for any current-state assessment. Scoping can be limited to a single product or drawn from across the full Diligent suite.
              </p>
            </div>
            <div style={{ background: '#F8FAFF', border: '1px solid #D1DCE8', borderRadius: 10, padding: '20px 24px' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#0E1B33', marginBottom: 8 }}>
                Diligent ecosystem data
              </div>
              <p style={{ fontSize: 14, color: '#4B5A6E', lineHeight: 1.7, margin: '0 0 10px' }}>
                Anonymised, aggregated patterns derived from activity across Diligent's broader client base. Diligent works with over 25,000 organisations across every sector and geography — the volume and breadth of this dataset is what makes meaningful benchmarking possible.
              </p>
              <p style={{ fontSize: 14, color: '#4B5A6E', lineHeight: 1.7, margin: 0 }}>
                When this source is enabled, capabilities can include peer comparison — showing where a client sits relative to similar organisations — and recommendations informed by what tends to work across the ecosystem, not just theory.
              </p>
            </div>
          </div>

          <p style={{ fontSize: 14, color: '#8A9AB0', lineHeight: 1.7 }}>
            <strong style={{ color: '#4B5A6E' }}>Note:</strong> "Diligent ecosystem" is a working name for the aggregate benchmark dataset. A more specific client-facing term is under consideration.
          </p>
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', marginBottom: 64 }} />

        {/* Section 3 */}
        <section id="privacy" style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0E1B33', marginBottom: 16, letterSpacing: '-0.01em' }}>
            Privacy and data handling
          </h2>
          <p style={{ fontSize: 15, color: '#4B5A6E', lineHeight: 1.75, marginBottom: 24 }}>
            The following principles govern how data is handled across all derived data capabilities.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              {
                title: 'No client data is shared with other clients',
                body: 'Individual client data is never exposed to other clients in any form. Ecosystem benchmarks are derived from aggregated statistical patterns, not from sharing or pooling raw records.',
              },
              {
                title: 'Ecosystem participation is opt-in',
                body: 'Clients choose whether to contribute to and draw from ecosystem benchmarks. Capabilities are designed to function in either mode — though benchmarking and peer comparison features require ecosystem data to be enabled.',
              },
              {
                title: 'Differential privacy on aggregate outputs',
                body: 'Statistical noise is applied to aggregated outputs to prevent reverse-engineering of individual organisation data from benchmark results.',
              },
              {
                title: 'Jurisdiction and residency compliance',
                body: 'Data pipelines respect client-specific requirements including GDPR, data residency constraints, and sector-specific regulation. These are handled at the infrastructure level, not configured per capability.',
              },
              {
                title: 'Full audit trail per capability',
                body: 'Every time a capability runs, a log entry is written recording the timestamp, the model used, token count, and a summary of what was displayed. This log is accessible from the DDCC publish screen and is maintained for audit purposes.',
              },
            ].map((item, i, arr) => (
              <div key={item.title} style={{
                padding: '20px 0',
                borderBottom: i < arr.length - 1 ? '1px solid #E2E8F0' : 'none',
              }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#0E1B33', marginBottom: 6 }}>
                  {item.title}
                </div>
                <p style={{ fontSize: 14, color: '#4B5A6E', lineHeight: 1.7, margin: 0 }}>
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', marginBottom: 64 }} />

        {/* Section 4 */}
        <section id="ddcc" style={{ marginBottom: 64 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: '#0E1B33', marginBottom: 16, letterSpacing: '-0.01em' }}>
            Using the DDCC
          </h2>
          <p style={{ fontSize: 15, color: '#4B5A6E', lineHeight: 1.75, marginBottom: 24 }}>
            The Derived Data Capability Constructor is the internal tool product teams use to configure and publish capabilities. It is a six-step process:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              {
                step: '1',
                label: 'Define the capability',
                body: 'Give the capability a name and assign it to a product. An ID is auto-generated for tracking and embed reference. A description is optional but useful for the registry.',
              },
              {
                step: '2',
                label: 'Configure data sources',
                body: 'Set the data scope (product-specific or global across all Diligent products) and select which sources to draw from (client data, ecosystem data, or both).',
              },
              {
                step: '3',
                label: 'Define the job to be done',
                body: 'Write a plain-language description of what the capability should do. A built-in AI refinement step structures this into a full prompt, which the user then reviews, edits if needed, and approves before proceeding.',
              },
              {
                step: '4',
                label: 'Test the output',
                body: 'Run the approved prompt and review the output. The test displays a simulated response across the three output sections. If the output is not right, the user can return to the prompt or data configuration steps.',
              },
              {
                step: '5',
                label: 'Configure the widget',
                body: 'Set the widget type (overview, actions, or detailed), size (1/3, 2/3, or full width), execution mode (on page load, scheduled, or user-triggered), and display options including urgency colour coding, peer comparison visibility, and user feedback collection. A live preview updates as options change.',
              },
              {
                step: '6',
                label: 'Publish',
                body: 'Review the full configuration summary, publish the capability, and copy the embed code. The embed code references the capability ID and widget configuration and is placed in the target product page. Once published, the audit log and analytics are accessible from this screen.',
              },
            ].map((item, i, arr) => (
              <div key={item.step} style={{
                display: 'flex', gap: 20,
                padding: '20px 0',
                borderBottom: i < arr.length - 1 ? '1px solid #E2E8F0' : 'none',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                  background: '#EEF3FD', color: '#1E50C8',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, marginTop: 2,
                }}>
                  {item.step}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#0E1B33', marginBottom: 6 }}>
                    {item.label}
                  </div>
                  <p style={{ fontSize: 14, color: '#4B5A6E', lineHeight: 1.7, margin: 0 }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            marginTop: 32,
            background: '#F8FAFF', border: '1px solid #D1DCE8',
            borderRadius: 10, padding: '16px 20px',
            fontSize: 14, color: '#4B5A6E', lineHeight: 1.7,
          }}>
            <strong style={{ color: '#0E1B33' }}>Supported products:</strong>{' '}
            Capabilities can be added to any product in the Diligent suite — Boards & Governance, Entity Management, Policy Manager, Risk & Compliance, Audit Management, ESG & Sustainability, Insider Risk Management, and Contracts & Obligations.
          </div>
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid #E2E8F0', marginBottom: 40 }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: '#8A9AB0' }}>
            DDCC v0.1 · Internal use only
          </span>
          <Link href="/" style={{
            background: '#1E50C8', color: 'white',
            borderRadius: 8, padding: '9px 20px',
            fontSize: 13, fontWeight: 600, textDecoration: 'none',
          }}>
            Open DDCC →
          </Link>
        </div>

      </div>
    </div>
  );
}
