import { useEffect, useRef, useState } from 'react';
import {
  APP_STORE_LINK,
  GOOGLE_PLAY_LINK,
  getSeoPagePath,
  localeKeys,
  locales,
  seoFeaturePages,
  seoPageIds,
} from './content';
import { blogPostIdsByDate, getBlogIndexPath } from './blog-content';
import { getBlogLinks } from './shared';
import sideStrings from './side-strings';
import './home.css';

const HOME_GUIDE_COUNT = 6;

// An example night, newest first like the app's timeline. The newest feed is on
// the left, so the switch in the hero opens with the right side as "Next".
const NIGHT = [
  { at: [3, 5], side: 'left', min: 18 },
  { at: [2, 55], kind: 'diaper' },
  { at: [0, 40], kind: 'sleep' },
  { at: [0, 20], side: 'right', min: 14 },
  { at: [22, 10], kind: 'bottle' },
  { at: [21, 15], side: 'left', min: 21 },
  { at: [21, 5], kind: 'diaper' },
  { at: [18, 50], side: 'right', min: 16 },
];

const otherSide = (side) => (side === 'left' ? 'right' : 'left');

function clock(seconds) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
}

function timeOfDay(date, htmlLang) {
  return date.toLocaleTimeString(`${htmlLang}-u-nu-latn`, { hour: 'numeric', minute: '2-digit' });
}

/* Hides what is still below the fold and lets it in on scroll. */
function useEntrances(ref) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const waiting = [...ref.current.querySelectorAll('[data-in]')]
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    waiting.forEach((el) => el.classList.add('is-waiting'));
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        entry.target.classList.remove('is-waiting');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    waiting.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      waiting.forEach((el) => el.classList.remove('is-waiting'));
    };
  }, [ref]);
}

/* Long translations get a smaller size so a heading never runs past two lines. */
function Heading({ children }) {
  return <h2 data-in="" className={children.length > 34 ? 'is-long' : undefined}>{children}</h2>;
}

function StoreLink({ store, className }) {
  return (
    <a
      className={className}
      href={store === 'ios' ? APP_STORE_LINK : GOOGLE_PLAY_LINK}
      target="_blank"
      rel="noreferrer"
    >
      {store === 'ios' ? 'App Store' : 'Google Play'}
    </a>
  );
}

/* The app's side switch: tap a side to start, tap it again to stop. As in the
   app, the other side does nothing while a session runs, and "Next" is always
   the side that was not last. */
function SideSwitch({ words, lastSide, onLog }) {
  const [running, setRunning] = useState(null);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(
      () => setSeconds(Math.floor((Date.now() - running.start) / 1000)),
      250,
    );
    return () => clearInterval(id);
  }, [running]);

  function tap(side) {
    if (!running) {
      setSeconds(0);
      setRunning({ side, start: Date.now() });
    } else if (running.side === side) {
      const spent = Math.max(1, Math.round((Date.now() - running.start) / 1000));
      onLog({ side, start: running.start, seconds: spent });
      setRunning(null);
    }
  }

  const nextSide = otherSide(lastSide);

  return (
    <div className="switch-wrap">
      <p id="pick-side" className="switch-hint">{words.pick}</p>
      <div className="switch" role="group" aria-labelledby="pick-side">
        {['left', 'right'].map((side) => {
          const isRunning = running?.side === side;
          const isNext = !running && side === nextSide;
          const state = isRunning ? 'running' : isNext ? 'next' : 'rest';
          return (
            <button
              key={side}
              type="button"
              className={`side side-${side} is-${state}`}
              aria-pressed={isRunning}
              aria-disabled={Boolean(running) && !isRunning}
              aria-label={
                isRunning
                  ? `${words[side]}, ${words.stop}`
                  : isNext ? words.nextSide.replace('{{side}}', words[side]) : words[side]
              }
              onClick={() => tap(side)}
            >
              <span className="side-name">{words[side]}</span>
              {isRunning ? <span className="side-clock">{clock(seconds)}</span> : null}
              <span className="side-note">
                {isRunning ? words.stop : isNext ? words.next : running ? '\u00a0' : words.last}
              </span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" role="status">
        {running ? '' : words.nextSide.replace('{{side}}', words[nextSide])}
      </p>
    </div>
  );
}

function Hero({ content, words, lastSide, onLog }) {
  return (
    <section id="top" className="hero">
      <div className="hero-copy">
        <h1>{content.screens[0].title}</h1>
        <div>
          <p className="lead">{content.hero.lead}</p>
          <div className="stores">
            <StoreLink store="ios" className="pill-link pill-link-main" />
            <StoreLink store="play" className="pill-link" />
          </div>
        </div>
      </div>
      <SideSwitch words={words} lastSide={lastSide} onLog={onLog} />
    </section>
  );
}

function NightRow({ time, side, label, width, words, isNew }) {
  if (!side) {
    return (
      <li className="night-other"><span>{time}</span> <span>{label}</span></li>
    );
  }
  return (
    <li className={`night-row is-${side}${isNew ? ' is-new' : ''}`}>
      <span className="night-time">{time}</span>
      <span className="night-feed" data-in="pop" style={{ '--w': `${width}%` }}>
        <span className="sr-only">{words[side]} </span>
        {label}
      </span>
    </li>
  );
}

function Night({ content, words, log }) {
  return (
    <section id="features" className="wrap night">
      <div className="night-copy">
        <Heading>{content.intro.eyebrow}</Heading>
        <p className="statement" data-in="">{content.intro.title}</p>
        <p data-in="">{content.intro.body}</p>
        {[content.features[0], content.features[3]].map((feature) => (
          <div key={feature.title} className="night-note" data-in="">
            <h3>{feature.title}</h3>
            <p>{feature.body}</p>
          </div>
        ))}
      </div>
      <div className="night-day">
        <h3>{content.features[1].title}</h3>
        <p>{content.features[1].body}</p>
        <div className="night-heads" aria-hidden="true">
          <span>{words.left}</span>
          <span>{words.right}</span>
        </div>
        <ol className="night-list">
          {log.map((entry) => (
            <NightRow
              key={entry.start}
              isNew
              time={timeOfDay(new Date(entry.start), content.htmlLang)}
              side={entry.side}
              label={clock(entry.seconds)}
              width={Math.min(100, 30 + entry.seconds / 30)}
              words={words}
            />
          ))}
          {NIGHT.map(({ at, side, min, kind }) => (
            <NightRow
              key={at.join(':')}
              time={timeOfDay(new Date(2026, 0, 1, ...at), content.htmlLang)}
              side={side}
              label={side ? `${min} ${words.min}` : words[kind]}
              width={30 + min * 3}
              words={words}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Screens({ content }) {
  // `top` skips the store caption and phone edge above the screen in the 736 px wide file.
  const views = [
    { file: '05-device-top', side: 'left', from: 'below', top: 0, copy: content.screens[1] },
    { file: '07-device-top', side: 'right', from: 'above', top: 0, copy: content.screens[2] },
    { file: '03-device-top', side: 'left', from: 'above', top: 0, copy: content.screens[3] },
    { file: '04-device-bottom', side: 'right', from: 'below', top: 385, copy: content.features[2] },
  ];
  return (
    <section id="screens" className="wrap screens">
      <div className="split-head">
        <Heading>{content.features[4].title}</Heading>
        <p data-in="">{content.features[4].body}</p>
      </div>
      <div className="halves">
        {views.map(({ file, side, from, top, copy }) => (
          <figure key={file} className="view">
            <div className={`stage stage-${side} from-${from}`}>
              <div className="screen" data-in={from}>
                <img
                  src={`/assets/screenshots/${content.assetLocale}/${file}.jpg`}
                  alt={`${copy.title}. ${copy.body}`}
                  width="736"
                  height="1600"
                  loading="lazy"
                  decoding="async"
                  style={{ marginTop: `${(-top / 580) * 100}%` }}
                />
              </div>
            </div>
            <figcaption>
              <h3>{copy.title}</h3>
              <p>{copy.body}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Privacy({ content }) {
  return (
    <section id="privacy" className="wrap">
      <div className="privacy">
        <Heading>{content.privacy.eyebrow}</Heading>
        <div data-in="">
          <p className="statement">{content.privacy.title}</p>
          <p>{content.privacy.body}</p>
          <ul className="points">
            {content.privacy.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Plans({ content }) {
  const { plans } = content;
  return (
    <section id="pro" className="wrap">
      <div className="split-head">
        <Heading>{plans.eyebrow}</Heading>
        <p data-in="">{plans.title}</p>
      </div>
      <div className="halves plans">
        <div className="plan plan-free" data-in="left">
          <h3>{plans.freeTitle}</h3>
          <ul>{plans.free.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="plan plan-pro" data-in="right">
          <h3>{plans.proTitle}</h3>
          <ul>{plans.pro.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

function Reading({ content, currentLang }) {
  const trackers = seoPageIds
    .map((id) => ({
      id,
      path: getSeoPagePath(id, currentLang),
      page: seoFeaturePages[id].locales[currentLang],
    }))
    .filter((item) => item.path && item.page);
  // Filter to this language first: country-specific Beikost guides exist in only
  // one language and must not take up a slot the other languages then render empty.
  const guides = getBlogLinks(currentLang, blogPostIdsByDate).slice(0, HOME_GUIDE_COUNT);

  return (
    <section className="wrap halves reading">
      <div>
        <Heading>{content.seoLinks.title}</Heading>
        <p data-in="">{content.seoLinks.body}</p>
        <ul className="trackers">
          {trackers.map(({ id, path, page }) => (
            <li key={id}><a href={path}>{page.shortTitle}</a></li>
          ))}
        </ul>
      </div>
      {guides.length ? (
        <div>
          <Heading>{content.guides.title}</Heading>
          <p data-in="">{content.guides.body}</p>
          <ul className="guides">
            {guides.map(({ id, path, post }) => (
              <li key={id}><a href={path}>{post.title}</a></li>
            ))}
          </ul>
          <a className="pill-link" href={getBlogIndexPath(currentLang)}>{content.guides.allGuides}</a>
        </div>
      ) : null}
    </section>
  );
}

function Languages({ content, currentLang }) {
  return (
    <section className="wrap languages">
      <Heading>{content.languages.title}</Heading>
      <ul>
        {localeKeys.map((lang) => (
          <li key={lang}>
            <a
              href={locales[lang].path}
              lang={locales[lang].htmlLang}
              aria-current={lang === currentLang ? 'page' : undefined}
            >
              {locales[lang].label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Download({ content }) {
  return (
    <section className="wrap download">
      <div className="split-head">
        <Heading>{content.download.eyebrow}</Heading>
        <p data-in="">{content.download.body}</p>
      </div>
      <div className="switch">
        <StoreLink store="ios" className="side side-left is-next" />
        <StoreLink store="play" className="side side-right is-next" />
      </div>
    </section>
  );
}

export default function Home({ content, currentLang }) {
  const ref = useRef(null);
  const [log, setLog] = useState([]);
  const words = sideStrings[currentLang];
  const lastSide = log[0]?.side ?? NIGHT[0].side;
  useEntrances(ref);

  return (
    <main ref={ref} className="home">
      <Hero
        content={content}
        words={words}
        lastSide={lastSide}
        onLog={(entry) => setLog((entries) => [entry, ...entries].slice(0, 4))}
      />
      <Night content={content} words={words} log={log} />
      <Screens content={content} />
      <Privacy content={content} />
      <Plans content={content} />
      <Reading content={content} currentLang={currentLang} />
      <Languages content={content} currentLang={currentLang} />
      <Download content={content} />
    </main>
  );
}
