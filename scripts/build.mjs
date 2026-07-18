import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const assetSource = path.join(root, 'src', 'assets');
const pilotUrl = 'https://calendly.com/hoyack?utm_source=scrapetoken&amp;utm_medium=lp&amp;utm_campaign=wave2';

const page = ({ title, description, canonical, body, robots = 'index,follow' }) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="ScrapeToken">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="https://scrapetoken.com/assets/og.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="https://scrapetoken.com/assets/og.png">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  <script src="/assets/app.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="nav-shell">
      <a class="brand" href="/" aria-label="ScrapeToken home">
        <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 7h9v7h8V7h9v18h-9v-7h-8v7H3z"/></svg>
        <span>ScrapeToken</span>
      </a>
      <button class="nav-toggle" type="button" data-nav-toggle aria-expanded="false" aria-controls="primary-navigation">
        <span class="sr-only">Toggle navigation</span><span></span><span></span>
      </button>
      <nav id="primary-navigation" class="nav-menu" data-nav-menu aria-label="Primary navigation">
        <a href="/how-it-works/">How it works</a>
        <a href="/use-cases/">Use cases</a>
        <a href="/about/">About</a>
        <a class="button button-small" href="/waitlist/">Join the waitlist</a>
      </nav>
    </div>
  </header>
  <main id="main">${body}</main>
  <footer class="site-footer">
    <div class="footer-grid">
      <div>
        <a class="brand brand-footer" href="/">ScrapeToken</a>
        <p>© 2026 Hoyack. All rights reserved.</p>
        <p>ScrapeToken is a Hoyack portfolio property. Built &amp; operated by Hoyack.</p>
        <p>Not affiliated with any cryptocurrency.</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href="/privacy/">Privacy</a>
        <a href="/terms/">Terms</a>
        <a href="mailto:hello@hoyack.com?subject=ScrapeToken%20inquiry">Contact</a>
        <a href="/disclosure/">Disclosure</a>
        <a href="/corrections/">Corrections</a>
      </nav>
    </div>
  </footer>
</body>
</html>
`;

const pages = [
  {
    file: 'index.html',
    title: 'ScrapeToken | Data-to-Workflow Automation',
    description: 'Turn messy web and vendor data into reliable workflows. A Hoyack portfolio concept.',
    canonical: 'https://scrapetoken.com/',
    body: `
      <section class="hero section-shell">
        <div class="hero-copy">
          <p class="eyebrow">Data → workflow automation · Hoyack portfolio</p>
          <h1>From messy sources to systems that move work</h1>
          <p class="lede">ScrapeToken is Hoyack's name for extracting structured signal from brittle websites, portals, and documents — then wiring it into workflows your team already runs.</p>
          <div class="button-row">
            <a class="button" href="/waitlist/">Join the waitlist</a>
            <a class="button button-ghost" href="${pilotUrl}">Talk to us about a pilot</a>
          </div>
          <p class="microcopy">Permissioned sources. Auditable outputs. Human review where accuracy matters.</p>
        </div>
        <div class="hero-visual">
          <picture>
            <source srcset="/assets/hero.webp" type="image/webp">
            <img src="/assets/hero.png" alt="" width="1536" height="1024" loading="eager" decoding="async">
          </picture>
        </div>
        <div class="pipeline-card" role="img" aria-label="ScrapeToken data pipeline illustration">
          <div class="pipeline-header"><span>WORKFLOW / 014</span><span class="status"><i></i>READY</span></div>
          <ol class="pipeline">
            <li><span>01</span><div><strong>Capture</strong><small>Portal · PDF · API</small></div></li>
            <li><span>02</span><div><strong>Validate</strong><small>Policy · schema · review</small></div></li>
            <li><span>03</span><div><strong>Tokenize</strong><small>Auditable data unit</small></div></li>
            <li><span>04</span><div><strong>Route</strong><small>CRM · ERP · queue</small></div></li>
          </ol>
          <div class="pipeline-output"><span>OUTPUT</span><code>{ status: "workflow-ready" }</code></div>
        </div>
      </section>
      <section class="problem-section">
        <div class="section-shell narrow">
          <p class="section-label">THE COPY-PASTE TAX</p>
          <h2>Critical data lives where workflows cannot reach it.</h2>
          <p>Teams re-key information from logins, PDFs, and vendor interfaces into spreadsheets, ERPs, and bid tools. Fragile scripts turn those manual gaps into untrusted automation inputs.</p>
          <div class="problem-grid">
            <article><span>01</span><h3>Sources change</h3><p>Pages move. Documents drift. One brittle selector quietly breaks the chain.</p></article>
            <article><span>02</span><h3>Data arrives dirty</h3><p>Unstructured inputs create duplicates, gaps, and expensive downstream cleanup.</p></article>
            <article><span>03</span><h3>Trust disappears</h3><p>Without provenance and review, operators cannot rely on automated handoffs.</p></article>
          </div>
        </div>
      </section>
      <section class="definition-section section-shell narrow">
        <div class="definition-index">TOKEN / DEFINITION</div>
        <div>
          <h2>Structured signal with a receipt.</h2>
          <p>A <strong>token</strong> is a discrete, schema&#39;d, auditable unit of extracted data ready for a workflow handoff — not a cryptocurrency and not tokenomics.</p>
          <a class="text-link" href="/how-it-works/">See the complete handoff model →</a>
        </div>
      </section>
      <section class="capabilities section-shell narrow">
        <p class="section-label">BUILD TOWARD</p>
        <h2>Reliable inputs for the systems your team already runs.</h2>
        <div class="capability-grid">
          <article><div class="icon-box">EX</div><h3>Resilient extraction</h3><p>Browser, API, and document capture for only sources you may lawfully access.</p></article>
          <article><div class="icon-box">SC</div><h3>Schema’d outputs</h3><p>Normalize fields, attach provenance, and flag exceptions before handoff.</p></article>
          <article><div class="icon-box">HI</div><h3>Human in the loop</h3><p>Route uncertain or consequential records to people before they move work.</p></article>
          <article><div class="icon-box">WF</div><h3>Workflow routing</h3><p>Send trusted units into CRM, ERP, SharePoint, custom queues, or Service Orchard–style skill pipelines.</p></article>
        </div>
      </section>
      <section class="boundary-section">
        <div class="section-shell narrow boundary-grid">
          <div><p class="section-label">CLEAR BOUNDARIES</p><h2>Permissioned automation, not unrestricted scraping.</h2></div>
          <div><p>We design around customer-authorized sources, source policy, rate limits, and review. We do not bypass authentication, CAPTCHAs, paywalls, or source terms.</p><a class="text-link light" href="/disclosure/">Read our operating disclosure →</a></div>
        </div>
      </section>
      <section class="final-cta section-shell narrow">
        <p class="section-label">EARLY ACCESS</p>
        <h2>Tell us where the copy-paste tax lives.</h2>
        <p>Join the waitlist for product updates, or book a pilot conversation when you have a live workflow in mind.</p>
        <div class="button-row centered"><a class="button" href="/waitlist/">Join the waitlist</a><a class="button button-ghost" href="${pilotUrl}">Talk to us about a pilot</a></div>
      </section>`
  },
  {
    file: 'how-it-works/index.html',
    title: 'How ScrapeToken Works | Permissioned Data Handoffs',
    description: 'Capture, validate, structure, and route permissioned data into the workflows your team already uses.',
    canonical: 'https://scrapetoken.com/how-it-works/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">HOW IT WORKS</p><h1>Build a governed bridge from source to workflow.</h1><p class="lede">ScrapeToken turns accessible source material into structured units with provenance, policy, and a clear destination.</p></section>
      <section class="steps section-shell narrow">
        <article><span>01 / CAPTURE</span><h2>Connect the source</h2><p>Define the browser, API, or document source the customer may lawfully access. Record access boundaries before extraction begins.</p></article>
        <article><span>02 / VALIDATE</span><h2>Check before handoff</h2><p>Validate required fields, formats, source policy, freshness, and confidence. Send uncertain records to a person.</p></article>
        <article><span>03 / TOKENIZE</span><h2>Create an auditable unit</h2><p>Package normalized fields with source, timestamp, schema version, and review state. That discrete record is the token.</p></article>
        <article><span>04 / ROUTE</span><h2>Move the work</h2><p>Deliver approved tokens into a CRM, ERP, SharePoint library, custom queue, or an operational skill pipeline.</p></article>
      </section>
      <section class="boundary-section"><div class="section-shell narrow boundary-grid"><div><p class="section-label">DESIGN PRINCIPLE</p><h2>Automation should increase accountability.</h2></div><div><p>Every handoff should answer: where did this record come from, which policy governed it, what changed, and who reviewed exceptions?</p><a class="text-link light" href="/waitlist/">Bring us your workflow →</a></div></div></section>`
  },
  {
    file: 'use-cases/index.html',
    title: 'ScrapeToken Use Cases | Data Ready for Workflows',
    description: 'Explore permissioned data-to-workflow use cases for operations, RevOps, and data teams.',
    canonical: 'https://scrapetoken.com/use-cases/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">USE CASES</p><h1>Start with the handoff that keeps stealing operator time.</h1><p class="lede">The strongest use cases have a lawful source, a repeatable schema, a clear owner, and a workflow waiting on the other side.</p></section>
      <section class="use-case-grid section-shell narrow">
        <article><span>01</span><h2>Vendor portal intake</h2><p>Capture customer-authorized order, shipment, or inventory records and route normalized exceptions into an operations queue.</p><small>Portal → schema → ERP queue</small></article>
        <article><span>02</span><h2>Document extraction</h2><p>Turn permissioned PDFs and operational documents into validated fields with source references and review steps.</p><small>Document → review → SharePoint</small></article>
        <article><span>03</span><h2>Catalog and price watch</h2><p>Monitor public or licensed catalog data, identify meaningful changes, and hand approved updates to merchandising systems.</p><small>Public data → change set → catalog</small></article>
        <article><span>04</span><h2>Public-web monitoring</h2><p>Track authorized public sources for operational signals without claiming access behind authentication, paywalls, or technical controls.</p><small>Public source → evidence → alert</small></article>
      </section>
      <section class="final-cta section-shell narrow"><p class="section-label">FIT CHECK</p><h2>Have a source and a destination?</h2><p>Tell us what data your workflow is waiting for. We will follow up if the operating boundaries and product direction fit.</p><div class="button-row centered"><a class="button" href="/waitlist/">Join the waitlist</a><a class="button button-ghost" href="${pilotUrl}">Talk to us about a pilot</a></div></section>`
  },
  {
    file: 'about/index.html',
    title: 'About ScrapeToken | A Hoyack Portfolio Concept',
    description: 'ScrapeToken is a Hoyack portfolio concept for permissioned data-to-workflow automation.',
    canonical: 'https://scrapetoken.com/about/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">ABOUT SCRAPETOKEN</p><h1>A sharper interface between messy data and operational work.</h1><p class="lede">ScrapeToken is a Hoyack portfolio concept exploring permissioned extraction, structured outputs, and governed workflow handoffs.</p></section>
      <section class="prose section-shell narrow"><h2>Why this exists</h2><p>Operations teams often know exactly which repetitive data handoff slows them down. The source is visible. The destination is known. What is missing is a reliable, auditable bridge between them.</p><p>ScrapeToken names the unit that crosses that bridge: a schema’d record carrying enough provenance and policy context to be trusted by people and systems.</p><h2>Portfolio fit</h2><p>The concept is adjacent to Service Orchard–style operational skill pipelines, with Hoyack delivery for custom integration work. It is not a staffing product, a cryptocurrency, or a promise of unrestricted scraping.</p><h2>Current stage</h2><p>This site is a waitlist and pilot-interest surface. Capabilities described here are the direction we are building toward, not a claim that a self-service product is generally available today.</p></section>`
  },
  {
    file: 'waitlist/index.html',
    title: 'Join the ScrapeToken Waitlist',
    description: 'Tell Hoyack which permissioned data sources you need connected to your workflows.',
    canonical: 'https://scrapetoken.com/waitlist/',
    body: `<section class="page-hero section-shell narrow form-intro"><p class="eyebrow">JOIN THE WAITLIST</p><h1>Tell us what sources you need automated.</h1><p class="lede">We’ll follow up if there’s a fit. Do not include credentials, secrets, regulated data, or confidential source content.</p></section>
      <section class="form-shell section-shell narrow">
        <form name="scrapetoken-waitlist" method="POST" action="/waitlist/thanks/" data-netlify="true" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="scrapetoken-waitlist">
          <input type="hidden" name="source" value="scrapetoken">
          <input type="hidden" name="offer" value="service-orchard-adjacent">
          <p class="honeypot"><label>Do not fill this out <input id="bot-field" name="bot-field" type="text" tabindex="-1" autocomplete="off"></label></p>
          <div class="form-grid">
            <label>Name<input id="name" name="name" type="text" autocomplete="name" required maxlength="120"></label>
            <label>Work email<input id="email" name="email" type="email" autocomplete="email" required maxlength="254"></label>
            <label>Company<input id="company" name="company" type="text" autocomplete="organization" required maxlength="160"></label>
            <label>Sources needed<textarea id="sources-needed" name="sources-needed" rows="5" required maxlength="2000" placeholder="Vendor portals, customer-authorized documents, public catalogs…"></textarea></label>
            <label>Volume <span>(optional)</span><input id="volume" name="volume" type="text" maxlength="120" placeholder="Records per day, week, or month"></label>
          </div>
          <label class="consent"><input id="privacy-consent" name="privacy-consent" type="checkbox" value="yes" required><span>I consent to Hoyack using this information to respond to my request. See the <a href="/privacy/">privacy notice</a>.</span></label>
          <button class="button" type="submit">Join the waitlist</button>
          <p class="microcopy">Tell us what sources you need automated. We’ll follow up if there’s a fit.</p>
        </form>
        <aside><p class="section-label">WHAT HAPPENS NEXT</p><ol><li><span>01</span>We review the source, access boundaries, and intended workflow.</li><li><span>02</span>If there is a fit, a Hoyack teammate contacts you.</li><li><span>03</span>Commercial pilot interest can move to a scoped conversation.</li></ol><a class="text-link" href="${pilotUrl}">Talk to us about a pilot →</a></aside>
      </section>`
  },
  {
    file: 'waitlist/thanks/index.html',
    title: 'Thank You | ScrapeToken',
    description: 'Your ScrapeToken waitlist request has been received.',
    canonical: 'https://scrapetoken.com/waitlist/thanks/',
    robots: 'noindex,follow',
    body: `<section class="status-page section-shell narrow"><p class="eyebrow">REQUEST RECEIVED</p><h1>Thanks — a Hoyack teammate will follow up within one business day.</h1><p>We will review the workflow context you shared. Never send credentials, secrets, regulated data, or confidential source content by email.</p><div class="button-row"><a class="button" href="/">Return home</a><a class="button button-ghost" href="/how-it-works/">How it works</a></div></section>`
  },
  {
    file: 'privacy/index.html',
    title: 'Privacy Notice | ScrapeToken',
    description: 'How Hoyack handles information submitted through the ScrapeToken waitlist.',
    canonical: 'https://scrapetoken.com/privacy/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">PRIVACY</p><h1>ScrapeToken privacy notice</h1><p class="lede">This notice describes the information Hoyack receives through this site and how it is used.</p></section><section class="prose section-shell narrow"><p class="updated">Effective July 12, 2026</p><h2>Information you provide</h2><p>The waitlist asks for your name, work email, company, sources needed, optional volume, and consent. Please do not submit credentials, secrets, regulated data, or confidential source content.</p><h2>How we use it</h2><p>Hoyack uses submitted information to evaluate product fit, respond to your request, operate the waitlist, prevent abuse, and understand interest in ScrapeToken. We do not sell submitted personal information.</p><h2>Service providers</h2><p>The site is prepared for Netlify hosting and form processing. Hoyack may route qualified requests into its customer relationship tools. Those providers process data on Hoyack’s behalf under their own security and privacy terms.</p><h2>Analytics</h2><p>On the production domain, this site may load a lightweight Plausible pageview script. It is configured without advertising trackers or cross-site profiling.</p><h2>Retention and requests</h2><p>We retain waitlist information while it is relevant to the request and our legitimate business records. To request access, correction, or deletion, email <a href="mailto:hello@hoyack.com?subject=ScrapeToken%20privacy">hello@hoyack.com</a>.</p></section>`
  },
  {
    file: 'terms/index.html',
    title: 'Site Terms | ScrapeToken',
    description: 'Terms governing use of the ScrapeToken concept site and waitlist.',
    canonical: 'https://scrapetoken.com/terms/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">TERMS</p><h1>ScrapeToken site terms</h1><p class="lede">These terms apply to this concept site and waitlist. A pilot or paid engagement requires a separate written agreement.</p></section><section class="prose section-shell narrow"><p class="updated">Effective July 12, 2026</p><h2>Concept-stage information</h2><p>ScrapeToken is a Hoyack portfolio concept. Descriptions of future capabilities are directional and may change. This site does not guarantee product availability, performance, or acceptance into a pilot.</p><h2>Acceptable use</h2><p>Do not use the site or any future service to obtain data without authorization, violate law or source terms, bypass authentication or technical controls, interfere with systems, or submit malicious content.</p><h2>Intellectual property</h2><p>Site content, design, and the ScrapeToken name are provided by Hoyack unless otherwise noted. You may not misrepresent affiliation, copy the site for commercial use, or remove notices.</p><h2>No professional advice</h2><p>Site content is general information, not legal, compliance, or security advice. You remain responsible for source rights, notices, retention, and workflow decisions.</p><h2>Contact</h2><p>Questions about these terms can be sent to <a href="mailto:hello@hoyack.com?subject=ScrapeToken%20terms">hello@hoyack.com</a>.</p></section>`
  },
  {
    file: 'disclosure/index.html',
    title: 'Operating Disclosure | ScrapeToken',
    description: 'ScrapeToken operating boundaries for permissioned data extraction and workflow handoffs.',
    canonical: 'https://scrapetoken.com/disclosure/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">DISCLOSURE</p><h1>Clear boundaries before any data moves.</h1><p class="lede">The ScrapeToken concept is designed for permissioned sources and accountable handoffs. It is not an unrestricted scraping service.</p></section><section class="prose section-shell narrow"><h2>Source rights come first</h2><p>Customers are responsible for identifying sources they may lawfully access and for applicable contracts, notices, permissions, and retention rules. Technical accessibility alone does not establish a right to collect or reuse data.</p><h2>Controls we do not promise to bypass</h2><p>We do not claim to circumvent authentication, CAPTCHAs, paywalls, rate limits, robots directives, or source terms. A pilot may be declined when access rights or operating boundaries are unclear.</p><h2>Human review remains available</h2><p>Structured output is not automatically correct. Consequential, ambiguous, or low-confidence records should be reviewed by a responsible person before they trigger work.</p><h2>Product status and affiliation</h2><p>ScrapeToken is a Hoyack portfolio concept adjacent to operational data and workflow delivery. It is not affiliated with cryptocurrency, token trading, staffing, or any source systems mentioned as examples.</p></section>`
  },
  {
    file: 'corrections/index.html',
    title: 'Corrections Policy | ScrapeToken',
    description: 'How to report an error or unclear claim on the ScrapeToken site.',
    canonical: 'https://scrapetoken.com/corrections/',
    body: `<section class="page-hero section-shell narrow"><p class="eyebrow">CORRECTIONS</p><h1>Point out what is wrong. We will make it clear.</h1><p class="lede">ScrapeToken is concept-stage. Accurate boundaries matter more than polished ambiguity.</p></section><section class="prose section-shell narrow"><h2>Report an issue</h2><p>Email <a href="mailto:hello@hoyack.com?subject=ScrapeToken%20correction">hello@hoyack.com</a> with the page URL, the statement at issue, and supporting context.</p><h2>How we respond</h2><p>Hoyack reviews material reports, corrects confirmed errors, and updates unclear capability or policy language when it could mislead a reasonable reader.</p><h2>What this policy covers</h2><p>This process covers public content on scrapetoken.com. Privacy requests should use the contact in our <a href="/privacy/">privacy notice</a>. Commercial scope disputes are governed by the applicable written agreement.</p></section>`
  },
  {
    file: '404.html',
    title: 'Page Not Found | ScrapeToken',
    description: 'The requested ScrapeToken page could not be found.',
    canonical: 'https://scrapetoken.com/404.html',
    robots: 'noindex,follow',
    body: `<section class="status-page section-shell narrow"><p class="eyebrow">ERROR / 404</p><h1>This route does not carry a token.</h1><p>The page may have moved, or the address may be incorrect. Return to the homepage or inspect how the workflow is designed.</p><div class="button-row"><a class="button" href="/">Return home</a><a class="button button-ghost" href="/how-it-works/">How it works</a></div></section>`
  }
];

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(assetSource, path.join(dist, 'assets'), { recursive: true });

for (const item of pages) {
  const target = path.join(dist, item.file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, page(item), 'utf8');
}

const indexed = pages.filter(({ robots }) => robots !== 'noindex,follow' && !robots).map(({ canonical }) => canonical);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(path.join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: https://scrapetoken.com/sitemap.xml\n', 'utf8');
await writeFile(path.join(dist, '_redirects'), '# Netlify serves directory index files and the root 404.html automatically.\n', 'utf8');

const requiredAssets = ['styles.css', 'app.js', 'favicon.svg', 'social-card.png', 'hero.png', 'hero.webp', 'og.png', 'og.webp'];
for (const asset of requiredAssets) await readFile(path.join(dist, 'assets', asset));
console.log(`Built ${pages.length} HTML routes into dist/.`);
