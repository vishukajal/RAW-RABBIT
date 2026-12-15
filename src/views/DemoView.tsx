import {useEffect, useId, useState} from 'react';
import {Check, ChevronRight} from 'lucide-react';
import {RAW_MODULES, type RoutePath} from '../data/rawPlatformData';

interface DemoViewProps {
  onNavigate: (path: RoutePath) => void;
}

const COMPANY_SIZES = ['1–49', '50–250', '250–1,000', '1,000+'];
const MONTHLY_SPENDS = ['< $5k', '$5k–$10k', '$10k–$50k', '$50k+'];
const WALKTHROUGH_SLOTS = [
  'Tomorrow · 10:00 AM PT',
  'Tomorrow · 2:00 PM PT',
  'Thursday · 11:00 AM ET',
  'Next available engineering slot',
];

export function DemoView({onNavigate}: DemoViewProps) {
  const headingId = useId();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [monthlyAiSpend, setMonthlyAiSpend] = useState('');
  const [interests, setInterests] = useState<string[]>(['optimise']);
  const [preferredSlot, setPreferredSlot] = useState(WALKTHROUGH_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [bookingResult, setBookingResult] = useState<{
    bookingId: string;
    preferredSlot: string;
    qualified: boolean;
  } | null>(null);

  const [attribution, setAttribution] = useState({
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    referrer: '',
    pagePath: '/demo',
    sourceCta: 'demo_page',
  });

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      setAttribution({
        utmSource: params.get('utm_source') || '',
        utmMedium: params.get('utm_medium') || '',
        utmCampaign: params.get('utm_campaign') || '',
        referrer: document.referrer || '',
        pagePath: window.location.pathname,
        sourceCta: params.get('src') || 'demo_page',
      });
    } catch {
      // ignore URL parsing errors
    }
  }, []);

  const toggleInterest = (id: string) => {
    setInterests((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const validateStepOne = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid work email address.';
    }
    if (!company.trim()) next.company = 'Enter your company or organization.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStepOne()) {
      setStep(2);
    }
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStepOne()) {
      setStep(1);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          email,
          company,
          role,
          companySize,
          monthlyAiSpend,
          interests,
          preferredSlot,
          notes,
          website,
          ...attribution,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
          setStep(1);
        }
        setSubmitError('Please review the highlighted fields and try again.');
        return;
      }
      setBookingResult({
        bookingId: data.bookingId,
        preferredSlot: data.preferredSlot,
        qualified: Boolean(data.qualified),
      });
    } catch {
      setSubmitError('Network error while booking. Please retry in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-[#070707] text-[#F7F8F6]">
      <div className="mx-auto max-w-[1360px] px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">ESTABLISH CONTACT · 30 MIN</p>
            <h1 id={headingId} className="text-4xl font-medium tracking-tight text-[#F7F8F6]">
              See your agent cost and quality trace <span className="font-serif-accent">live</span>.
            </h1>
            <p className="text-base text-white/70 leading-relaxed">
              Bring one production workflow. We route sample traffic through the RAW gateway and compare latency, caching, redaction, and per-run cost side-by-side.
            </p>

            <div className="border border-white/15 bg-[#121212] p-6 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-white/60">What we cover in 30 minutes</h2>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                  <span>Full OpenTelemetry trace of one of your agent runs</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                  <span>Eval-gated model routing, caching, and prompt compression deltas</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-[#F7F8F6]" />
                  <span>Split-plane VPC deployment and PII masking rules for Security</span>
                </li>
              </ul>
            </div>

            <p className="font-mono text-xs text-white/50">
              Protected under our{' '}
              <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')} className="underline hover:text-[#F7F8F6]">
                Privacy Policy
              </a>
              . UTM and referrer context is preserved strictly for scheduling attribution.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/20 bg-[#121212] p-7 sm:p-10">
              {bookingResult ? (
                <div role="status" className="space-y-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#F7F8F6] text-[#070707]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-white/60">Walkthrough confirmed</p>
                    <h2 className="text-2xl font-medium text-[#F7F8F6]">
                      Thanks, {name.split(' ')[0]}. Your request is scheduled.
                    </h2>
                    <p className="text-sm text-white/75">
                      Calendar invitation for <strong className="font-medium text-[#F7F8F6]">{bookingResult.preferredSlot}</strong> will arrive at{' '}
                      <span className="font-mono text-[#F7F8F6]">{email}</span>.
                    </p>
                  </div>
                  <dl className="grid grid-cols-1 gap-3 border-y border-white/15 py-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-white/50">Booking reference</dt>
                      <dd className="font-mono font-medium text-[#F7F8F6] mt-0.5">{bookingResult.bookingId}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-white/50">Organization</dt>
                      <dd className="font-medium text-[#F7F8F6] mt-0.5">{company}</dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/docs"
                      onClick={(e) => handleLink(e, '/docs')}
                      className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-5 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0]"
                    >
                      <span>Preview 5-min quickstart</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setBookingResult(null);
                        setStep(1);
                      }}
                      className="rounded-[2px] border border-white/25 bg-transparent px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#F7F8F6] hover:bg-white/10"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <p className="text-sm font-medium text-[#F7F8F6]">
                      Step {step} of 2 · {step === 1 ? 'Your contact details' : 'Stack & walkthrough slot'}
                    </p>
                    <span className="font-mono text-xs text-white/55 tabular-nums">{step}/2</span>
                  </div>

                  {step === 1 ? (
                    <form onSubmit={handleNextStep} noValidate className="space-y-5">
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="demo-website">Website</label>
                        <input
                          id="demo-website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="demo-name" className="block font-mono text-xs uppercase text-white/75 mb-1.5">
                            Full name *
                          </label>
                          <input
                            id="demo-name"
                            type="text"
                            autoComplete="name"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            aria-invalid={Boolean(errors.name)}
                            className="w-full rounded-[2px] border border-white/20 bg-[#070707] px-3.5 py-2.5 text-sm text-[#F7F8F6]"
                          />
                          {errors.name && <p className="mt-1 font-mono text-xs text-[#F7F8F6]" role="alert">{errors.name}</p>}
                        </div>

                        <div>
                          <label htmlFor="demo-email" className="block font-mono text-xs uppercase text-white/75 mb-1.5">
                            Work email *
                          </label>
                          <input
                            id="demo-email"
                            type="email"
                            autoComplete="email"
                            placeholder="you@company.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                            className="w-full rounded-[2px] border border-white/20 bg-[#070707] px-3.5 py-2.5 text-sm text-[#F7F8F6]"
                          />
                          {errors.email && <p className="mt-1 font-mono text-xs text-[#F7F8F6]" role="alert">{errors.email}</p>}
                        </div>

                        <div>
                          <label htmlFor="demo-company" className="block font-mono text-xs uppercase text-white/75 mb-1.5">
                            Company *
                          </label>
                          <input
                            id="demo-company"
                            type="text"
                            autoComplete="organization"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            aria-invalid={Boolean(errors.company)}
                            className="w-full rounded-[2px] border border-white/20 bg-[#070707] px-3.5 py-2.5 text-sm text-[#F7F8F6]"
                          />
                          {errors.company && <p className="mt-1 font-mono text-xs text-[#F7F8F6]" role="alert">{errors.company}</p>}
                        </div>

                        <div>
                          <label htmlFor="demo-role" className="block font-mono text-xs uppercase text-white/75 mb-1.5">
                            Role <span className="text-white/45 font-normal">Optional</span>
                          </label>
                          <input
                            id="demo-role"
                            type="text"
                            autoComplete="organization-title"
                            placeholder="e.g. Head of Platform"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="w-full rounded-[2px] border border-white/20 bg-[#070707] px-3.5 py-2.5 text-sm text-[#F7F8F6]"
                          />
                        </div>
                      </div>

                      <div className="pt-2 flex items-center justify-between gap-4">
                        <p className="font-mono text-xs text-white/50">Next: choose your walkthrough time</p>
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0] whitespace-nowrap"
                        >
                          <span>Continue</span>
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <form onSubmit={handleFinalSubmit} noValidate className="space-y-6">
                      <fieldset className="space-y-2">
                        <legend className="font-mono text-xs uppercase text-white/75">Preferred 30-min slot</legend>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {WALKTHROUGH_SLOTS.map((slot) => {
                            const selected = preferredSlot === slot;
                            return (
                              <label
                                key={slot}
                                className={`flex cursor-pointer items-center gap-2.5 rounded-[2px] border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                                  selected
                                    ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                                    : 'border-white/20 bg-[#070707] text-white/75 hover:text-[#F7F8F6]'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="preferredSlot"
                                  value={slot}
                                  checked={selected}
                                  onChange={() => setPreferredSlot(slot)}
                                  className="accent-[#070707]"
                                />
                                <span>{slot}</span>
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <fieldset className="space-y-2">
                          <legend className="font-mono text-xs uppercase text-white/75">Company size</legend>
                          <div className="flex flex-wrap gap-2">
                            {COMPANY_SIZES.map((size) => (
                              <button
                                key={size}
                                type="button"
                                aria-pressed={companySize === size}
                                onClick={() => setCompanySize(size)}
                                className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs tabular-nums ${
                                  companySize === size
                                    ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                                    : 'border-white/20 bg-[#070707] text-white/70'
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </fieldset>

                        <fieldset className="space-y-2">
                          <legend className="font-mono text-xs uppercase text-white/75">Monthly LLM spend</legend>
                          <div className="flex flex-wrap gap-2">
                            {MONTHLY_SPENDS.map((spend) => (
                              <button
                                key={spend}
                                type="button"
                                aria-pressed={monthlyAiSpend === spend}
                                onClick={() => setMonthlyAiSpend(spend)}
                                className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs tabular-nums ${
                                  monthlyAiSpend === spend
                                    ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                                    : 'border-white/20 bg-[#070707] text-white/70'
                                }`}
                              >
                                {spend}
                              </button>
                            ))}
                          </div>
                        </fieldset>
                      </div>

                      <fieldset className="space-y-2">
                        <legend className="font-mono text-xs uppercase text-white/75">Modules to focus on</legend>
                        <div className="flex flex-wrap gap-2">
                          {RAW_MODULES.map((mod) => {
                            const checked = interests.includes(mod.id);
                            return (
                              <button
                                key={mod.id}
                                type="button"
                                aria-pressed={checked}
                                onClick={() => toggleInterest(mod.id)}
                                className={`rounded-[2px] border px-3 py-1.5 font-mono text-xs ${
                                  checked
                                    ? 'border-[#F7F8F6] bg-[#F7F8F6] text-[#070707]'
                                    : 'border-white/20 bg-[#070707] text-white/70'
                                }`}
                              >
                                {mod.name}
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="demo-notes" className="block font-mono text-xs uppercase text-white/75 mb-1.5">
                          Agent stack or goals <span className="text-white/45 font-normal">Optional</span>
                        </label>
                        <textarea
                          id="demo-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Models, frameworks, VPC requirements, or cost target..."
                          className="w-full rounded-[2px] border border-white/20 bg-[#070707] px-3.5 py-2.5 text-sm text-[#F7F8F6]"
                        />
                      </div>

                      {submitError && (
                        <p role="alert" className="font-mono text-xs text-[#F7F8F6] border border-white/40 p-2.5">
                          {submitError}
                        </p>
                      )}

                      <div className="flex items-center justify-between gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="rounded-[2px] border border-white/25 bg-transparent px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#F7F8F6] hover:bg-white/10"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-6 py-3 text-xs font-medium uppercase tracking-wider text-[#070707] hover:bg-[#C1C2C0] disabled:opacity-60"
                        >
                          {submitting ? 'Scheduling...' : 'Confirm walkthrough'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
