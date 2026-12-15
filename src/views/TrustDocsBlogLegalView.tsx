import {useId, useState} from 'react';
import {Check, ChevronRight} from 'lucide-react';
import {BLOG_ARTICLES, RAW_FAQS, type RoutePath} from '../data/rawPlatformData';

interface NavProps {
  onNavigate: (path: RoutePath) => void;
}

export function SecurityView({onNavigate}: NavProps) {
  const headingId = useId();
  const headersId = useId();
  const securityFaqs = RAW_FAQS.filter((f) => f.category === 'security');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-16">
        <section aria-labelledby={headingId} className="space-y-4 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">SECURITY &amp; GOVERNANCE</p>
          <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
            Controls your CISO can <span className="font-serif-accent">sign off</span> before production launch.
          </h1>
          <p className="text-base text-white/70">
            Automated red teaming against your agents, runtime guardrails for PII, secrets, and prompt injection, split-plane VPC residency, and immutable audit logs tied to every run.
          </p>
        </section>

        <section aria-label="Security pillars" className="grid grid-cols-1 border-l border-t border-white/15 md:grid-cols-3">
          {[
            {
              title: 'Split-plane data sovereignty',
              body: 'The data plane handling prompts and responses can run inside your VPC or data centre, so content stays inside your boundary.',
            },
            {
              title: 'Gateway-level guardrails',
              body: 'Unlike per-workload in-app checks, a gateway enforces one policy across every app, agent, and model with one trace and audit trail.',
            },
            {
              title: 'Automated red teaming',
              body: 'Probe every agent with indirect injection, jailbreak, data leak, and tool-misuse attacks—and convert findings directly into Optimise policies.',
            },
          ].map((card) => (
            <article key={card.title} className="border-r border-b border-white/15 bg-[#121212] p-7 space-y-2">
              <h2 className="text-lg font-medium text-[#F7F8F6]">{card.title}</h2>
              <p className="text-sm text-white/70 leading-relaxed">{card.body}</p>
            </article>
          ))}
        </section>

        <section aria-label="Security FAQs" className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {securityFaqs.map((faq) => (
            <div key={faq.question} className="border border-white/15 bg-[#121212] p-6 space-y-2">
              <h2 className="text-base font-medium text-[#F7F8F6]">{faq.question}</h2>
              <p className="text-sm text-white/70 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </section>

        <section aria-labelledby={headersId} className="space-y-6">
          <div className="space-y-2">
            <h2 id={headersId} className="text-2xl font-medium text-[#F7F8F6]">
              Hardened web HTTP security header posture
            </h2>
            <p className="text-sm text-white/65">
              Enforced directly in server middleware (resolving the missing-header findings from the raw.rabbitt.ai audit).
            </p>
          </div>

          <div className="overflow-x-auto border border-white/20 bg-[#121212]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-white/15 font-mono text-[11px] uppercase tracking-wider text-white/55">
                  <th scope="col" className="px-6 py-3.5">Header</th>
                  <th scope="col" className="px-6 py-3.5">Policy Value</th>
                  <th scope="col" className="px-6 py-3.5">Protection</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="px-6 py-3.5 font-mono text-xs text-[#F7F8F6]">Strict-Transport-Security</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-white/75">max-age=63072000; includeSubDomains; preload</td>
                  <td className="px-6 py-3.5 text-white/70">Enforces HTTPS transport</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-mono text-xs text-[#F7F8F6]">Content-Security-Policy</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-white/75">default-src 'self'; font-src fonts.gstatic.com</td>
                  <td className="px-6 py-3.5 text-white/70">Restricts script &amp; resource origins</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-mono text-xs text-[#F7F8F6]">X-Content-Type-Options</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-white/75">nosniff</td>
                  <td className="px-6 py-3.5 text-white/70">Prevents MIME-type sniffing</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-mono text-xs text-[#F7F8F6]">Referrer-Policy</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-white/75">strict-origin-when-cross-origin</td>
                  <td className="px-6 py-3.5 text-white/70">Prevents query/path leakage across origins</td>
                </tr>
                <tr>
                  <td className="px-6 py-3.5 font-mono text-xs text-[#F7F8F6]">x-powered-by</td>
                  <td className="px-6 py-3.5 font-mono text-xs text-white/75">Disabled / Stripped</td>
                  <td className="px-6 py-3.5 text-white/70">Eliminates framework fingerprinting</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div>
            <a
              href="/demo"
              onClick={(e) => handleLink(e, '/demo')}
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0]"
            >
              <span>Review exact controls with our team</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

const SDK_SNIPPET = `from openai import OpenAI

# One line in your agent — framework unchanged
client = OpenAI(
    base_url="https://gateway.raw.rabbitt.ai/v1",
    default_headers={
        "x-raw-key": "raw_vk_live_...",
        "x-raw-agent": "support-triage",
        "x-raw-customer": "acme-corp",
    },
)`;

export function DocsView({onNavigate}: NavProps) {
  const [copied, setCopied] = useState(false);
  const headingId = useId();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SDK_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-12">
        <section aria-labelledby={headingId} className="space-y-4 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">QUICKSTART DOCUMENTATION</p>
          <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
            Connect to the RAW gateway <span className="font-serif-accent">without</span> a rewrite.
          </h1>
          <p className="text-base text-white/70">
            Point model traffic at the RAW gateway or add the SDK. Every request, span, token, and cost lands in one trace per run.
          </p>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/15 bg-[#121212] p-6 space-y-3">
              <p className="font-mono text-xs text-white/55">01. CONNECT</p>
              <h2 className="text-lg font-medium text-[#F7F8F6]">Keep your framework unchanged</h2>
              <p className="text-sm text-white/70">
                Works underneath LangChain, LangGraph, Vercel AI SDK, OpenAI Agents SDK, Claude Agent SDK, Google ADK, Mastra, Pydantic AI, CrewAI, and Temporal.
              </p>
            </div>
            <div className="border border-white/15 bg-[#121212] p-6 space-y-3">
              <p className="font-mono text-xs text-white/55">02. TAG &amp; VERIFY</p>
              <h2 className="text-lg font-medium text-[#F7F8F6]">Attribute spend from the first run</h2>
              <p className="text-sm text-white/70">
                Pass <code className="text-xs bg-white/10 px-1.5 py-0.5">x-raw-agent</code> and{' '}
                <code className="text-xs bg-white/10 px-1.5 py-0.5">x-raw-customer</code> so Attribute reconciles spend minutes after the run instead of days after the invoice.
              </p>
            </div>
            <a
              href="/demo"
              onClick={(e) => handleLink(e, '/demo')}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F7F8F6] underline underline-offset-4 hover:text-[#C1C2C0]"
            >
              Confirm your providers and VPC deployment with our team
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/20 bg-[#121212] p-6 text-[#F7F8F6]">
              <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-4">
                <span className="font-mono text-xs text-white/55">python · gateway_quickstart.py</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-white/25 bg-[#070707] px-3 py-1 font-mono text-xs text-[#F7F8F6] hover:bg-[#F7F8F6] hover:text-[#070707]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    'Copy snippet'
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto text-xs leading-relaxed text-white/90">
                <code>{SDK_SNIPPET}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogView({currentPath, onNavigate}: NavProps & {currentPath: RoutePath}) {
  const headingId = useId();
  const activeArticle = BLOG_ARTICLES.find((a) => a.slug === currentPath);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  if (activeArticle) {
    return (
      <div className="bg-[#070707] text-[#F7F8F6]">
        <article className="mx-auto max-w-[820px] px-6 py-16 space-y-8">
          <a
            href="/blog"
            onClick={(e) => handleLink(e, '/blog')}
            className="font-mono text-xs uppercase tracking-wider text-white/60 hover:text-[#F7F8F6] underline underline-offset-4"
          >
            All articles
          </a>

          <header className="space-y-4 border-b border-white/15 pb-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/55">
              <span className="text-[#F7F8F6]">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.author}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#F7F8F6]">{activeArticle.title}</h1>
            <p className="text-lg text-white/75 leading-relaxed">{activeArticle.excerpt}</p>
          </header>

          <div className="space-y-8">
            {activeArticle.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3 border-b border-white/10 pb-6">
                <h2 className="text-2xl font-medium text-[#F7F8F6]">{sec.heading}</h2>
                <p className="text-base text-white/75 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 space-y-12">
        <section aria-labelledby={headingId} className="space-y-3 max-w-2xl border-b border-white/15 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">THE BLOG · RESEARCH NOTES</p>
          <h1 id={headingId} className="text-4xl sm:text-5xl font-medium tracking-tight text-[#F7F8F6]">
            Guides for running agents in <span className="font-serif-accent">production</span>.
          </h1>
        </section>

        <div className="divide-y divide-white/15">
          {BLOG_ARTICLES.map((post) => (
            <article key={post.slug} className="py-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-baseline">
              <div className="lg:col-span-3 flex flex-wrap items-center gap-2 font-mono text-xs text-white/55">
                <span className="text-[#F7F8F6]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <div className="lg:col-span-7 space-y-2">
                <h2 className="text-xl font-medium text-[#F7F8F6]">
                  <a href={post.slug} onClick={(e) => handleLink(e, post.slug)} className="hover:text-[#C1C2C0]">
                    {post.title}
                  </a>
                </h2>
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
    </div>
  );
}

export function LegalView({type}: {type: 'privacy' | 'terms'}) {
  const headingId = useId();
  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <article className="mx-auto max-w-[820px] px-6 py-16 space-y-6">
        <p className="font-mono text-xs text-white/55 uppercase">Effective December 15, 2026</p>
        <h1 id={headingId} className="text-4xl font-medium tracking-tight text-[#F7F8F6]">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        {type === 'privacy' ? (
          <div className="space-y-4 text-sm text-white/75 leading-relaxed border-t border-white/15 pt-6">
            <p>
              Rabbitt AI collects contact and campaign attribution details submitted voluntarily through our demo scheduling workflow strictly to arrange your 30-minute walkthrough.
            </p>
            <p>
              First-party analytics run only in accordance with your selected Cookie Preferences. In regions requiring explicit opt-in, only essential functional storage is active until consent is granted.
            </p>
            <p>
              For production RAW Gateway deployments, RAW separates the control plane from the data plane so prompts and responses can stay inside your VPC or data centre boundary.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-white/75 leading-relaxed border-t border-white/15 pt-6">
            <p>
              Use of the RAW by Rabbitt platform, gateway endpoints, and documentation is governed by your organization&apos;s Master Services Agreement or evaluation terms.
            </p>
            <p>
              Customers retain full ownership of all prompts, evaluation sets, telemetry traces, and cost attribution records processed through the gateway.
            </p>
          </div>
        )}
      </article>
    </div>
  );
}
