import {useId, useState} from 'react';
import {HERO_TRACE_RUN, OPTIMISE_LEVERS, type OptimiseLever} from '../data/rawPlatformData';

export function InteractiveTraceExplorer() {
  const [activeLeverId, setActiveLeverId] = useState<OptimiseLever['id']>('routing');
  const headingId = useId();
  const activeLever = OPTIMISE_LEVERS.find((l) => l.id === activeLeverId) ?? OPTIMISE_LEVERS[0];

  return (
    <section
      aria-labelledby={headingId}
      className="bg-[#070707] text-[#F7F8F6] py-20 border-y border-white/15"
    >
      <div className="mx-auto max-w-[1360px] px-6 space-y-14">
        {/* Part 1: Exact Run #a91f 6-span single trace */}
        <div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-8 border-b border-white/15">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">
                TRACE RECORD / {HERO_TRACE_RUN.agentName}
              </p>
              <h2 id={headingId} className="text-3xl sm:text-4xl font-medium tracking-tight text-[#F7F8F6]">
                {HERO_TRACE_RUN.runId} — {HERO_TRACE_RUN.summaryMeta}
              </h2>
              <p className="text-sm text-white/65">
                Illustrative run showing how Build &amp; Run, Observe &amp; Trace, Optimise, Attribute, and Secure operate on the same request trace.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 rounded-[2px] border border-white/20 bg-[#121212] px-5 py-3.5 shrink-0">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">Cost / run</p>
                <p className="font-mono text-base font-medium text-[#F7F8F6] tabular-nums">
                  {HERO_TRACE_RUN.costAfter}{' '}
                  <span className="text-xs text-white/65">{HERO_TRACE_RUN.costDelta}</span>
                </p>
                <p className="font-mono text-[10px] text-white/45 tabular-nums">Before {HERO_TRACE_RUN.costBefore}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">Eval score</p>
                <p className="font-mono text-base font-medium text-[#F7F8F6] tabular-nums">
                  {HERO_TRACE_RUN.evalScore}{' '}
                  <span className="text-xs text-white/65">{HERO_TRACE_RUN.evalDelta}</span>
                </p>
                <p className="font-mono text-[10px] text-white/45">Eval-gated</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">Latency</p>
                <p className="font-mono text-base font-medium text-[#F7F8F6] tabular-nums">
                  {HERO_TRACE_RUN.latency}{' '}
                  <span className="text-xs text-white/65">{HERO_TRACE_RUN.latencyDelta}</span>
                </p>
                <p className="font-mono text-[10px] text-white/45">6 correlated spans</p>
              </div>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto rounded-[2px] border border-white/20 bg-[#121212]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/15 font-mono text-[11px] uppercase tracking-wider text-white/55">
                  <th scope="col" className="px-5 py-3.5">Trace Span</th>
                  <th scope="col" className="px-5 py-3.5">Execution Detail</th>
                  <th scope="col" className="px-5 py-3.5">Gateway Action</th>
                  <th scope="col" className="px-5 py-3.5 text-right">Step Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {HERO_TRACE_RUN.spans.map((span) => (
                  <tr key={span.step} className="hover:bg-white/[0.04] transition-colors">
                    <td className="px-5 py-3.5 font-medium text-[#F7F8F6] whitespace-nowrap">{span.step}</td>
                    <td className="px-5 py-3.5 text-white/75">{span.detail}</td>
                    <td className="px-5 py-3.5 font-mono text-xs uppercase tracking-wide text-[#F7F8F6] whitespace-nowrap">
                      {span.action}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono text-sm text-[#F7F8F6] tabular-nums whitespace-nowrap">
                      {span.cost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-white/60">
            <span className="text-[#F7F8F6] uppercase tracking-wider">Applied Optimise levers:</span>
            {HERO_TRACE_RUN.appliedLevers.map((lever) => (
              <span key={lever.name} className="tabular-nums">
                {lever.name} ({lever.effect})
              </span>
            ))}
          </div>
        </div>

        {/* Part 2: Exact 6 Optimise Levers Interactive Switcher */}
        <div className="pt-10 border-t border-white/15 space-y-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-1.5 max-w-xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">
                OPTIMISE / REQUEST PATH
              </p>
              <h3 className="text-2xl font-medium tracking-tight text-[#F7F8F6]">
                Six levers inside the request path
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Optimise levers"
              className="flex flex-wrap gap-1.5"
            >
              {OPTIMISE_LEVERS.map((lever) => {
                const selected = lever.id === activeLever.id;
                return (
                  <button
                    key={lever.id}
                    type="button"
                    role="tab"
                    id={`lever-tab-${lever.id}`}
                    aria-selected={selected}
                    aria-controls={`lever-panel-${lever.id}`}
                    onClick={() => setActiveLeverId(lever.id)}
                    className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap ${
                      selected
                        ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707] font-medium'
                        : 'border-white/20 bg-transparent text-white/70 hover:text-[#F7F8F6] hover:border-white/40'
                    }`}
                  >
                    {lever.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`lever-panel-${activeLever.id}`}
            aria-labelledby={`lever-tab-${activeLever.id}`}
            className="grid grid-cols-1 gap-8 rounded-[2px] border border-white/20 bg-[#121212] p-7 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-xl font-medium text-[#F7F8F6]">{activeLever.title}</h4>
              <p className="text-sm text-white/70 leading-relaxed">{activeLever.text}</p>

              <dl className="grid grid-cols-1 gap-2 pt-3 border-t border-white/15 text-xs">
                {activeLever.rows.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-1">
                    <dt className="text-white/55">{k}</dt>
                    <dd className="font-mono text-[#F7F8F6]">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center gap-6 border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 border-white/15">
              <div className="space-y-2">
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-white/60">{activeLever.before.label}</span>
                  <span className="text-white/80 tabular-nums">{activeLever.before.value}</span>
                </div>
                <div className="h-2.5 w-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-white/40"
                    style={{width: `${activeLever.before.width}%`}}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline justify-between font-mono text-xs">
                  <span className="text-[#F7F8F6] font-medium">{activeLever.after.label}</span>
                  <span className="text-[#F7F8F6] font-semibold tabular-nums">{activeLever.after.value}</span>
                </div>
                <div className="h-2.5 w-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#F7F8F6]"
                    style={{width: `${activeLever.after.width}%`}}
                  />
                </div>
              </div>
              <p className="font-mono text-[11px] text-white/45 uppercase tracking-wide">
                Illustrative values · gated by your evaluation set
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
