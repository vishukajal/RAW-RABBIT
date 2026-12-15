import {useId, useState} from 'react';
import {ChevronRight} from 'lucide-react';
import {
  INTEGRATION_GROUPS,
  PERSONAS,
  PRICING_MODELS,
  RAW_FAQS,
  type IntegrationGroup,
  type RoutePath,
} from '../data/rawPlatformData';

interface NavProps {
  onNavigate: (path: RoutePath) => void;
}

export function SolutionsView({currentPath, onNavigate}: NavProps & {currentPath: RoutePath}) {
  const headingId = useId();
  const activePersona = PERSONAS.find((p) => p.slug === currentPath) ?? PERSONAS[0];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-12">
        <section aria-labelledby={headingId} className="space-y-6 border-b border-white/15 pb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">INSIDE RAW · BY TEAM</p>
            <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
              The product, as your teams <span className="font-serif-accent">see it</span>.
            </h1>
            <p className="text-base text-white/70">
              Dedicated views for Platform &amp; AI engineering, Security &amp; governance, and Finance &amp; FinOps—backed by one shared trace.
            </p>
          </div>

          <nav aria-label="Team solutions" className="flex flex-wrap gap-2">
            {PERSONAS.map((persona) => {
              const selected = persona.slug === activePersona.slug;
              return (
                <a
                  key={persona.id}
                  href={persona.slug}
                  onClick={(e) => handleLink(e, persona.slug)}
                  aria-current={selected ? 'page' : undefined}
                  className={`rounded-[2px] border px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap ${
                    selected
                      ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707] font-medium'
                      : 'border-white/20 bg-transparent text-white/75 hover:border-white/45 hover:text-[#F7F8F6]'
                  }`}
                >
                  {persona.tabLabel}
                </a>
              );
            })}
          </nav>
        </section>

        <section aria-label={activePersona.tabLabel} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs uppercase tracking-wider text-white/55">{activePersona.audience}</p>
            <h2 className="text-3xl font-medium tracking-tight text-[#F7F8F6]">{activePersona.headline}</h2>
            <div className="space-y-4 text-base text-white/75 leading-relaxed">
              <p>
                <strong className="font-medium text-[#F7F8F6]">Current bottleneck:</strong> {activePersona.problem}
              </p>
              <p>
                <strong className="font-medium text-[#F7F8F6]">How RAW resolves it:</strong> {activePersona.outcome}
              </p>
            </div>

            <div className="border border-white/20 bg-[#121212] p-6 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-white/60">Daily workflow capabilities</h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                {activePersona.controls.map((ctrl) => (
                  <li key={ctrl} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside aria-label="Team benchmarks" className="lg:col-span-5 space-y-6">
            <div className="border border-white/20 bg-[#121212] p-7 space-y-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-white/60">Key specifications</h3>
              <dl className="space-y-4">
                {activePersona.metrics.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between border-b border-white/15 pb-3">
                    <dt className="text-sm text-white/65">{m.label}</dt>
                    <dd className="font-mono text-sm font-medium text-[#F7F8F6] tabular-nums text-right">{m.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="/demo"
                onClick={(e) => handleLink(e, '/demo')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#F7F8F6] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0]"
              >
                <span>Book {activePersona.tabLabel} walkthrough</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}

export function PricingView({onNavigate}: NavProps) {
  const headingId = useId();
  const faqId = useId();
  const pricingFaqs = RAW_FAQS.filter((f) => f.category === 'pricing' || f.question.includes('five modules'));

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-16">
        <section aria-labelledby={headingId} className="space-y-4 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">HOW RAW IS PRICED</p>
          <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
            Tailored to your traffic, active modules, and <span className="font-serif-accent">deployment</span> model.
          </h1>
          <p className="text-base text-white/70">
            Bring your own model providers and keys. We share a tailored quote after a short discovery call or proof of value on one of your agents.
          </p>
        </section>

        <section aria-label="Pricing dimensions" className="grid grid-cols-1 border-l border-t border-white/15 lg:grid-cols-3">
          {PRICING_MODELS.map((dim) => (
            <article key={dim.title} className="flex flex-col justify-between border-r border-b border-white/15 bg-[#121212] p-8 space-y-5">
              <div className="space-y-3">
                <p className="font-mono text-xs text-white/55 uppercase tracking-wider">{dim.subtitle}</p>
                <h2 className="text-2xl font-medium text-[#F7F8F6]">{dim.title}</h2>
                <p className="text-sm text-white/70 leading-relaxed">{dim.description}</p>
                <ul className="space-y-2.5 pt-4 border-t border-white/15 text-sm text-white/85">
                  {dim.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section aria-label="Proof of value CTA" className="border border-white/25 bg-[#121212] p-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl font-medium text-[#F7F8F6]">Start with a 30-minute discovery &amp; proof of value</h2>
            <p className="text-sm text-white/70">
              Bring one agent. We trace it, apply routing, caching, and compression, and show you the exact cost and quality delta alongside a tailored quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/demo"
              onClick={(e) => handleLink(e, '/demo')}
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0] whitespace-nowrap"
            >
              <span>Request a tailored quote</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section aria-labelledby={faqId} className="arc-light-scope bg-[#F7F8F6] text-[#070707] p-8 space-y-6">
          <h2 id={faqId} className="text-2xl font-medium text-[#070707]">Evaluation &amp; pricing questions</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 text-sm">
            {pricingFaqs.map((faq) => (
              <div key={faq.question} className="space-y-1.5 border-t border-black/15 pt-4">
                <h3 className="font-semibold text-[#070707]">{faq.question}</h3>
                <p className="text-black/70 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function IntegrationsView({onNavigate}: NavProps) {
  const [selectedGroup, setSelectedGroup] = useState<'all' | IntegrationGroup['id']>('all');
  const [query, setQuery] = useState('');
  const headingId = useId();
  const searchId = useId();

  const q = query.trim().toLowerCase();
  const visibleGroups = INTEGRATION_GROUPS.filter((g) => selectedGroup === 'all' || g.id === selectedGroup)
    .map((g) => ({
      ...g,
      items: g.items.filter((name) => !q || name.toLowerCase().includes(q) || g.label.toLowerCase().includes(q)),
    }))
    .filter((g) => g.items.length > 0);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-10">
        <section aria-labelledby={headingId} className="space-y-4 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">INTEGRATIONS · 44 SUPPORTED TARGETS</p>
          <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
            Wherever your agents run, RAW <span className="font-serif-accent">connects</span>.
          </h1>
          <p className="text-base text-white/70">
            Keep your models, frameworks, and tools. RAW sits in the request path and the trace, not in your way.
          </p>
        </section>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-y border-white/15 py-5">
          <div role="group" aria-label="Filter integrations by category" className="flex flex-wrap gap-1.5">
            <button
              type="button"
              aria-pressed={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`rounded-[2px] border px-3.5 py-2 font-mono text-xs whitespace-nowrap ${
                selectedGroup === 'all'
                  ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                  : 'border-white/20 text-white/70 hover:text-[#F7F8F6]'
              }`}
            >
              All (44)
            </button>
            {INTEGRATION_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={selectedGroup === g.id}
                onClick={() => setSelectedGroup(g.id)}
                className={`rounded-[2px] border px-3.5 py-2 font-mono text-xs whitespace-nowrap tabular-nums ${
                  selectedGroup === g.id
                    ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                    : 'border-white/20 text-white/70 hover:text-[#F7F8F6]'
                }`}
              >
                {g.label} ({g.count})
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <label htmlFor={searchId} className="sr-only">
              Filter integrations
            </label>
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter e.g. Bedrock, Temporal, Cursor..."
              className="w-full rounded-[2px] border border-white/20 bg-[#121212] px-3.5 py-2 text-sm text-[#F7F8F6] placeholder:text-white/40"
            />
          </div>
        </div>

        {visibleGroups.length === 0 ? (
          <div className="border border-white/20 bg-[#121212] p-10 text-center space-y-2">
            <p className="text-base font-medium text-[#F7F8F6]">No matching integrations</p>
            <p className="text-sm text-white/65">
              Confirm the integrations and endpoints you need{' '}
              <a href="/demo" onClick={(e) => handleLink(e, '/demo')} className="underline text-[#F7F8F6]">
                with our team
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {visibleGroups.map((group) => (
              <section key={group.id} className="border border-white/15 bg-[#121212] p-7 space-y-5">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-white/15 pb-4">
                  <div>
                    <h2 className="text-xl font-medium text-[#F7F8F6]">{group.label}</h2>
                    <p className="text-sm text-white/65 mt-1">{group.text}</p>
                  </div>
                  <span className="font-mono text-xs text-white/60 tabular-nums">{group.items.length} listed</span>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 text-sm">
                  {group.items.map((name) => (
                    <li key={name} className="border border-white/15 bg-[#070707] px-3.5 py-2.5 font-medium text-[#F7F8F6]">
                      {name}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
