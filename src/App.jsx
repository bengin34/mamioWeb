import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronRight } from 'lucide-react';
import {
  APP_STORE_LINK,
  APP_STORE_URL,
  GOOGLE_PLAY_LINK,
  GOOGLE_PLAY_URL,
  SOCIAL_URLS,
  DOMAIN,
  getRouteAlternates,
  getRouteCanonical,
  getRouteFromPath,
  getSeoPagePath,
  localeKeys,
  locales,
  seoFeaturePages,
  seoPageIds,
  seoPageLangs,
  getFeatureScreen,
} from './content';
import { featureBlogPostIds } from './blog-content';
import { getBlogLinks, useReveal } from './shared';
import Home from './Home';

/* ─────────────────────────────────────────
   SEO helpers
───────────────────────────────────────── */
function upsertMeta(selector, attr, value) {
  const node = document.head.querySelector(selector);
  if (node) node.setAttribute(attr, value);
}

function updateAlternates(alternates) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  const icon = document.head.querySelector('link[rel="icon"]');
  alternates.forEach((alternate) => {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = alternate.lang;
    link.href = alternate.href;
    document.head.insertBefore(link, icon);
  });
}

function updateHead(route) {
  const content = locales[route.lang];
  const page = route.kind === 'seoPage'
    ? seoFeaturePages[route.pageId].locales[route.lang]
    : null;
  const title = page?.metaTitle ?? content.metaTitle;
  const description = page?.metaDescription ?? content.metaDescription;
  const canonical = getRouteCanonical(route);
  document.documentElement.lang = content.htmlLang;
  document.documentElement.dir = content.dir;
  document.title = title;
  upsertMeta('meta[name="description"]', 'content', description);
  upsertMeta('link[rel="canonical"]', 'href', canonical);
  upsertMeta('meta[property="og:title"]', 'content', title);
  upsertMeta('meta[property="og:description"]', 'content', description);
  upsertMeta('meta[property="og:url"]', 'content', canonical);
  upsertMeta('meta[property="og:locale"]', 'content', content.ogLocale);
  upsertMeta('meta[name="twitter:title"]', 'content', title);
  upsertMeta('meta[name="twitter:description"]', 'content', description);
  updateAlternates(getRouteAlternates(route));

  const sd = document.getElementById('structured-data');
  if (sd) {
    sd.textContent = JSON.stringify(
      createStructuredData(route, title, description, canonical),
      null,
      2,
    );
  }
}

function createStructuredData(route, title, description, canonical) {
  const inLanguage = route.kind === 'seoPage' ? seoPageLangs : localeKeys;
  const software = {
    '@type': 'SoftwareApplication',
    name: 'Mamio',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    description,
    url: canonical,
    image: `${DOMAIN}/assets/og-mamio.png`,
    sameAs: [APP_STORE_URL, GOOGLE_PLAY_URL, ...SOCIAL_URLS],
    installUrl: [APP_STORE_URL, GOOGLE_PLAY_URL],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    inLanguage,
  };

  if (route.kind !== 'seoPage') {
    return {
      '@context': 'https://schema.org',
      ...software,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      software,
      {
        '@type': 'WebPage',
        name: title,
        description,
        url: canonical,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Mamio',
          url: DOMAIN,
        },
        about: {
          '@type': 'SoftwareApplication',
          name: 'Mamio',
          applicationCategory: 'HealthApplication',
        },
        inLanguage: route.lang,
      },
    ],
  };
}

/* ─────────────────────────────────────────
   HEADER
───────────────────────────────────────── */
function Header({ content, currentLang, isHome, languageOptions, onLanguageChange }) {
  const homePath = locales[currentLang].path;
  const sectionHref = (section) => (isHome ? `#${section}` : `${homePath}#${section}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-[1520px] items-center justify-between px-[clamp(16px,2.4vw,40px)]">
        {/* Logo */}
        <a
          className="flex min-w-0 items-center gap-2.5"
          href={isHome ? '#top' : homePath}
          aria-label="Mamio home"
        >
          <img
            className="h-9 w-9 shrink-0 rounded-xl"
            src="/assets/icon-192.png"
            alt=""
          />
          <span className="text-lg font-bold tracking-tight">Mamio</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-4 whitespace-nowrap text-base font-semibold md:flex lg:gap-7">
          <a href={sectionHref('features')} className="nav-link">{content.nav.features}</a>
          <a href={sectionHref('screens')} className="nav-link">{content.nav.screens}</a>
          <a href={sectionHref('privacy')} className="nav-link">{content.nav.privacy}</a>
          <a href={sectionHref('pro')} className="nav-link">{content.nav.pro}</a>
        </nav>

        {/* Language switcher */}
        <select
          className="h-11 max-w-[10rem] rounded-full border-0 border-e-[14px] border-transparent bg-[#10203a] ps-4 text-base font-semibold text-white"
          value={currentLang}
          onChange={(e) => onLanguageChange(e.target.value)}
          aria-label="Language"
        >
          {languageOptions.map((lang) => (
            <option key={lang} value={lang}>
              {locales[lang].label}
            </option>
          ))}
        </select>
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────
   SECTION INTRO
───────────────────────────────────────── */
function SectionIntro({ eyebrow, title, body, align = 'left', dark = false }) {
  return (
    <div className={`mx-auto max-w-3xl ${align === 'center' ? 'text-center' : ''}`}>
      {eyebrow ? (
        <p
          className={`section-eyebrow ${dark ? 'text-cyan/70' : 'text-coral'}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-black leading-tight sm:text-4xl lg:text-5xl ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-5 text-lg leading-8 ${
            dark ? 'text-white/58' : 'text-ink/58'
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

function BlogGuideCards({ content, links }) {
  return links.map(({ id, path, post }, index) => (
    <a
      key={id}
      href={path}
      className={`guide-link-card anim anim-d${Math.min(index + 1, 5)}`}
    >
      <span className="guide-card-kicker">Mamio Blog</span>
      <span className="text-sm font-black leading-5 text-ink">
        {post.title}
      </span>
      <span className="mt-3 block text-xs font-bold leading-5 text-ink/54">
        {post.metaDescription}
      </span>
      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-black text-cyan-deep">
        {content.guides.readMore}
        <ChevronRight aria-hidden="true" size={15} />
      </span>
    </a>
  ));
}

function FeaturePage({ homeContent, currentLang, pageId }) {
  const ref = useRef(null);
  useReveal(ref);
  const page = seoFeaturePages[pageId].locales[currentLang];
  const featureScreen = getFeatureScreen(pageId, currentLang);
  const relatedGuides = getBlogLinks(currentLang, featureBlogPostIds[pageId] ?? []);
  const related = seoPageIds
    .filter((id) => id !== pageId)
    .map((id) => ({
      id,
      path: getSeoPagePath(id, currentLang),
      page: seoFeaturePages[id].locales[currentLang],
    }))
    .filter((item) => item.path && item.page)
    .slice(0, 4);

  return (
    <main ref={ref}>
      <section className="relative isolate overflow-hidden bg-ink px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8 lg:pb-28 lg:pt-36">
        <div aria-hidden="true">
          <div className="hero-orb hero-orb-1" />
          <div className="hero-orb hero-orb-2" />
        </div>
        <div className="hero-noise" aria-hidden="true" />
        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_300px] lg:items-center">
          <div className="max-w-3xl">
            <a
              href={locales[currentLang].path}
              className="inline-flex items-center gap-2 text-sm font-black text-cyan/72 transition hover:text-cyan"
            >
              Mamio
              <ChevronRight aria-hidden="true" size={16} />
            </a>
            <p className="section-eyebrow mt-8 text-cyan/70 anim">
              {page.eyebrow}
            </p>
            <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl anim anim-d1">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/64 sm:text-xl anim anim-d2">
              {page.lead}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3 anim anim-d3">
              {page.bullets.map((bullet) => (
                <li key={bullet} className="feature-bullet">
                  <Check aria-hidden="true" size={17} />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row anim anim-d4">
              <a
                className="button-primary"
                href={APP_STORE_LINK}
                target="_blank"
                rel="noreferrer"
              >
                {homeContent.download.cta}
                <ChevronRight aria-hidden="true" size={18} />
              </a>
              <a
                className="button-secondary"
                href={GOOGLE_PLAY_LINK}
                target="_blank"
                rel="noreferrer"
              >
                Google Play
                <ChevronRight aria-hidden="true" size={18} />
              </a>
            </div>
          </div>

          <div className="phone-frame-wrap hidden lg:flex anim anim-d2">
            <div className="phone-frame">
              <img
                src={featureScreen.src}
                alt={featureScreen.alt}
                width="736"
                height="1600"
                loading="eager"
                decoding="async"
                className="hero-screen-active"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="details" className="bg-paper px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {page.sections.map((section, index) => (
            <article
              key={section.title}
              className={`feature-card anim anim-d${Math.min(index + 1, 5)}`}
            >
              <div className="feature-icon">
                <Check aria-hidden="true" size={22} />
              </div>
              <h2 className="text-xl font-black leading-snug text-ink">
                {section.title}
              </h2>
              <p className="mt-4 text-[0.9375rem] leading-7 text-ink/60">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="anim">
            <p className="section-eyebrow text-coral">FAQ</p>
            <h2 className="text-3xl font-black leading-tight text-ink sm:text-4xl">
              {page.shortTitle}
            </h2>
          </div>
          <div className="grid gap-4">
            {page.faq.map((item, index) => (
              <article
                key={item.question}
                className={`faq-card anim anim-d${Math.min(index + 1, 5)}`}
              >
                <h3 className="text-base font-black leading-6 text-ink">
                  {item.question}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-7 text-ink/60">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {relatedGuides.length ? (
        <section className="bg-paper px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="anim">
              <SectionIntro
                align="center"
                eyebrow={homeContent.guides.eyebrow}
                title={homeContent.guides.relatedTitle}
                body={homeContent.guides.relatedBody}
              />
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <BlogGuideCards content={homeContent} links={relatedGuides} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-paper px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {related.map(({ id, path, page: relatedPage }, index) => (
              <a
                key={id}
                href={path}
                className={`seo-link-card anim anim-d${Math.min(index + 1, 5)}`}
              >
                <span className="text-sm font-black text-ink">{relatedPage.shortTitle}</span>
                <span className="mt-3 block text-xs font-bold leading-5 text-ink/54">
                  {relatedPage.metaDescription}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <DownloadBlock content={homeContent} />
    </main>
  );
}

/* ─────────────────────────────────────────
   DOWNLOAD CTA
───────────────────────────────────────── */
function DownloadBlock({ content }) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="download-bg px-4 py-24 text-white sm:px-6 lg:px-8 lg:py-32">
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <p className="section-eyebrow text-cyan/65 anim">
          {content.download.eyebrow}
        </p>
        <h2 className="mt-2 text-4xl font-black leading-tight sm:text-5xl lg:text-[3.25rem] anim anim-d1">
          {content.download.title}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-white/58 anim anim-d2">
          {content.download.body}
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center anim anim-d3">
          <a
            className="button-download text-base"
            href={APP_STORE_LINK}
            target="_blank"
            rel="noreferrer"
          >
            {content.download.cta}
            <ChevronRight aria-hidden="true" size={20} />
          </a>
          <a
            className="button-download text-base"
            href={GOOGLE_PLAY_LINK}
            target="_blank"
            rel="noreferrer"
          >
            Google Play
            <ChevronRight aria-hidden="true" size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   FOOTER
───────────────────────────────────────── */
function Footer({ content }) {
  const year = new Date().getFullYear();
  const showGermanLegal = content.htmlLang === 'de';

  return (
    <footer className="bg-ink px-[clamp(16px,2.4vw,40px)] pb-10 pt-14 text-white">
      <div className="mx-auto max-w-[1520px]">
        <div className="grid gap-10 sm:grid-cols-[1fr_auto_auto] lg:gap-20">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                className="h-10 w-10 rounded-xl"
                src="/assets/icon-192.png"
                alt="Mamio"
              />
              <div>
                <p className="font-black text-white">Mamio</p>
                <p className="text-sm text-white/64">{content.footer.tagline}</p>
              </div>
            </div>
            {showGermanLegal ? (
              <p className="mt-6 text-sm leading-7 text-white/64">
                &copy; {year} Mendi Tekstilwaren<br />
                Fauststrasse 44a · 81827 München
              </p>
            ) : (
              <p className="mt-6 text-sm leading-7 text-white/64">
                &copy; {year} Mamio
              </p>
            )}
          </div>

          {/* App */}
          <div>
            <p className="mb-4 text-base font-bold text-white">
              App
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={APP_STORE_LINK}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                App Store
              </a>
              <a
                href={GOOGLE_PLAY_LINK}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                Google Play
              </a>
              <a
                href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                className="footer-link"
              >
                {content.footer.eula}
              </a>
              <a
                href="https://mamio-baby-tracker.com"
                className="footer-link"
              >
                mamio-baby-tracker.com
              </a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="mb-4 text-base font-bold text-white">
              Legal
            </p>
            <div className="flex flex-col gap-3">
              <a href="/privacy/" className="footer-link">{content.ui.privacy}</a>
              <a href="/terms/" className="footer-link">{content.ui.terms}</a>
              <a href="/support/" className="footer-link">{content.ui.support}</a>
              {showGermanLegal ? (
                <a href="/impressum/" className="footer-link">Impressum</a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <p className="text-sm text-white/64">
          {showGermanLegal
            ? 'Simple. Quiet. Trustworthy. — Made with care in Munich.'
            : content.footer.tagline}
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────
   APP ROOT
───────────────────────────────────────── */
export default function App() {
  const [route, setRoute] = useState(() => getRouteFromPath(window.location.pathname));
  const currentLang = route.lang;
  const content = useMemo(() => locales[currentLang], [currentLang]);
  const isHome = route.kind === 'home';
  const languageOptions = isHome ? localeKeys : seoPageLangs;

  useEffect(() => {
    const onPop = () => setRoute(getRouteFromPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    updateHead(route);
  }, [route]);

  function handleLanguageChange(nextLang) {
    const nextPath = route.kind === 'seoPage'
      ? getSeoPagePath(route.pageId, nextLang) ?? locales[nextLang].path
      : locales[nextLang].path;
    window.history.pushState({}, '', nextPath);
    setRoute(getRouteFromPath(nextPath));
    window.scrollTo({ top: 0 });
  }

  return (
    <>
      <Header
        content={content}
        currentLang={currentLang}
        isHome={isHome}
        languageOptions={languageOptions}
        onLanguageChange={handleLanguageChange}
      />
      {isHome ? (
        <Home key={currentLang} content={content} currentLang={currentLang} />
      ) : (
        <FeaturePage
          homeContent={content}
          currentLang={currentLang}
          pageId={route.pageId}
        />
      )}
      <Footer content={content} />
    </>
  );
}
