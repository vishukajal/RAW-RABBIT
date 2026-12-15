import {useId, useState} from 'react';
import {AUDIT_FIX_REGISTER, type AuditFinding, type RoutePath} from '../data/rawPlatformData';

interface AuditFixRegisterViewProps {
  onNavigate: (path: RoutePath) => void;
}

const SEVERITIES: ('All' | AuditFinding['severity'])[] = ['All', 'P0 Critical', 'P1 High', 'P2 Medium'];
const DOMAINS: ('All' | AuditFinding['category'])[] = [
  'All',
  'Semantic HTML',
  'Accessibility',
  'IA & Navigation',
  'SEO & Security',
  'Conversion UX',
  'Visual & Contrast',
];

export function AuditFixRegisterView({onNavigate}: AuditFixRegisterViewProps) {
  const [severityFilter, setSeverityFilter] = useState<'All' | AuditFinding['severity']>('All');
  const [domainFilter, setDomainFilter] = useState<'All' | AuditFinding['category']>('All');
  const headingId = useId();

  const filtered = AUDIT_FIX_REGISTER.filter((item) => {
    const matchSev = severityFilter === 'All' || item.severity === severityFilter;
    const matchDom = domainFilter === 'All' || item.category === domainFilter;
    return matchSev && matchDom;
  });

  const p0Count = AUDIT_FIX_REGISTER.filter((i) => i.severity === 'P0 Critical').length;
  const p1Count = AUDIT_FIX_REGISTER.filter((i) => i.severity === 'P1 High').length;
  const p2Count = AUDIT_FIX_REGISTER.filter((i) => i.severity === 'P2 Medium').length;

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-12">
        <section aria-labelledby={headingId} className="space-y-4 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">
            LIVE-SITE AUDIT &amp; REDESIGN CHANGELOG
          </p>
          <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
            raw.rabbitt.ai audit findings and <span className="font-serif-accent">implemented</span> fixes.
          </h1>
          <p className="text-base text-white/70 leading-relaxed">
            Every defect documented from inspecting the live HTML, headers, sitemap, JS bundles, and semantic landmark tree of raw.rabbitt.ai—paired with the structural fix shipped in this redesign.
          </p>
        </section>

        <section
          aria-label="Audit summary counts"
          className="grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-4"
        >
          <div className="border-r border-b border-white/15 bg-[#121212] p-5">
            <p className="font-mono text-[11px] uppercase text-white/55">Total Audited Bugs</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#F7F8F6] tabular-nums">{AUDIT_FIX_REGISTER.length}</p>
          </div>
          <div className="border-r border-b border-white/15 bg-[#121212] p-5">
            <p className="font-mono text-[11px] uppercase text-white/55">P0 Critical (Blockers)</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#F7F8F6] tabular-nums">{p0Count}</p>
          </div>
          <div className="border-r border-b border-white/15 bg-[#121212] p-5">
            <p className="font-mono text-[11px] uppercase text-white/55">P1 High</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#F7F8F6] tabular-nums">{p1Count}</p>
          </div>
          <div className="border-r border-b border-white/15 bg-[#121212] p-5">
            <p className="font-mono text-[11px] uppercase text-white/55">P2 Medium</p>
            <p className="mt-1 font-mono text-2xl font-medium text-[#F7F8F6] tabular-nums">{p2Count}</p>
          </div>
        </section>

        <div className="flex flex-col gap-4 border-y border-white/15 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by severity" className="flex flex-wrap gap-1.5">
            {SEVERITIES.map((sev) => (
              <button
                key={sev}
                type="button"
                aria-pressed={severityFilter === sev}
                onClick={() => setSeverityFilter(sev)}
                className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs whitespace-nowrap ${
                  severityFilter === sev
                    ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                    : 'border-white/20 text-white/70 hover:text-[#F7F8F6]'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          <div role="group" aria-label="Filter by audit domain" className="flex flex-wrap gap-1.5">
            {DOMAINS.map((dom) => (
              <button
                key={dom}
                type="button"
                aria-pressed={domainFilter === dom}
                onClick={() => setDomainFilter(dom)}
                className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs whitespace-nowrap ${
                  domainFilter === dom
                    ? 'border-[#F7F8F6] bg-white/15 text-[#F7F8F6]'
                    : 'border-white/20 text-white/70 hover:text-[#F7F8F6]'
                }`}
              >
                {dom}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-white/15 border-y border-white/15">
          {filtered.map((item) => (
            <article key={item.id} className="py-7 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/55">
                  <span className="font-semibold text-[#F7F8F6]">{item.id}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F7F8F6]">{item.severity}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>
                <span className="font-mono text-xs text-white/50">{item.whereFixed}</span>
              </div>

              <h2 className="text-lg font-medium text-[#F7F8F6]">{item.title}</h2>

              <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2 text-sm">
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">Observed on live raw.rabbitt.ai</p>
                  <p className="text-white/70 leading-relaxed">{item.liveEvidence}</p>
                </div>
                <div className="space-y-1">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/80">Implemented redesign fix</p>
                  <p className="text-[#F7F8F6] leading-relaxed">{item.redesignFix}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border border-white/20 bg-[#121212] p-6">
          <p className="text-sm text-white/70">
            Inspect the live fixes directly across the redesigned routes:
          </p>
          <div className="flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wider">
            <button type="button" onClick={() => onNavigate('/')} className="underline underline-offset-4 hover:text-[#C1C2C0]">
              Home
            </button>
            <button type="button" onClick={() => onNavigate('/platform')} className="underline underline-offset-4 hover:text-[#C1C2C0]">
              Platform
            </button>
            <button type="button" onClick={() => onNavigate('/pricing')} className="underline underline-offset-4 hover:text-[#C1C2C0]">
              Pricing
            </button>
            <button type="button" onClick={() => onNavigate('/security')} className="underline underline-offset-4 hover:text-[#C1C2C0]">
              Security
            </button>
            <button type="button" onClick={() => onNavigate('/demo')} className="underline underline-offset-4 hover:text-[#C1C2C0]">
              2-Step Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
