import {useEffect, useId, useState, type ReactNode} from 'react';
import {ChevronRight, Menu, X} from 'lucide-react';
import type {RoutePath} from '../data/rawPlatformData';

interface LayoutProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  children: ReactNode;
}

const PRIMARY_NAV: {label: string; path: RoutePath; matchPrefixes?: string[]}[] = [
  {label: 'Platform', path: '/platform'},
  {label: 'Modules', path: '/modules', matchPrefixes: ['/modules']},
  {label: 'Solutions', path: '/solutions', matchPrefixes: ['/solutions']},
  {label: 'Pricing', path: '/pricing'},
  {label: 'Fix Register', path: '/audit'},
];

const CONSENT_STORAGE_KEY = 'raw_consent_pref_v1';

export function Layout({currentPath, onNavigate, children}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [consentState, setConsentState] = useState<'unset' | 'essential' | 'all'>('all');
  const [consentOpen, setConsentOpen] = useState(false);
  const mobileDrawerId = useId();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'essential' || saved === 'all') {
        setConsentState(saved);
        setConsentOpen(false);
      } else {
        setConsentState('unset');
        setConsentOpen(true);
      }
    } catch {
      setConsentOpen(false);
    }
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onNavigate(path);
  };

  const saveConsent = (choice: 'essential' | 'all') => {
    setConsentState(choice);
    setConsentOpen(false);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // ignore storage errors
    }
  };

  const isNavActive = (item: (typeof PRIMARY_NAV)[number]) => {
    if (currentPath === item.path) return true;
    return item.matchPrefixes?.some((prefix) => currentPath.startsWith(prefix)) ?? false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#070707] text-[#F7F8F6]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Minimalist Architectural Top Bar (inspired by arcfront.ai) */}
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#070707]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="text-base font-semibold tracking-tight text-[#F7F8F6] whitespace-nowrap shrink-0"
          >
            RAW by Rabbitt
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {PRIMARY_NAV.map((item) => {
              const active = isNavActive(item);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b ${
                    active
                      ? 'text-[#F7F8F6] border-[#F7F8F6]'
                      : 'text-white/60 border-transparent hover:text-[#F7F8F6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/demo"
              onClick={(e) => handleLinkClick(e, '/demo')}
              className="hidden sm:inline-flex items-center gap-2 rounded-[2px] bg-[#F7F8F6] px-4 py-2 text-xs font-medium tracking-wide text-[#070707] uppercase transition-colors duration-150 hover:bg-[#C1C2C0] whitespace-nowrap shrink-0"
            >
              <span>Request Demo</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-white/20 bg-[#121212] text-[#F7F8F6]"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileDrawerId}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            id={mobileDrawerId}
            className="md:hidden border-t border-white/15 bg-[#070707] px-6 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {PRIMARY_NAV.map((item) => {
                const active = isNavActive(item);
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    aria-current={active ? 'page' : undefined}
                    className={`py-2 text-base font-medium border-b border-white/10 ${
                      active ? 'text-[#F7F8F6]' : 'text-white/65'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-2 grid grid-cols-2 gap-3 text-sm text-white/70">
                <a href="/integrations" onClick={(e) => handleLinkClick(e, '/integrations')} className="hover:text-[#F7F8F6]">
                  Integrations
                </a>
                <a href="/security" onClick={(e) => handleLinkClick(e, '/security')} className="hover:text-[#F7F8F6]">
                  Security
                </a>
                <a href="/docs" onClick={(e) => handleLinkClick(e, '/docs')} className="hover:text-[#F7F8F6]">
                  Quickstart Docs
                </a>
                <a href="/blog" onClick={(e) => handleLinkClick(e, '/blog')} className="hover:text-[#F7F8F6]">
                  Blog
                </a>
              </div>
              <a
                href="/demo"
                onClick={(e) => handleLinkClick(e, '/demo')}
                className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-[2px] bg-[#F7F8F6] px-5 text-xs font-medium uppercase tracking-wide text-[#070707]"
              >
                <span>Request Demo</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Architectural Index Footer inspired by arcfront.ai */}
      <footer className="border-t border-white/15 bg-[#070707] text-[#F7F8F6]">
        <div className="mx-auto max-w-[1360px] px-6 py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-white/15">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">
                INDEX / 01 — 05 MODULES
              </p>
              <p className="text-xl font-medium tracking-tight text-[#F7F8F6] max-w-sm leading-snug">
                A production platform for running{' '}
                <span className="font-serif-accent">observable, cost-verified</span> AI agents.
              </p>
              <dl className="space-y-1.5 font-mono text-[11px] text-white/60 pt-2">
                <div className="flex gap-3">
                  <dt className="text-white/40 uppercase">PATH:</dt>
                  <dd>BUILD · OBSERVE · OPTIMISE · ATTRIBUTE · SECURE</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-white/40 uppercase">CHECK:</dt>
                  <dd>EVAL-GATED BEFORE TRAFFIC SHIFTS</dd>
                </div>
                <div className="flex gap-3">
                  <dt className="text-white/40 uppercase">PLANE:</dt>
                  <dd>SPLIT-PLANE CUSTOMER VPC OR MANAGED CLOUD</dd>
                </div>
              </dl>
            </div>

            <nav aria-label="Footer navigation" className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-4">Modules</h2>
                <ul className="space-y-2.5 text-sm text-white/75">
                  <li>
                    <a href="/modules/build-and-run" onClick={(e) => handleLinkClick(e, '/modules/build-and-run')} className="hover:text-[#F7F8F6]">
                      Build &amp; Run
                    </a>
                  </li>
                  <li>
                    <a href="/modules/observe-and-trace" onClick={(e) => handleLinkClick(e, '/modules/observe-and-trace')} className="hover:text-[#F7F8F6]">
                      Observe &amp; Trace
                    </a>
                  </li>
                  <li>
                    <a href="/modules/optimise" onClick={(e) => handleLinkClick(e, '/modules/optimise')} className="hover:text-[#F7F8F6]">
                      Optimise
                    </a>
                  </li>
                  <li>
                    <a href="/modules/attribute" onClick={(e) => handleLinkClick(e, '/modules/attribute')} className="hover:text-[#F7F8F6]">
                      Attribute
                    </a>
                  </li>
                  <li>
                    <a href="/modules/secure" onClick={(e) => handleLinkClick(e, '/modules/secure')} className="hover:text-[#F7F8F6]">
                      Secure
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-4">Platform</h2>
                <ul className="space-y-2.5 text-sm text-white/75">
                  <li>
                    <a href="/platform" onClick={(e) => handleLinkClick(e, '/platform')} className="hover:text-[#F7F8F6]">
                      Gateway Architecture
                    </a>
                  </li>
                  <li>
                    <a href="/solutions" onClick={(e) => handleLinkClick(e, '/solutions')} className="hover:text-[#F7F8F6]">
                      Team Solutions
                    </a>
                  </li>
                  <li>
                    <a href="/integrations" onClick={(e) => handleLinkClick(e, '/integrations')} className="hover:text-[#F7F8F6]">
                      Integrations
                    </a>
                  </li>
                  <li>
                    <a href="/pricing" onClick={(e) => handleLinkClick(e, '/pricing')} className="hover:text-[#F7F8F6]">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="/docs" onClick={(e) => handleLinkClick(e, '/docs')} className="hover:text-[#F7F8F6]">
                      Quickstart Docs
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-4">Trust &amp; Guides</h2>
                <ul className="space-y-2.5 text-sm text-white/75">
                  <li>
                    <a href="/security" onClick={(e) => handleLinkClick(e, '/security')} className="hover:text-[#F7F8F6]">
                      Security Center
                    </a>
                  </li>
                  <li>
                    <a href="/blog" onClick={(e) => handleLinkClick(e, '/blog')} className="hover:text-[#F7F8F6]">
                      Engineering Blog
                    </a>
                  </li>
                  <li>
                    <a href="/audit" onClick={(e) => handleLinkClick(e, '/audit')} className="hover:text-[#F7F8F6]">
                      Redesign Fix Register
                    </a>
                  </li>
                  <li>
                    <a href="/demo" onClick={(e) => handleLinkClick(e, '/demo')} className="text-[#F7F8F6] underline underline-offset-4 hover:text-[#C1C2C0]">
                      Establish Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-widest text-white/50 mb-4">Legal</h2>
                <ul className="space-y-2.5 text-sm text-white/75">
                  <li>
                    <a href="/privacy" onClick={(e) => handleLinkClick(e, '/privacy')} className="hover:text-[#F7F8F6]">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="/terms" onClick={(e) => handleLinkClick(e, '/terms')} className="hover:text-[#F7F8F6]">
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setConsentOpen(true)}
                      className="text-left hover:text-[#F7F8F6] underline underline-offset-4"
                    >
                      Cookies ({consentState === 'all' ? 'All' : 'Essential'})
                    </button>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <div className="pt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F8F6] uppercase">
              RAW BY RABBITT
            </p>
            <div className="font-mono text-[11px] text-white/55 flex flex-wrap gap-x-6 gap-y-2">
              <span>© 2026 RABBITT AI</span>
              <span>WCAG 2.2 AA TARGETED</span>
              <span>ZERO THIRD-PARTY AD TRACKERS</span>
            </div>
          </div>
        </div>
      </footer>

      {consentOpen && (
        <aside
          aria-label="Cookie and analytics preferences"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-[2px] border border-white/25 bg-[#121212] p-5 text-[#F7F8F6]"
        >
          <div className="flex flex-col gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">TELEMETRY CONSENT</p>
              <p className="text-sm font-medium text-[#F7F8F6]">Privacy and analytics settings</p>
              <p className="text-xs text-white/65 leading-relaxed">
                Essential storage preserves form attribution only. First-party product analytics run only when enabled.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => saveConsent('essential')}
                className="rounded-[2px] border border-white/25 bg-transparent px-3 py-1.5 text-xs font-medium text-[#F7F8F6] hover:bg-white/10 whitespace-nowrap"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() => saveConsent('all')}
                className="rounded-[2px] bg-[#F7F8F6] px-3 py-1.5 text-xs font-medium text-[#070707] hover:bg-[#C1C2C0] whitespace-nowrap"
              >
                Accept analytics
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
