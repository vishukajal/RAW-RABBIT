/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {Layout} from './components/Layout';
import type {RoutePath} from './data/rawPlatformData';
import {AuditFixRegisterView} from './views/AuditFixRegisterView';
import {DemoView} from './views/DemoView';
import {HomeView} from './views/HomeView';
import {ModulesView, PlatformView} from './views/PlatformAndModulesView';
import {IntegrationsView, PricingView, SolutionsView} from './views/SolutionsAndPricingView';
import {BlogView, DocsView, LegalView, SecurityView} from './views/TrustDocsBlogLegalView';

const VALID_ROUTES = new Set<RoutePath>([
  '/',
  '/platform',
  '/modules',
  '/modules/build-and-run',
  '/modules/observe-and-trace',
  '/modules/optimise',
  '/modules/attribute',
  '/modules/secure',
  '/solutions',
  '/solutions/platform-ai',
  '/solutions/security',
  '/solutions/finops',
  '/integrations',
  '/pricing',
  '/security',
  '/docs',
  '/blog',
  '/blog/best-ai-agent-cost-tracking-tools',
  '/blog/cut-agent-cost-without-losing-accuracy',
  '/blog/five-jobs-of-an-agent-platform',
  '/demo',
  '/audit',
  '/privacy',
  '/terms',
]);

const ROUTE_TITLES: Partial<Record<RoutePath, string>> = {
  '/': 'RAW by Rabbitt — Optimise your AI agents for accuracy and cost',
  '/platform': 'Platform Architecture — RAW by Rabbitt',
  '/modules': 'Modules — RAW by Rabbitt',
  '/modules/build-and-run': 'Build & Run — RAW by Rabbitt',
  '/modules/observe-and-trace': 'Observe & Trace — RAW by Rabbitt',
  '/modules/optimise': 'Optimise — RAW by Rabbitt',
  '/modules/attribute': 'Attribute — RAW by Rabbitt',
  '/modules/secure': 'Secure — RAW by Rabbitt',
  '/solutions': 'Solutions by Team — RAW by Rabbitt',
  '/solutions/platform-ai': 'Platform & AI Teams — RAW by Rabbitt',
  '/solutions/security': 'Security & Governance — RAW by Rabbitt',
  '/solutions/finops': 'Finance & FinOps — RAW by Rabbitt',
  '/integrations': 'Integrations — RAW by Rabbitt',
  '/pricing': 'Pricing — RAW by Rabbitt',
  '/security': 'Security & Trust Center — RAW by Rabbitt',
  '/docs': 'Quickstart Docs — RAW by Rabbitt',
  '/blog': 'Engineering Blog — RAW by Rabbitt',
  '/demo': 'Request a Demo — RAW by Rabbitt',
  '/audit': 'Audit & Fix Register — RAW by Rabbitt',
  '/privacy': 'Privacy Policy — RAW by Rabbitt',
  '/terms': 'Terms of Service — RAW by Rabbitt',
};

function normalizePath(rawPath: string): RoutePath {
  const clean = rawPath.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(clean as RoutePath)) {
    return clean as RoutePath;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[currentPath] ?? 'RAW by Rabbitt';
  }, [currentPath]);

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  };

  const renderView = () => {
    if (currentPath === '/') return <HomeView onNavigate={navigate} />;
    if (currentPath === '/platform') return <PlatformView onNavigate={navigate} />;
    if (currentPath === '/modules' || currentPath.startsWith('/modules/')) {
      return <ModulesView currentPath={currentPath} onNavigate={navigate} />;
    }
    if (currentPath === '/solutions' || currentPath.startsWith('/solutions/')) {
      return <SolutionsView currentPath={currentPath} onNavigate={navigate} />;
    }
    if (currentPath === '/integrations') return <IntegrationsView onNavigate={navigate} />;
    if (currentPath === '/pricing') return <PricingView onNavigate={navigate} />;
    if (currentPath === '/security') return <SecurityView onNavigate={navigate} />;
    if (currentPath === '/docs') return <DocsView onNavigate={navigate} />;
    if (currentPath === '/blog' || currentPath.startsWith('/blog/')) {
      return <BlogView currentPath={currentPath} onNavigate={navigate} />;
    }
    if (currentPath === '/demo') return <DemoView onNavigate={navigate} />;
    if (currentPath === '/audit') return <AuditFixRegisterView onNavigate={navigate} />;
    if (currentPath === '/privacy') return <LegalView type="privacy" />;
    if (currentPath === '/terms') return <LegalView type="terms" />;
    return <HomeView onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={currentPath} onNavigate={navigate}>
      {renderView()}
    </Layout>
  );
}
