import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import {courses} from '../data/courses';
import {courseSizes, corpusSize} from '../data/chapter-counts';
import {profile, proof} from '../data/profile';
import {bookmarkKey, type Bookmark, firstPythonLesson, isPythonLesson, pythonCourse, pythonResumeKey} from '../data/study';
import styles from './index.module.css';

const startHere = [
  {
    step: '01',
    title: 'Core CS foundation',
    detail: 'Architecture, OS, networks, DB internals — the vocabulary every interview assumes.',
    to: '/ai-engineering-placement/00-core-computer-science/',
  },
  {
    step: '02',
    title: 'Python for engineers',
    detail: 'Start with Python syntax and work up to generators, concurrency and pandas.',
    to: '/ai-engineering-placement/01-python-programming/',
  },
  {
    step: '03',
    title: 'SQL and databases',
    detail: 'Write joins, CTEs and window functions, then use indexes to improve queries.',
    to: '/ai-engineering-placement/02-sql-and-databases/',
  },
  {
    step: '04',
    title: 'LLMs, RAG, agents',
    detail: 'Embeddings and chunking through to evaluated retrieval and cost-per-request.',
    to: '/ai-engineering-placement/12-rag-vector-databases/',
  },
];

const featured = [
  {
    name: 'AI Engineering Placement',
    slug: 'ai-engineering-placement',
    blurb: 'Study CS fundamentals, build LLM applications and practice interview questions.',
  },
  {
    name: 'Python Programming',
    slug: 'python-programming',
    blurb: 'From syntax to numpy, pandas and concurrency, with runnable examples.',
  },
  {
    name: 'Machine Learning',
    slug: 'machine-learning',
    blurb: 'Regression to ensembles, evaluated properly. The maths interviewers actually ask.',
  },
  {
    name: 'System Design',
    slug: 'system-design',
    blurb: 'Caching, queues, CAP, and five worked designs from URL shortener to ChatGPT.',
  },
  {
    name: 'AI Agent Engineer',
    slug: 'ai-agent-engineer',
    blurb: 'A 12-week build plan: FastAPI, LangGraph, MCP, evaluation, deployment.',
  },
  {
    name: 'Laravel',
    slug: 'laravel',
    blurb: 'The backend stack I ship in production — queues, testing, deployment.',
  },
];

function Hero() {
  const curriculumImage = useBaseUrl('/img/visual/00-foundation-stack.svg');
  const [bookmark, setBookmark] = React.useState<Bookmark | null>(null);
  const [savedLesson, setSavedLesson] = React.useState<string | null>(null);
  React.useEffect(() => {
    try {
      const path = window.localStorage.getItem(pythonResumeKey);
      if (path && isPythonLesson(path)) setSavedLesson(path);
      const saved = JSON.parse(localStorage.getItem(bookmarkKey) || 'null');
      if (typeof saved?.path === 'string' && /^\/[a-zA-Z0-9_%/-]+$/.test(saved.path)
          && !saved.path.startsWith('//') && typeof saved.title === 'string'
          && typeof saved.section === 'string') setBookmark(saved);
    } catch {
      // The first lesson stays available when browser storage is unavailable.
    }
  }, []);

  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div>
          <p className={styles.eyebrow}>By {profile.name}</p>
          <h1 className={styles.heroTitle}>AI Engineering Journey</h1>
          <p className={styles.heroSubtitle}>
            Learn Python and SQL, build backend services, and apply those skills
            to retrieval and AI agents. Follow the placement track or browse
            the catalog by topic.
          </p>
          {bookmark && (
            <Link className={styles.resume} to={bookmark.path + (bookmark.section ? '#' + encodeURIComponent(bookmark.section) : '')}>
              <small>Continue reading →</small>
              <strong>{bookmark.title}</strong>
            </Link>
          )}
          <div className={styles.heroActions}>
            <Link className={styles.primaryCta} to={bookmark ? firstPythonLesson : savedLesson ?? firstPythonLesson}>
              {savedLesson && !bookmark ? 'Continue Python' : 'Start learning Python'}
            </Link>
            <Link className={styles.secondaryCta} to="/ai-engineering-placement#15-day-placement-sprint">
              15-day placement prep
            </Link>
            <Link className={styles.textCta} to={pythonCourse}>
              Python course outline
            </Link>
          </div>
          <div className={styles.android}>
            <a className={styles.secondaryCta} href="https://github.com/Raushan666java/learning-playground/releases/download/android-v1.1.0-offline-preview/Journey-Studio-ARM64.apk">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />
              </svg>
              Download APK
            </a>
            <small>Journey Studio · Offline preview<br />Android 7+ · ARM64 · 66.7 MB</small>
          </div>
        </div>
        <Link to="/ai-engineering-placement/00-core-computer-science/visual-notes/" className={styles.heroVisual}>
          <img
            src={curriculumImage}
            alt="Six layers of computer science fundamentals, starting with architecture and operating systems"
            width={1000}
            height={600}
            fetchPriority="high"
          />
          <span>Open the computer science visual notes</span>
        </Link>
      </div>
    </header>
  );
}

function ProofStrip() {
  return (
    <div className={styles.proofStrip}>
      {proof.map((item) => (
        <div key={item.label} className={styles.proofItem}>
          <span className={styles.proofValue}>
            {/* The chapter count is measured from the tree, not typed here: the
                old "1,400+" counted index and navigation pages. */}
            {item.label === 'chapters'
              ? corpusSize.chapters.toLocaleString('en-US')
              : item.value}
          </span>
          <span className={styles.proofLabel}>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Scale line. The "1,400+ chapters" claim counted index and navigation pages;
 * this is the measured count of teaching chapters, generated from the tree.
 */
function Corpus() {
  const millions = (corpusSize.words / 1_000_000).toFixed(1);
  return (
    <p className={styles.corpus}>
      <strong>{corpusSize.chapters.toLocaleString('en-US')}</strong> chapters ·{' '}
      <strong>{corpusSize.courses}</strong> courses ·{' '}
      <strong>{millions}M</strong> words written and maintained here — every page
      readable without an account.
    </p>
  );
}

function StartHere() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Where to begin</h2>
        <p>
          Build a foundation in computer science, Python and SQL before working on LLM applications.
        </p>
      </div>
      <div className={styles.pathGrid}>
        {startHere.map((item) => (
          <Link key={item.step} to={item.to} className={styles.pathCard}>
            <span className={styles.pathStep}>{item.step}</span>
            <span className={styles.pathTitle}>{item.title}</span>
            <span className={styles.pathDetail}>{item.detail}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHead}>
        <h2>Featured courses</h2>
        <p>
          Browse these starting points or <Link to="/courses">find a course by topic</Link>.
        </p>
      </div>
      <div className={styles.featuredGrid}>
        {featured.map((course) => {
          const size = courseSizes[course.slug];
          return (
            <Link key={course.slug} to={`/${course.slug}`} className={styles.featuredCard}>
              <span className={styles.featuredName}>{course.name}</span>
              <span className={styles.featuredBlurb}>{course.blurb}</span>
              {size ? (
                <span className={styles.featuredMeta}>{size.chapters} chapters</span>
              ) : null}
              <span className={styles.featuredArrow}>→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function HireBand() {
  return (
    <section className={styles.hireBand}>
      <div>
        <h2>Hiring for an AI or backend role?</h2>
        <p>
          {profile.experienceYears} years of production Laravel, and LLM systems I can
          measure. Every project mentioned here is public and runnable.
        </p>
      </div>
      <Link className={styles.hireCta} to="/about#contact">
        See what I built →
      </Link>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title={`AI Engineering Journey — ${corpusSize.chapters.toLocaleString('en-US')} chapters on backend + AI engineering`}
      description={`${profile.name}: ${corpusSize.courses} courses and ${corpusSize.chapters.toLocaleString('en-US')} chapters covering Python, SQL, machine learning, RAG, LLM applications, agents and system design.`}>
      <Hero />
      <main className={styles.main}>
        <ProofStrip />
        <Corpus />
        <StartHere />
        <Featured />
      </main>
      <HireBand />
    </Layout>
  );
}
