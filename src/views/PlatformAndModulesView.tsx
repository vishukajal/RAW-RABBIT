import {useId, useState} from 'react';
import {ChevronRight} from 'lucide-react';
import {
  ATTRIBUTE_BREAKDOWN,
  BUILD_WORKFLOW_STEPS,
  ENTERPRISE_PILLARS,
  EVAL_COMPARISON,
  HOW_IT_WORKS_STEPS,
  RAW_MODULES,
  RED_TEAM_PROBES,
  REQUEST_LOGS,
  STACK_SURFACES,
  type RoutePath,
} from '../data/rawPlatformData';

interface ViewNavProps {
  onNavigate: (path: RoutePath) => void;
}

export function PlatformView({onNavigate}: ViewNavProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const headingId = useId();
  const topologyId = useId();
  const howId = useId();
  const scaleId = useId();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-20">
        <section aria-labelledby={headingId} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch border-b border-white/15 pb-16">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">ARCHITECTURE / GATEWAY</p>
              <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
                One gateway in front of every model. One trace behind every <span className="font-serif-accent">module</span>.
              </h1>
              <p className="text-base text-white/70 leading-relaxed">
                Apps and agents call one endpoint. RAW chooses the model, applies policy, caches repeated work, and records every span, token, and cost in a single trace per run.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/docs"
                onClick={(e) => handleLink(e, '/docs')}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0]"
              >
                <span>Read 5-min quickstart</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/security"
                onClick={(e) => handleLink(e, '/security')}
                className="inline-flex items-center rounded-[2px] border border-white/25 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#F7F8F6] hover:bg-[#F7F8F6] hover:text-[#070707]"
              >
                Inspect security controls
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden border border-white/15 bg-[#121212]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/platform_split_plane_1797338399773.jpg"
                  alt="Parallel dark graphite modular blades on limestone representing RAW split-plane data and control plane architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col justify-between p-8 bg-[#121212] text-[#F7F8F6]">
                  <span className="font-mono text-xs text-white/55">SPLIT-PLANE ARCHITECTURE</span>
                  <p className="text-lg font-medium">Control Plane (Policy &amp; UI) · Data Plane (Your VPC)</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby={howId} className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">EXECUTION FLOW</p>
            <h2 id={howId} className="text-3xl font-medium tracking-tight text-[#F7F8F6]">
              From first trace to cheaper, more accurate agents
            </h2>
            <p className="text-sm text-white/65">
              Keep your models, frameworks, and tools. RAW sits in the request path and the trace, not in your way.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <article key={item.step} className="border-r border-b border-white/15 bg-[#121212] p-6 space-y-2">
                <p className="font-mono text-xs text-white/50">{item.step} /</p>
                <h3 className="text-lg font-medium text-[#F7F8F6]">{item.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby={topologyId} className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">DATA RESIDENCY</p>
            <h2 id={topologyId} className="text-3xl font-medium tracking-tight text-[#F7F8F6]">
              Split-plane deployment for data sovereignty
            </h2>
            <p className="text-sm text-white/65">
              Keep the data plane in your cloud or on-prem, so prompts and responses stay inside your boundary.
            </p>
          </div>

          <div className="overflow-x-auto border border-white/20 bg-[#121212]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/15 font-mono text-[11px] uppercase tracking-wider text-white/55">
                  <th scope="col" className="px-6 py-4">Plane</th>
                  <th scope="col" className="px-6 py-4">Responsibilities</th>
                  <th scope="col" className="px-6 py-4">Where It Runs</th>
                  <th scope="col" className="px-6 py-4">Content Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="px-6 py-4 font-medium text-[#F7F8F6]">Data Plane (Gateway)</td>
                  <td className="px-6 py-4 text-white/75">
                    Model routing, semantic caching, prompt compression, PII/secret masking, and spend caps.
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-[#F7F8F6]">Your VPC / data centre or Managed Cloud</td>
                  <td className="px-6 py-4 text-[#F7F8F6]">Prompts &amp; responses stay inside your boundary</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium text-[#F7F8F6]">Control Plane</td>
                  <td className="px-6 py-4 text-white/75">
                    Eval gates, routing rules, SSO &amp; roles, FinOps attribution views, and audit reports.
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-[#F7F8F6]">RAW Cloud, hybrid, or on-prem</td>
                  <td className="px-6 py-4 text-[#F7F8F6]">Policy metadata &amp; masked trace telemetry</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby={scaleId} className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 id={scaleId} className="text-3xl font-medium tracking-tight text-[#F7F8F6]">
              Built for enterprise AI at scale · 07 capabilities
            </h2>
            <p className="text-sm text-white/65">
              Across homegrown agents, agentic platforms, business apps, and coding agents.
            </p>
          </div>

          <div className="grid grid-cols-1 border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {ENTERPRISE_PILLARS.map((item) => (
              <article key={item.title} className="border-r border-b border-white/15 bg-[#121212] p-5 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">{item.category}</p>
                <h3 className="text-base font-medium text-[#F7F8F6]">{item.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2">
            {STACK_SURFACES.map((surface) => (
              <div key={surface.title} className="border border-white/15 bg-[#070707] p-5 space-y-1">
                <h3 className="text-sm font-medium text-[#F7F8F6]">{surface.title}</h3>
                <p className="text-xs text-white/60">{surface.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

interface ModulesViewProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
}

export function ModulesView({currentPath, onNavigate}: ModulesViewProps) {
  const [buildStepIdx, setBuildStepIdx] = useState(2);
  const [logIdx, setLogIdx] = useState(0);
  const [attrDim, setAttrDim] = useState<'agent' | 'team' | 'customer'>('agent');

  const headingId = useId();
  const activeMod = RAW_MODULES.find((m) => m.slug === currentPath) ?? RAW_MODULES[0];

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  const activeBuildStep = BUILD_WORKFLOW_STEPS[buildStepIdx];
  const activeLog = REQUEST_LOGS[logIdx];
  const activeAttr = ATTRIBUTE_BREAKDOWN[attrDim];

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-14">
        <section aria-labelledby={headingId} className="space-y-6 border-b border-white/15 pb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">FIVE MODULES · ONE TRACE</p>
            <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
              Adopt one module or run all five around <span className="font-serif-accent">Optimise</span>.
            </h1>
            <p className="text-base text-white/70">
              Most teams start with Observe &amp; Trace or Optimise by pointing model traffic at the RAW gateway, then enable Build &amp; Run, Attribute, and Secure from the same trace.
            </p>
          </div>

          <nav aria-label="Module selector" className="flex flex-wrap gap-2 pt-2">
            {RAW_MODULES.map((mod) => {
              const selected = mod.slug === activeMod.slug;
              return (
                <a
                  key={mod.id}
                  href={mod.slug}
                  onClick={(e) => handleLink(e, mod.slug)}
                  aria-current={selected ? 'page' : undefined}
                  className={`rounded-[2px] border px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap ${
                    selected
                      ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707] font-medium'
                      : 'border-white/20 bg-transparent text-white/75 hover:border-white/45 hover:text-[#F7F8F6]'
                  }`}
                >
                  {mod.index}. {mod.name}
                </a>
              );
            })}
          </nav>
        </section>

        <section aria-label={`${activeMod.name} specification`} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/55">
              <span className="text-[#F7F8F6]">MODULE {activeMod.index}</span>
              <span aria-hidden="true">·</span>
              <span>{activeMod.requestPathStage}</span>
            </div>

            <h2 className="text-3xl font-medium tracking-tight text-[#F7F8F6]">{activeMod.headline}</h2>
            <p className="text-base text-white/75 leading-relaxed">{activeMod.summary}</p>
            <p className="font-mono text-xs text-white/50">{activeMod.replaces}</p>

            <ul className="space-y-3 pt-2 text-sm text-white/90">
              {activeMod.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              {activeMod.guarantees.map((g) => (
                <div key={g.label}>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">{g.label}</p>
                  <p className="mt-1 font-mono text-sm font-medium text-[#F7F8F6] tabular-nums">{g.value}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="/demo"
                onClick={(e) => handleLink(e, '/demo')}
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0]"
              >
                <span>Demo {activeMod.name}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/pricing"
                onClick={(e) => handleLink(e, '/pricing')}
                className="inline-flex items-center rounded-[2px] border border-white/25 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#F7F8F6] hover:bg-[#F7F8F6] hover:text-[#070707]"
              >
                How RAW is priced
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            {activeMod.id === 'build' && (
              <div className="border border-white/20 bg-[#121212] p-6 space-y-5">
                <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
                  <h3 className="text-sm font-medium text-[#F7F8F6]">Support-request triage workflow</h3>
                  <span className="font-mono text-[11px] text-white/50 uppercase">Illustrative</span>
                </div>
                <div role="group" aria-label="Workflow steps" className="flex flex-wrap gap-1.5">
                  {BUILD_WORKFLOW_STEPS.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      aria-pressed={buildStepIdx === idx}
                      onClick={() => setBuildStepIdx(idx)}
                      className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs tabular-nums ${
                        buildStepIdx === idx
                          ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707] font-medium'
                          : 'border-white/20 bg-transparent text-white/65 hover:text-[#F7F8F6]'
                      }`}
                    >
                      {s.step} {s.label}
                    </button>
                  ))}
                </div>
                <div aria-live="polite" className="border border-white/15 bg-[#070707] p-5 space-y-2">
                  <p className="font-mono text-xs text-white/55">{activeBuildStep.meta}</p>
                  <h4 className="text-base font-medium text-[#F7F8F6]">{activeBuildStep.title}</h4>
                  <p className="text-sm text-white/75">{activeBuildStep.detail}</p>
                  <p className="font-mono text-xs text-white/50 pt-1">Source: {activeBuildStep.source}</p>
                </div>
              </div>
            )}

            {activeMod.id === 'observe' && (
              <div className="border border-white/20 bg-[#121212] p-6 space-y-5">
                <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
                  <h3 className="text-sm font-medium text-[#F7F8F6]">AI request logs</h3>
                  <span className="font-mono text-[11px] text-white/50 uppercase">Sample data</span>
                </div>
                <div role="group" aria-label="Sample AI requests" className="space-y-2">
                  {REQUEST_LOGS.map((log, idx) => (
                    <button
                      key={log.id}
                      type="button"
                      aria-pressed={logIdx === idx}
                      onClick={() => setLogIdx(idx)}
                      className={`w-full flex items-center justify-between border px-4 py-3 text-left text-sm ${
                        logIdx === idx
                          ? 'border-[#F7F8F6] bg-white/[0.08]'
                          : 'border-white/15 bg-[#070707] hover:border-white/35'
                      }`}
                    >
                      <div>
                        <p className="font-medium text-[#F7F8F6]">{log.agent}</p>
                        <p className="font-mono text-xs text-white/55">{log.model} · {log.id}</p>
                      </div>
                      <span className="font-mono text-xs font-medium text-[#F7F8F6] tabular-nums">{log.latency}</span>
                    </button>
                  ))}
                </div>
                <div aria-live="polite" className="border border-white/15 bg-[#070707] p-5 space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-[#F7F8F6]">{activeLog.id}</span>
                    <span className="text-white/60 uppercase">{activeLog.status}</span>
                  </div>
                  <dl className="grid grid-cols-3 gap-4 text-xs">
                    <div>
                      <dt className="text-white/50 font-mono">Latency</dt>
                      <dd className="font-mono text-sm text-[#F7F8F6] tabular-nums mt-0.5">{activeLog.latency}</dd>
                    </div>
                    <div>
                      <dt className="text-white/50 font-mono">Tokens</dt>
                      <dd className="font-mono text-sm text-[#F7F8F6] tabular-nums mt-0.5">{activeLog.tokens}</dd>
                    </div>
                    <div>
                      <dt className="text-white/50 font-mono">Request cost</dt>
                      <dd className="font-mono text-sm text-[#F7F8F6] tabular-nums mt-0.5">{activeLog.cost}</dd>
                    </div>
                  </dl>
                  <p className="font-mono text-[11px] text-white/50 border-t border-white/10 pt-2">
                    Message content masked · Content access and retention follow your company requirements.
                  </p>
                </div>
              </div>
            )}

            {activeMod.id === 'optimise' && (
              <div className="border border-white/20 bg-[#121212] p-6 space-y-5">
                <div className="flex items-baseline justify-between border-b border-white/15 pb-3">
                  <h3 className="text-sm font-medium text-[#F7F8F6]">Eval comparison · Compare two approaches</h3>
                  <span className="font-mono text-[11px] text-white/50 uppercase">Illustrative</span>
                </div>
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-white/15 font-mono text-xs text-white/55">
                      <th scope="col" className="py-2.5">Sample metric</th>
                      <th scope="col" className="py-2.5 text-right">Run A</th>
                      <th scope="col" className="py-2.5 text-right">Run B (Optimised)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 tabular-nums">
                    {EVAL_COMPARISON.map((row) => (
                      <tr key={row.metric}>
                        <td className="py-3 text-white/75">{row.metric}</td>
                        <td className="py-3 text-right font-mono text-white/55">{row.runA}</td>
                        <td className="py-3 text-right font-mono font-medium text-[#F7F8F6]">{row.runB}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="font-mono text-xs text-white/50">Compare -&gt; review -&gt; adjust -&gt; evaluate again.</p>
              </div>
            )}

            {activeMod.id === 'attribute' && (
              <div className="border border-white/20 bg-[#121212] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase text-white/55">Spend · Last 7 days</p>
                    <p className="font-mono text-2xl font-medium text-[#F7F8F6] tabular-nums">
                      $2,184 <span className="text-xs text-white/60">−24% vs last week</span>
                    </p>
                  </div>
                  <div role="group" aria-label="Group spend by" className="flex gap-1">
                    {(['agent', 'team', 'customer'] as const).map((dim) => (
                      <button
                        key={dim}
                        type="button"
                        aria-pressed={attrDim === dim}
                        onClick={() => setAttrDim(dim)}
                        className={`rounded-[2px] border px-3 py-1 font-mono text-xs capitalize ${
                          attrDim === dim
                            ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                            : 'border-white/20 text-white/65 hover:text-[#F7F8F6]'
                        }`}
                      >
                        {dim}
                      </button>
                    ))}
                  </div>
                </div>
                <table className="w-full text-left border-collapse text-sm tabular-nums">
                  <thead>
                    <tr className="border-b border-white/15 font-mono text-xs text-white/55">
                      <th scope="col" className="py-2">{activeAttr.label}</th>
                      <th scope="col" className="py-2 text-right">Runs</th>
                      <th scope="col" className="py-2 text-right">Cost</th>
                      <th scope="col" className="py-2 text-right">Share</th>
                      <th scope="col" className="py-2 text-right">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {activeAttr.rows.map((r) => (
                      <tr key={r.name}>
                        <td className="py-2.5 font-medium text-[#F7F8F6]">{r.name}</td>
                        <td className="py-2.5 text-right font-mono text-xs text-white/65">{r.runs}</td>
                        <td className="py-2.5 text-right font-mono text-xs text-[#F7F8F6]">{r.cost}</td>
                        <td className="py-2.5 text-right font-mono text-xs text-white/65">{r.share}</td>
                        <td className="py-2.5 text-right font-mono text-xs text-[#F7F8F6]">{r.trend}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="font-mono text-xs text-white/50">Export to CloudZero · Snowflake · BigQuery</p>
              </div>
            )}

            {activeMod.id === 'secure' && (
              <div className="border border-white/20 bg-[#121212] p-6 space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/15 pb-3">
                  <h3 className="text-sm font-medium text-[#F7F8F6]">Red-team run · Support triage</h3>
                  <span className="font-mono text-xs text-white/75 tabular-nums">
                    148 probes run · 139 blocked · 9 to review
                  </span>
                </div>
                <div className="divide-y divide-white/10 text-sm">
                  {RED_TEAM_PROBES.map((probe) => (
                    <div key={probe.name} className="flex items-start justify-between gap-4 py-3">
                      <div className="space-y-0.5">
                        <p className="font-medium text-[#F7F8F6]">{probe.name}</p>
                        <p className="font-mono text-xs text-white/55">
                          Risk score <span className="tabular-nums">{probe.score}</span> · {probe.category}
                        </p>
                      </div>
                      <span className="font-mono text-xs uppercase text-[#F7F8F6] whitespace-nowrap">
                        {probe.result}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border border-white/20 bg-[#121212] p-6 text-[#F7F8F6]">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4 font-mono text-xs text-white/55">
                <span>Configuration &amp; SDK surface</span>
                <span className="text-[#F7F8F6]">{activeMod.requestPathStage}</span>
              </div>
              <pre className="overflow-x-auto text-xs leading-relaxed text-white/85">
                <code>{activeMod.codeSnippet}</code>
              </pre>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
