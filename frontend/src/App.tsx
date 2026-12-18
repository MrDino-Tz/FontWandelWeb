import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { recordVisit } from './admin/visits';
import BaseLayout from './layout/BaseLayout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Platform from './pages/Platform';
import Projects from './pages/Projects';
import Admin, { ADMIN_SECTION_ROUTES } from './pages/admin/Admin';
import Login from './pages/admin/Login';
import {
  ArticlesIndex,
  ArticleDetail,
  ReferenceIndex,
  ReferenceDetail,
  KnowledgeBase,
  Whitepapers,
  NotFound,
} from './pages/support/Support';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 0);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const pageTitles: [RegExp, string][] = [
  [/^\/$/, 'FontWandel Technologies Ltd | Enable Digital Transformation'],
  [/^\/about/, 'About | FontWandel Technologies Ltd'],
  [/^\/contact/, 'Contact | FontWandel Technologies Ltd'],
  [/^\/platform/, 'Wandel Suite Products | FontWandel Technologies Ltd'],
  [/^\/projects/, 'Projects | FontWandel Technologies Ltd'],
  [/^\/fontadmin/, 'Site Admin | FontWandel Technologies Ltd'],
  [/^\/support\/articles\/.+/, 'Guide | FontWandel Technologies Ltd'],
  [/^\/support\/articles/, 'Training Guides | FontWandel Technologies Ltd'],
  [/^\/support\/reference\/.+/, 'Documentation | FontWandel Technologies Ltd'],
  [/^\/support\/reference/, 'Documentation | FontWandel Technologies Ltd'],
  [/^\/support\/whitepapers/, 'Whitepapers | FontWandel Technologies Ltd'],
  [/^\/support/, 'Support Center | FontWandel Technologies Ltd'],
];

function PageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title =
      pageTitles.find(([re]) => re.test(pathname))?.[1] ??
      'FontWandel Technologies Ltd';
  }, [pathname]);
  return null;
}

function PrelineInit() {
  const { pathname } = useLocation();
  useEffect(() => {
    import('preline').then(({ HSStaticMethods }) => {
      try {
        HSStaticMethods.autoInit();
      } catch {
        /* ignore */
      }
    });
  }, [pathname]);
  return null;
}

export default function App() {
  useEffect(() => {
    recordVisit();
  }, []);
  return (
    <BrowserRouter basename="/FontWandelWeb">
      <ScrollToTop />
      <PageTitle />
      <PrelineInit />
      <Routes>
        <Route path="fontadmin/login" element={<Login />} />
        <Route path="fontadmin" element={<Navigate to="/fontadmin/dashboard" replace />} />
        <Route path="fontadmin/dashboard" element={<Admin view="dashboard" />} />
        <Route path="fontadmin/homepage" element={<Admin view="homepage" />} />
        <Route path="fontadmin/settings" element={<Admin view="settings" />} />
        {ADMIN_SECTION_ROUTES.map(({ key, path }) => (
          <Route key={key} path={path.replace(/^\//, '')} element={<Admin view="section" />} />
        ))}
        <Route path="fontadmin/*" element={<Navigate to="/fontadmin/homepage" replace />} />
        <Route element={<BaseLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="platform" element={<Platform />} />
          <Route path="projects" element={<Projects />} />

          {/* Retired Downloads section — send old URLs to contact */}
          <Route path="downloads/*" element={<Navigate to="/contact" replace />} />

          <Route path="support/articles" element={<ArticlesIndex />} />
          <Route path="support/articles/:id" element={<ArticleDetail />} />
          <Route path="support/reference" element={<ReferenceIndex />} />
          <Route path="support/reference/:id" element={<ReferenceDetail />} />
          <Route path="support/knowledge-base" element={<KnowledgeBase />} />
          <Route path="support/whitepapers" element={<Whitepapers />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
