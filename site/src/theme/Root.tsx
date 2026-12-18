import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { bookmarkKey, isPythonLesson, pythonResumeKey } from '../data/study';

function ReadingProgress() {
  const {pathname} = useLocation();
  const {siteConfig: {baseUrl}} = useDocusaurusContext();
  const bar = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Docusaurus can mount lazy routes after the location changes.
    let article: HTMLElement | null = null;
    let title = '';
    let headings: HTMLElement[] = [];
    const observer = new MutationObserver(attach);
    function attach() {
      if (window.location.pathname !== pathname) return;
      article = document.querySelector<HTMLElement>('article .theme-doc-markdown');
      if (!article) return;
      title = article.querySelector('h1')?.textContent?.trim() || document.title.split(' | ')[0];
      headings = Array.from(article.querySelectorAll<HTMLElement>('h2[id],h3[id]'));
      observer.disconnect();
      const target = headings.find(h => '#' + encodeURIComponent(h.id) === window.location.hash);
      if (target) restore = requestAnimationFrame(() => target.scrollIntoView({behavior: 'instant'}));
      schedule();
    }
    if (!pathname.startsWith(baseUrl)) return;
    const path = pathname.slice(baseUrl.length - 1);

    let last = '';
    let frame = 0;
    let restore = 0;
    function update() {
      frame = 0;
      if (!article || !bar.current) return;
      const bounds = article.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (innerHeight - bounds.top) / bounds.height));
      bar.current.style.transform = 'scaleX(' + ratio + ')';
      const section = headings.reduce((id, h) => h.getClientRects().length && h.getBoundingClientRect().top <= 130 ? h.id : id, '');
      const value = JSON.stringify({path, title, section});
      if (last !== value) {
        last = value;
        try { localStorage.setItem(bookmarkKey, value); } catch {}
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    observer.observe(document.body, {childList: true, subtree:true});
    const mount = requestAnimationFrame(attach);
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(restore);
      cancelAnimationFrame(mount);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (bar.current) bar.current.style.transform = 'scaleX(0)';
    };
  }, [pathname, baseUrl]);
  return <div ref={bar} className="reading-progress" aria-hidden="true" />;
}

function RememberPythonLesson() {
  const { pathname } = useLocation();
  const { siteConfig: { baseUrl } } = useDocusaurusContext();
  useEffect(() => {
    if (!pathname.startsWith(baseUrl)) return;
    const lesson = pathname.slice(baseUrl.length - 1);
    if (!isPythonLesson(lesson)) return;
    try {
      window.localStorage.setItem(pythonResumeKey, lesson);
    } catch {
      // Reading still works when browser storage is unavailable.
    }
  }, [pathname, baseUrl]);
  return null;
}

function QAWidget() {
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(initQAWidget, 50);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return null;
}

function SidebarAccordion() {
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => enforceSingleOpen('route'), 150);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const toggle = (e.target as HTMLElement).closest<HTMLElement>(
        '.menu__list-item-collapsible > .menu__link'
      );
      if (!toggle) return;
      setTimeout(() => enforceSingleOpen('click', toggle), 0);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}

function initQAWidget() {
  document.querySelectorAll<HTMLDetailsElement>('.tp-qa-card').forEach((card) => {
    const qid = card.dataset.qid;
    if (!qid) return;

    const saved = loadState(qid);
    if (saved.reviewed) card.classList.add('tp-reviewed');
    if (saved.bookmarked) card.classList.add('tp-bookmarked');

    const markBtn = card.querySelector<HTMLButtonElement>('.tp-qa-mark-btn');
    if (markBtn) {
      markBtn.onclick = (e) => {
        e.preventDefault();
        card.classList.toggle('tp-reviewed');
        saveState(qid, { reviewed: card.classList.contains('tp-reviewed') });
      };
    }

    const bookmarkBtn = card.querySelector<HTMLButtonElement>('.tp-qa-bookmark-btn');
    if (bookmarkBtn) {
      bookmarkBtn.onclick = (e) => {
        e.preventDefault();
        card.classList.toggle('tp-bookmarked');
        saveState(qid, { bookmarked: card.classList.contains('tp-bookmarked') });
      };
    }
  });
}

function topLevelItem(elm: HTMLElement): HTMLLIElement | null {
  const li = elm.closest<HTMLLIElement>('nav.menu > ul.menu__list > li');
  return li;
}

function collapseItem(li: HTMLLIElement): void {
  const toggle = li.querySelector<HTMLElement>(':scope > .menu__list-item-collapsible > .menu__link');
  if (toggle && toggle.getAttribute('aria-expanded') === 'true') {
    (toggle as HTMLButtonElement).click();
  }
}

function enforceSingleOpen(mode: 'route' | 'click', source?: HTMLElement): void {
  if (mode === 'click' && source) {
    const keep = topLevelItem(source);
    if (!keep) return;
    document.querySelectorAll('nav.menu > ul.menu__list').forEach((rootList) => {
      Array.from(rootList.children as HTMLCollectionOf<HTMLLIElement>)
        .filter((li) => li !== keep)
        .forEach(collapseItem);
    });
    return;
  }

  document.querySelectorAll('nav.menu > ul.menu__list').forEach((rootList) => {
    Array.from(rootList.children as HTMLCollectionOf<HTMLLIElement>).forEach((li) => {
      const hasActive = !!li.querySelector(':scope .menu__link--active');
      if (!hasActive) collapseItem(li);
    });
  });
}

interface QASaveState {
  reviewed?: boolean;
  bookmarked?: boolean;
}

function loadState(qid: string): QASaveState {
  try {
    const data = localStorage.getItem(`tp-qa-${qid}`);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

function saveState(qid: string, state: QASaveState) {
  try {
    const current = loadState(qid);
    localStorage.setItem(`tp-qa-${qid}`, JSON.stringify({ ...current, ...state }));
  } catch {
  }
}

export default function Root({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <>
      <QAWidget />
      <SidebarAccordion />
      <RememberPythonLesson />
      <ReadingProgress />
      {children}
    </>
  );
}
