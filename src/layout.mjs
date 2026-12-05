import { escapeHtml, excerptFromHtml } from './lib/utils.mjs';
import {
  formatJalaliDate,
  toIsoDate,
  toJalali,
  toPersianDigits,
} from './lib/dates.mjs';

const SITE_NAME = 'Mohammad Hesam';
const EMAIL = 'SMHO11@protonmail.com';
const BLOG_BASE = '/blog';

function readingMinutes(html) {
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;
  return Math.max(1, Math.round(words / 180));
}

function tagsMarkup(tags, listClass, itemClass) {
  if (!tags.length) return '';
  const items = tags
    .map((tag) => `<li><span class="${itemClass}">${escapeHtml(tag)}</span></li>`)
    .join('');
  return `<ul class="tag-list ${listClass}" aria-label="برچسب‌های نوشته">${items}</ul>`;
}

/**
 * The profile masthead and footer, shared by every page of the unified site.
 * Only the blog link gets an aria-current state while on a blog page.
 */
function masthead() {
  const blogLink = `${BLOG_BASE}/`;

  return `  <a class="skip-link" href="#main-content">Skip to content</a>

  <header class="masthead" id="top">
    <div class="container masthead__inner">
      <a class="brand" href="/" aria-label="Mohammad Hesam — home">
        <span class="brand__mark" aria-hidden="true">MH</span>
        <span class="brand__text">
          <span class="brand__name">Mohammad Hesam</span>
          <span class="brand__tag">Backend developer</span>
        </span>
      </a>

      <div class="masthead__tools">
        <nav class="nav" aria-label="Primary">
          <a class="nav-link" href="/#about">About</a>
          <a class="nav-link" href="/#stack">Stack</a>
          <a class="nav-link" href="/#projects">Projects</a>
          <a class="nav-link" href="/#github">GitHub</a>
          <a class="nav-link" href="/#contact">Contact</a>
        </nav>

        <a class="masthead__blog" href="${blogLink}" aria-label="وبلاگ من" aria-current="page" dir="rtl" lang="fa">
          <svg class="masthead__blog-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 4h13v16H6a2 2 0 0 1-2-2Z"></path>
            <path d="M17 8h3v10a2 2 0 0 1-2 2h-1"></path>
            <path d="M7 8h7M7 12h7M7 16h4"></path>
          </svg>
          <span class="masthead__blog-label">وبلاگ من</span>
        </a>

        <button class="theme-toggle" id="themeToggle" type="button" aria-label="Switch to light mode"
          title="Switch to light mode">
          <svg class="theme-toggle__icon theme-toggle__icon--sun" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2"></circle>
            <path
              d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6">
            </path>
          </svg>
          <svg class="theme-toggle__icon theme-toggle__icon--moon" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.4 14.2A8.5 8.5 0 0 1 9.8 3.6 8.5 8.5 0 1 0 20.4 14.2Z"></path>
          </svg>
        </button>

        <button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="navPanel"
          aria-label="Open menu">
          <span class="nav-toggle__label" id="navToggleLabel">Menu</span>
          <span class="nav-toggle__icon" aria-hidden="true">
            <span></span>
            <span></span>
          </span>
        </button>
      </div>
    </div>

    <div class="nav-panel" id="navPanel">
      <nav class="container nav-panel__inner" aria-label="Mobile">
        <a class="nav-panel__link" href="/#about"><span aria-hidden="true">01</span>About</a>
        <a class="nav-panel__link" href="/#stack"><span aria-hidden="true">02</span>Stack</a>
        <a class="nav-panel__link" href="/#projects"><span aria-hidden="true">03</span>Projects</a>
        <a class="nav-panel__link" href="/#github"><span aria-hidden="true">04</span>GitHub</a>
        <a class="nav-panel__link" href="/#contact"><span aria-hidden="true">05</span>Contact</a>
        <a class="nav-panel__link nav-panel__link--blog" href="${blogLink}" lang="fa" dir="rtl" aria-current="page">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
            stroke-linejoin="round" aria-hidden="true">
            <path d="M4 4h13v16H6a2 2 0 0 1-2-2Z"></path>
            <path d="M17 8h3v10a2 2 0 0 1-2 2h-1"></path>
            <path d="M7 8h7M7 12h7M7 16h4"></path>
          </svg>
          <span>وبلاگ من</span>
        </a>
      </nav>
      <div class="container nav-panel__footer">
        <a class="nav-panel__email" href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>
        <p class="nav-panel__status"><span class="status-dot" aria-hidden="true"></span>Open to collaboration</p>
      </div>
    </div>
  </header>`;
}

function footer(site) {
  const social = site.social || {};
  const github = typeof social.github === 'string' ? social.github.trim() : '';
  const mastodon = typeof social.mastodon === 'string' ? social.mastodon.trim() : '';
  const donate = typeof social.donate === 'string' ? social.donate.trim() : '';
  const email = typeof site.email === 'string' && site.email.trim() ? site.email.trim() : EMAIL;

  const socialLinks = [
    github ? `<li><a href="${escapeHtml(github)}" target="_blank" rel="me noopener">GitHub</a></li>` : '',
    mastodon ? `<li><a href="${escapeHtml(mastodon)}" target="_blank" rel="me noopener noreferrer">Mastodon</a></li>` : '',
    `<li><a href="mailto:${escapeHtml(email)}">Email</a></li>`,
  ].filter(Boolean).join('');

  return `  <footer class="site-footer">
    <div class="container footer__top">
      <div class="footer__brand">
        <p class="footer__name">${SITE_NAME}</p>
        <p class="footer__desc">
          Backend developer working with Go and Python. Interested in Linux, automation,
          DevOps and open source.
        </p>
        <ul class="footer__social" aria-label="Elsewhere">
          ${socialLinks}
        </ul>
      </div>

      <nav class="footer__col" aria-label="Footer navigation">
        <p class="footer__label">Sections</p>
        <ul class="footer__links">
          <li><a href="/#about">About</a></li>
          <li><a href="/#stack">Stack</a></li>
          <li><a href="/#projects">Projects</a></li>
          <li><a href="/#github">GitHub</a></li>
          <li><a href="/#contact">Contact</a></li>
          <li><a href="${BLOG_BASE}/" lang="fa" dir="rtl" aria-current="page">وبلاگ من</a></li>
        </ul>
      </nav>

      <div class="footer__col">
        <p class="footer__label">Contact</p>
        <a class="footer__email" href="mailto:${escapeHtml(email)}" dir="ltr">${escapeHtml(email)}</a>
        <p class="footer__note">Open to collaboration.</p>
        ${donate ? `<a class="footer__support" href="${escapeHtml(donate)}" target="_blank" rel="noopener noreferrer" dir="rtl" lang="fa">حمایت مالی <span aria-hidden="true">←</span></a>` : ''}
      </div>
    </div>

    <div class="container footer__base">
      <p>© <span id="year">2026</span> ${SITE_NAME} · Built with care</p>
      <a class="footer__top-link" href="#top">
        Back to top
        <span aria-hidden="true">↑</span>
      </a>
    </div>
  </footer>`;
}

export function layout({
  site,
  pageTitle,
  description,
  canonical = '',
  ogType = 'website',
  isHome = false,
  extraHead = '',
  content,
}) {
  const canonicalTags = canonical
    ? `  <link rel="canonical" href="${escapeHtml(canonical)}">\n  <meta property="og:url" content="${escapeHtml(canonical)}">\n`
    : '';

  const extraHeadHtml = extraHead ? `${extraHead}\n` : '';

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
${canonicalTags}  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:locale" content="fa_IR">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="theme-color" content="#11140F">

  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/AradVF.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/blog/blog.css">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

  <script>
    (() => {
      const root = document.documentElement;
      const meta = document.querySelector('meta[name="theme-color"]');

      try {
        const stored = localStorage.getItem('theme');
        root.dataset.theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
      } catch {
        root.dataset.theme = 'dark';
      }

      if (meta) {
        meta.setAttribute('content', root.dataset.theme === 'light' ? '#F7F3EA' : '#11140F');
      }
    })();
  </script>

  <noscript>
    <style>
      .reveal {
        opacity: 1 !important;
        transform: none !important;
      }
    </style>
  </noscript>

  <script src="/script.js" defer></script>
${extraHeadHtml}</head>

<body data-page="${isHome ? 'blog-home' : 'blog-post'}">
${masthead()}

  <main id="main-content" dir="rtl" lang="fa">
${content}
  </main>

${footer(site)}
</body>

</html>
`;
}

export function renderHome({ site, posts, siteUrl }) {
  const latest = posts[0] || null;
  const count = toPersianDigits(posts.length);

  const latestAction = latest
    ? `<a class="action action--quiet" href="${BLOG_BASE}/${latest.slugUri}/">تازه‌ترین یادداشت</a>`
    : '';

  let postsSection;

  if (!posts.length) {
    postsSection = '<p class="empty">هنوز نوشته‌ای منتشر نشده است.</p>';
  } else {
    postsSection = posts.map((post, index) => {
      const number = toPersianDigits(String(index + 1).padStart(2, '0'));
      const isLead = index === 0;
      const description = post.description
        ? `<p class="entry__desc">${escapeHtml(post.description)}</p>`
        : '';
      const tags = tagsMarkup(post.tags, 'entry__tags', 'entry__tag');

      return `        <article class="entry${isLead ? ' entry--lead' : ''}">
          <a class="entry__link" href="${BLOG_BASE}/${post.slugUri}/">
            <span class="entry__num" aria-hidden="true">${number}</span>
            <div class="entry__body">
              ${isLead ? '<p class="entry__kicker">تازه‌ترین یادداشت</p>' : ''}
              <h3 class="entry__title">${escapeHtml(post.title)}</h3>
              ${description}
              ${tags}
            </div>
            <time class="entry__date" datetime="${toIsoDate(post.date)}">${formatJalaliDate(post.date)}</time>
          </a>
        </article>`;
    }).join('\n');
  }

  return layout({
    site,
    pageTitle: site.title,
    description: site.description,
    canonical: `${siteUrl}${BLOG_BASE}/`,
    ogType: 'website',
    isHome: true,
    content: `    <section id="about" class="intro" aria-labelledby="intro-title">
      <div class="container intro__grid">
        <div class="intro__main">
          <p class="eyebrow">وبلاگ شخصی</p>
          <h1 id="intro-title" class="intro__title">${escapeHtml(site.title)}</h1>
          <p class="intro__lead">${escapeHtml(site.description)}</p>
          <div class="intro__actions">
            <a class="action" href="#posts">فهرست نوشته‌ها <span class="action__arrow" aria-hidden="true">←</span></a>
            ${latestAction}
          </div>
        </div>
        <aside class="intro__aside" aria-label="درباره‌ی این دفتر">
          <p class="aside__label">درباره‌ی این دفتر</p>
          <p class="aside__text">
            اینجا یادداشت‌هایی از مسیر یادگیری، تجربه‌های کار با ابزارها و
            چیزهایی که هر روز یاد می‌گیرم منتشر می‌شود؛ بیشتر درباره‌ی
            برنامه‌نویسی، گیت، لینوکس و ساختن چیزهای کوچک.
          </p>
          <a class="aside__link" href="mailto:${escapeHtml(site.email)}">برای گفت‌وگو بنویسید</a>
        </aside>
      </div>
    </section>

    <section id="posts" class="index" aria-labelledby="index-title">
      <div class="container">
        <div class="index__head">
          <h2 id="index-title" class="index__title">نوشته‌ها</h2>
          <p class="index__meta">${count} یادداشت <span aria-hidden="true">·</span> از تازه به قدیم</p>
        </div>

        <div class="index__list">
${postsSection}
        </div>
      </div>
    </section>`,
  });
}

export function renderPost({ site, post, siteUrl, prev, next }) {
  const url = `${siteUrl}${BLOG_BASE}/${post.slugUri}/`;
  const description = post.description || excerptFromHtml(post.html);
  const minutes = toPersianDigits(readingMinutes(post.html));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    datePublished: toIsoDate(post.date),
    inLanguage: 'fa-IR',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
  };

  const extraHead = [
    `  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
    post.tags.length ? `  <meta property="article:tag" content="${post.tags.join(', ')}">` : '',
  ].filter(Boolean).join('\n');

  const tags = tagsMarkup(post.tags, 'article__tags', 'tag');

  const prevLink = prev
    ? `<a class="pager__link pager__link--prev" href="${BLOG_BASE}/${prev.slugUri}/">
            <span class="pager__label">نوشته‌ی قبلی</span>
            <span class="pager__title">${escapeHtml(prev.title)}</span>
          </a>`
    : '';
  const nextLink = next
    ? `<a class="pager__link pager__link--next" href="${BLOG_BASE}/${next.slugUri}/">
            <span class="pager__label">نوشته‌ی بعدی</span>
            <span class="pager__title">${escapeHtml(next.title)}</span>
          </a>`
    : '';
  const pagerMarkup = prevLink || nextLink
    ? `<nav class="pager" aria-label="نوشته‌های قبلی و بعدی">
          ${prevLink}
          ${nextLink}
        </nav>`
    : '';

  return layout({
    site,
    pageTitle: `${post.title} — ${site.title}`,
    description,
    canonical: url,
    ogType: 'article',
    isHome: false,
    extraHead,
    content: `    <div class="container">
      <article class="article" aria-labelledby="post-title">
        <nav class="article__back" aria-label="بازگشت">
          <a href="${BLOG_BASE}/"><span class="article__back-arrow" aria-hidden="true">→</span> فهرست نوشته‌ها</a>
        </nav>

        <header class="article__header">
          <p class="article__kicker">
            <span class="article__kind">یادداشت</span>
            <span class="article__kicker-sep" aria-hidden="true">/</span>
            <span>${minutes} دقیقه مطالعه</span>
          </p>
          <h1 id="post-title" class="article__title">${escapeHtml(post.title)}</h1>
          <p class="article__lead">${escapeHtml(description)}</p>
          <div class="article__meta">
            <time datetime="${toIsoDate(post.date)}">${formatJalaliDate(post.date)}</time>
            ${tags}
          </div>
        </header>

        <div class="prose">
${post.html}
        </div>

        <footer class="article__footer">
          <p class="endmark">پایان یادداشت</p>
          ${pagerMarkup}
        </footer>
      </article>
    </div>`,
  });
}

export function renderNotFound({ site }) {
  return layout({
    site,
    pageTitle: `صفحه پیدا نشد — ${site.title}`,
    description: 'صفحه‌ای که دنبالش بودید در این وبلاگ وجود ندارد.',
    isHome: false,
    extraHead: '  <meta name="robots" content="noindex">',
    content: `    <div class="container">
      <section class="error" aria-labelledby="error-title">
        <p class="error__code" aria-hidden="true">۴۰۴</p>
        <h1 id="error-title" class="error__title">صفحه پیدا نشد</h1>
        <p class="error__text">
          نشانی‌ای که دنبالش بودید وجود ندارد یا جابه‌جا شده است.
        </p>
        <a class="action" href="${BLOG_BASE}/">بازگشت به فهرست نوشته‌ها <span class="action__arrow" aria-hidden="true">←</span></a>
      </section>
    </div>`,
  });
}
