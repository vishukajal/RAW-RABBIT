import {useId, useState} from 'react';
import {ChevronDown, ChevronRight} from 'lucide-react';
import {
  BLOG_ARTICLES,
  ENTERPRISE_PILLARS,
  HERO_TRACE_RUN,
  HOW_IT_WORKS_STEPS,
  PERSONAS,
  PROBLEM_PILLARS,
  RAW_FAQS,
  RAW_MODULES,
  STACK_SURFACES,
  type PersonaSpec,
  type RoutePath,
} from '../data/rawPlatformData';
import {InteractiveTraceExplorer} from '../components/InteractiveTraceExplorer';

interface HomeViewProps {
  onNavigate: (path: RoutePath) => void;
}

export function HomeView({onNavigate}: HomeViewProps) {
  const [activePersona, setActivePersona] = useState<PersonaSpec['id']>('platform');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const heroHeadingId = useId();
  const problemHeadingId = useId();
  const modulesHeadingId = useId();
  const howHeadingId = useId();
  const personaHeadingId = useId();
  const enterpriseHeadingId = useId();
  const faqHeadingId = useId();
  const guidesHeadingId = useId();
  const ctaHeadingId = useId();

  const currentPersona = PERSONAS.find((p) => p.id === activePersona) ?? PERSONAS[0];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActivePersona(PERSONAS[(idx + 1) % PERSONAS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActivePersona(PERSONAS[(idx - 1 + PERSONAS.length) % PERSONAS.length].id);
    }
  };

  return (
    <>
      {/* Hero Section (Arcfront-inspired Void #070707 architectural canvas) */}
      <section aria-labelledby={heroHeadingId} className="bg-[#070707] text-[#F7F8F6] pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 mb-12 font-mono text-[11px] uppercase tracking-widest text-white/60">
            <span>Production Agent Platform</span>
            <span>RAW—001 / ONE SHARED TRACE</span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <div className="space-y-6">
                <h1
                  id={heroHeadingId}
                  className="text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[0.98] tracking-[-0.03em] text-[#F7F8F6]"
                >
                  Optimise your AI agents for <span className="font-serif-accent">accuracy</span> and cost.
                </h1>
                <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl">
                  Build, observe, optimise, attribute, and secure every agent in one platform. RAW routes, caches, compresses, and governs each request, then shows you what it saved.
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-white/50">
                  For platform, engineering, security, and finance teams
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/demo"
                  onClick={(e) => handleLink(e, '/demo')}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-[#070707] transition-colors duration-150 hover:bg-[#C1C2C0] whitespace-nowrap"
                >
                  <span>Establish Contact</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/blog/best-ai-agent-cost-tracking-tools"
                  onClick={(e) => handleLink(e, '/blog/best-ai-agent-cost-tracking-tools')}
                  className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 bg-transparent px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-[#F7F8F6] transition-colors duration-150 hover:bg-[#F7F8F6] hover:text-[#070707] whitespace-nowrap"
                >
                  <span>Read cost guide</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/platform"
                  onClick={(e) => handleLink(e, '/platform')}
                  className="text-xs font-mono uppercase tracking-wider text-white/65 underline underline-offset-4 hover:text-[#F7F8F6] px-2 py-2 whitespace-nowrap"
                >
                  Architecture
                </a>
              </div>
            </div>

            {/* Right 5 Columns: Monochrome Studio Monolith + Field Verification Readout */}
            <div className="lg:col-span-5 flex flex-col border border-white/15 bg-[#121212]">
              <div className="relative h-64 sm:h-72 overflow-hidden border-b border-white/15 bg-[#0A0A0A]">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/bento_core_matrix_1797340877262.jpg"
                    alt="Matte carbon optical prisms and machined cooling fins representing the RAW request-path AI gateway"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover object-center opacity-85"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-6 bg-[#0A0A0A] text-[#F7F8F6]">
                    <span className="font-mono text-xs text-white/60">RAW GATEWAY</span>
                    <p className="text-lg font-medium">Five modules. One shared trace.</p>
                  </div>
                )}
              </div>

              {/* Arcfront-inspired diagnostic field record block */}
              <dl className="p-6 space-y-2.5 font-mono text-xs">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-2 text-white/50">
                  <dt>RECORD</dt>
                  <dd className="text-[#F7F8F6]">{HERO_TRACE_RUN.runId} · {HERO_TRACE_RUN.agentName.toUpperCase()}</dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <dt className="text-white/50">COST PER RUN</dt>
                  <dd className="text-[#F7F8F6] tabular-nums">
                    {HERO_TRACE_RUN.costBefore} → {HERO_TRACE_RUN.costAfter} ({HERO_TRACE_RUN.costDelta})
                  </dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-white/10 pb-2">
                  <dt className="text-white/50">EVAL SCORE</dt>
                  <dd className="text-[#F7F8F6] tabular-nums">
                    {HERO_TRACE_RUN.evalScore} ({HERO_TRACE_RUN.evalDelta} · EVAL-GATED)
                  </dd>
                </div>
                <div className="flex items-baseline justify-between">
                  <dt className="text-white/50">DURATION</dt>
                  <dd className="text-[#F7F8F6] tabular-nums">
                    {HERO_TRACE_RUN.latency} ({HERO_TRACE_RUN.latencyDelta} · 6 SPANS)
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* 4-Column Hairline Verification Strip */}
          <div className="mt-14 grid grid-cols-1 border-y border-white/15 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            <div className="py-5 sm:pr-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">Gateway savings</p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#F7F8F6] tabular-nums">
                {HERO_TRACE_RUN.costAfter} <span className="text-xs text-white/60">{HERO_TRACE_RUN.costDelta}</span>
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">Quality floor</p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#F7F8F6] tabular-nums">
                {HERO_TRACE_RUN.evalScore} <span className="text-xs text-white/60">eval-gated</span>
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">Trace latency</p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#F7F8F6] tabular-nums">
                {HERO_TRACE_RUN.latency} <span className="text-xs text-white/60">{HERO_TRACE_RUN.latencyDelta}</span>
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">Stack coverage</p>
              <p className="mt-1.5 font-mono text-xl font-medium text-[#F7F8F6] tabular-nums">
                44 targets <span className="text-xs text-white/60">split-plane VPC</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Light Editorial Manifesto Band (Origin #F7F8F6 — Arcfront 'THE RECORD / 001' contrast shift) */}
      <section aria-labelledby={problemHeadingId} className="arc-light-scope bg-[#F7F8F6] text-[#070707] py-20 border-b border-black/15">
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-black/55">
                THE RECORD / 001
              </p>
              <h2 id={problemHeadingId} className="text-3xl sm:text-4xl font-medium tracking-tight leading-tight text-[#070707]">
                Agents are in production. Most teams cannot see, tune, or <span className="font-serif-accent">explain</span> what they cost.
              </h2>
              <p className="text-sm text-black/65 leading-relaxed max-w-md">
                Why engineering, security, and FinOps teams place RAW inside the request path instead of stitching isolated proxies and logging wrappers.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-black/15 border-t border-black/15">
              {PROBLEM_PILLARS.map((item) => (
                <article key={item.index} className="py-7 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-baseline">
                  <p className="sm:col-span-2 font-mono text-xs text-black/55">{item.index} /</p>
                  <h3 className="sm:col-span-4 text-lg font-medium text-[#070707]">{item.title}</h3>
                  <p className="sm:col-span-6 text-sm text-black/70 leading-relaxed">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Request-Path Trace & 6 Optimise Levers */}
      <InteractiveTraceExplorer />

      {/* Five Modules Architectural Grid (Dark #070707 — Arcfront numbered architecture index) */}
      <section aria-labelledby={modulesHeadingId} className="bg-[#070707] text-[#F7F8F6] py-20 border-b border-white/15">
        <div className="mx-auto max-w-[1360px] px-6 space-y-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/15 pb-8">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">WHAT WE BUILD · FIVE MODULES</p>
              <h2 id={modulesHeadingId} className="text-3xl sm:text-4xl font-medium tracking-tight text-[#F7F8F6]">
                Everything a production agent needs, around <span className="font-serif-accent">one core</span>.
              </h2>
              <p className="text-sm text-white/65">
                Each module replaces a tool you would otherwise stitch in. Together they share one trace, so a change in Optimise shows up in Observe, Attribute, and Secure.
              </p>
            </div>
            <a
              href="/modules"
              onClick={(e) => handleLink(e, '/modules')}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F7F8F6] underline underline-offset-4 hover:text-[#C1C2C0] whitespace-nowrap shrink-0"
            >
              <span>Inspect all 5 modules</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-3">
            {RAW_MODULES.map((mod) => {
              const isCore = Boolean(mod.isCore);
              return (
                <article
                  key={mod.id}
                  className={`flex flex-col justify-between border-r border-b border-white/15 p-8 transition-colors ${
                    isCore
                      ? 'lg:col-span-2 bg-[#121212]'
                      : 'bg-[#070707] hover:bg-[#101010]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-white/55">
                      <span>{mod.index} / {mod.requestPathStage}</span>
                      {isCore && <span className="text-[#F7F8F6]">CORE REQUEST PATH</span>}
                    </div>

                    <h3 className="text-2xl font-medium text-[#F7F8F6]">{mod.name}</h3>
                    <p className="text-sm text-white/70 leading-relaxed max-w-2xl">{mod.summary}</p>
                    <p className="font-mono text-xs text-white/50">{mod.replaces}</p>

                    <ul className="space-y-2 pt-2 text-sm text-white/85">
                      {mod.capabilities.slice(0, isCore ? 3 : 2).map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-6">
                      {mod.guarantees.slice(0, 2).map((g) => (
                        <div key={g.label}>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">{g.label}</p>
                          <p className="font-mono text-sm font-medium text-[#F7F8F6] tabular-nums">{g.value}</p>
                        </div>
                      ))}
                    </div>
                    <a
                      href={mod.slug}
                      onClick={(e) => handleLink(e, mod.slug)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F7F8F6] hover:text-[#C1C2C0] whitespace-nowrap"
                    >
                      <span>Open {mod.name}</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works & Stack Surfaces (Light #F7F8F6 architectural split) */}
      <section aria-labelledby={howHeadingId} className="arc-light-scope bg-[#F7F8F6] text-[#070707] py-20 border-b border-black/15">
        <div className="mx-auto max-w-[1360px] px-6 space-y-14">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-widest text-black/55">HOW IT WORKS</p>
            <h2 id={howHeadingId} className="text-3xl font-medium tracking-tight text-[#070707]">
              From first trace to cheaper, more accurate agents. No rewrite.
            </h2>
            <p className="text-sm text-black/70">
              Point traffic at RAW, let the trace show where the cost and errors are, switch on the levers that fix them, and prove the result.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <article key={item.step} className="border-r border-b border-black/15 bg-[#FFFFFF] p-7 space-y-2">
                <p className="font-mono text-xs text-black/55">{item.step} /</p>
                <h3 className="text-lg font-medium text-[#070707]">{item.title}</h3>
                <p className="text-sm text-black/70 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="border border-black/15 bg-[#FFFFFF] p-8 space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-black/15 pb-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-black/55">Across the whole AI stack</p>
                <h3 className="text-2xl font-medium text-[#070707] mt-1">
                  One policy and one trace, wherever agents run.
                </h3>
              </div>
              <a
                href="/integrations"
                onClick={(e) => handleLink(e, '/integrations')}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#070707] underline underline-offset-4 hover:text-black/60 whitespace-nowrap"
              >
                <span>Explore 44 integrations</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {STACK_SURFACES.map((surface) => (
                <div key={surface.title} className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-[#070707]">{surface.title}</h4>
                  <p className="text-xs text-black/65 leading-relaxed">{surface.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Role-Tailored Buyer Views (Dark #070707) */}
      <section aria-labelledby={personaHeadingId} className="bg-[#070707] text-[#F7F8F6] py-20 border-b border-white/15">
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-8">
            <div className="space-y-2 max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">INSIDE RAW · TEAM VIEWS</p>
              <h2 id={personaHeadingId} className="text-3xl sm:text-4xl font-medium tracking-tight text-[#F7F8F6]">
                The product, as your teams <span className="font-serif-accent">see it</span>.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Product views by team"
              className="inline-flex flex-wrap gap-1.5"
            >
              {PERSONAS.map((persona, idx) => {
                const selected = persona.id === currentPersona.id;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    role="tab"
                    id={`tab-${persona.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${persona.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActivePersona(persona.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`rounded-[2px] border px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707] font-medium'
                        : 'border-white/20 bg-transparent text-white/70 hover:text-[#F7F8F6]'
                    }`}
                  >
                    {persona.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`panel-${currentPersona.id}`}
            aria-labelledby={`tab-${currentPersona.id}`}
            className="rounded-[2px] border border-white/20 bg-[#121212] p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <p className="font-mono text-xs text-white/55 uppercase tracking-wider">{currentPersona.audience}</p>
                <h3 className="text-2xl sm:text-3xl font-medium text-[#F7F8F6]">
                  {currentPersona.headline}
                </h3>
                <div className="space-y-3 text-sm text-white/75 leading-relaxed">
                  <p>
                    <strong className="font-medium text-[#F7F8F6]">Current gap:</strong>{' '}
                    {currentPersona.problem}
                  </p>
                  <p>
                    <strong className="font-medium text-[#F7F8F6]">In RAW:</strong>{' '}
                    {currentPersona.outcome}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={currentPersona.slug}
                    onClick={(e) => handleLink(e, currentPersona.slug)}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F7F8F6] underline underline-offset-4 hover:text-[#C1C2C0]"
                  >
                    <span>Open {currentPersona.tabLabel} brief</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6 border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 border-white/15">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/55 mb-3">Team view highlights</h4>
                  <ul className="space-y-2.5 text-sm text-white/85">
                    {currentPersona.controls.map((c) => (
                      <li key={c} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-4 border-t border-white/15">
                  {currentPersona.metrics.map((m) => (
                    <div key={m.label} className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs text-white/55">{m.label}</span>
                      <span className="font-mono text-sm font-medium text-[#F7F8F6] tabular-nums text-right">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise 7-Capability Checklist + Blog + Evaluation FAQs on Origin Off-White (#F7F8F6) */}
      <section aria-labelledby={enterpriseHeadingId} className="arc-light-scope bg-[#F7F8F6] text-[#070707] py-20 border-b border-black/15">
        <div className="mx-auto max-w-[1360px] px-6 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-black/15 pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-black/55">VALIDATION · 07 CAPABILITIES</p>
              <h2 id={enterpriseHeadingId} className="text-3xl font-medium tracking-tight text-[#070707]">
                Built for enterprise AI at scale.
              </h2>
            </div>
            <a
              href="/security"
              onClick={(e) => handleLink(e, '/security')}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#070707] underline underline-offset-4 hover:text-black/60 whitespace-nowrap"
            >
              <span>Security details</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {ENTERPRISE_PILLARS.map((pillar) => (
              <article key={pillar.title} className="border-r border-b border-black/15 bg-[#FFFFFF] p-6 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-black/55">{pillar.category}</p>
                <h3 className="text-base font-semibold text-[#070707]">{pillar.title}</h3>
                <p className="text-sm text-black/70 leading-relaxed">{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Research Notes (Arcfront 'The Blog / Editorial Index' layout on #070707) */}
      <section aria-labelledby={guidesHeadingId} className="bg-[#070707] text-[#F7F8F6] py-20 border-b border-white/15">
        <div className="mx-auto max-w-[1360px] px-6 space-y-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/15 pb-8">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">THE BLOG · RESEARCH NOTES</p>
              <h2 id={guidesHeadingId} className="text-3xl font-medium tracking-tight text-[#F7F8F6]">
                Guides for running agents in <span className="font-serif-accent">production</span>.
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleLink(e, '/blog')}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F7F8F6] underline underline-offset-4 hover:text-[#C1C2C0] whitespace-nowrap"
            >
              <span>Editorial index</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="divide-y divide-white/15">
            {BLOG_ARTICLES.map((post) => (
              <article
                key={post.slug}
                className="py-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-baseline"
              >
                <div className="lg:col-span-3 flex flex-wrap items-center gap-2 font-mono text-xs text-white/55">
                  <span className="text-[#F7F8F6]">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.date}</span>
                </div>
                <div className="lg:col-span-7 space-y-2">
                  <h3 className="text-xl font-medium text-[#F7F8F6]">
                    <a
                      href={post.slug}
                      onClick={(e) => handleLink(e, post.slug)}
                      className="hover:text-[#C1C2C0] transition-colors"
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="text-sm text-white/65 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="lg:col-span-2 lg:text-right">
                  <a
                    href={post.slug}
                    onClick={(e) => handleLink(e, post.slug)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#F7F8F6] hover:text-[#C1C2C0]"
                  >
                    <span>Read more</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Evaluation FAQs (Light #F7F8F6) */}
      <section aria-labelledby={faqHeadingId} className="arc-light-scope bg-[#F7F8F6] text-[#070707] py-20">
        <div className="mx-auto max-w-[1360px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-black/55">EVALUATION</p>
              <h2 id={faqHeadingId} className="text-3xl font-medium tracking-tight text-[#070707]">
                Questions for your platform evaluation.
              </h2>
              <p className="text-sm text-black/70">
                Direct answers for platform, engineering, security, and FinOps teams.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/15 border-y border-black/15">
              {RAW_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                const panelId = `faq-panel-${idx}`;
                const triggerId = `faq-trigger-${idx}`;
                return (
                  <div key={faq.question} className="py-4">
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 py-1 text-left text-base font-medium text-[#070707] hover:text-black/65"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-black/60 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="pt-2 pb-1 text-sm text-black/70 leading-relaxed"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion Band (#070707) */}
      <section aria-labelledby={ctaHeadingId} className="bg-[#070707] text-[#F7F8F6] border-t border-white/15 py-20">
        <div className="mx-auto max-w-[1360px] px-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">SEE IT ON YOUR AGENTS</p>
            <h2 id={ctaHeadingId} className="text-3xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
              Find out what your agents could save, <span className="font-serif-accent">without</span> giving up accuracy.
            </h2>
            <p className="text-base text-white/70">
              Bring one agent. We will trace it, optimise it, and show you the cost and quality difference.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="/demo"
              onClick={(e) => handleLink(e, '/demo')}
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0] whitespace-nowrap"
            >
              <span>Request a demo</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/audit"
              onClick={(e) => handleLink(e, '/audit')}
              className="inline-flex items-center gap-2 rounded-[2px] border border-white/25 bg-transparent px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-[#F7F8F6] hover:bg-[#F7F8F6] hover:text-[#070707] whitespace-nowrap"
            >
              <span>View Audit Register</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
