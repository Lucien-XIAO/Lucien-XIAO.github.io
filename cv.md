---
layout: page
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
title: Curriculum Vitae
---

<div class="cv-page cv-document">
  <header class="cv-document-header">
    <p class="cv-kicker">Curriculum Vitae</p>
    <h1>Education & Academic Background</h1>
    <p class="cv-lede">A concise record of my academic training and doctoral path.</p>
    <p class="cv-actions">
      <a class="ui-btn ui-btn-primary" href="/cv/Yuguang-XIAO-CV.pdf" download="Yuguang-XIAO-CV.pdf"><i class="fa-solid fa-file-arrow-down" aria-hidden="true"></i><span data-i18n="cv.download_pdf">Download PDF</span></a>
    </p>
    <div class="cv-profile-line" aria-label="Academic profile" data-i18n-aria-label="cv.academic_profile">
      <span>LAMA (UMR 8050) · Université Gustave Eiffel · Université Paris-Est Créteil</span>
      <span>Probability & Mathematical Statistical Mechanics</span>
    </div>
    <div class="cv-profile-line">
      <span><i class="fa-brands fa-orcid cv-orcid-icon" aria-hidden="true"></i> ORCID <a href="{{ site.data.profile.orcid_url }}" target="_blank" rel="me noopener noreferrer">{{ site.data.profile.orcid_id }}</a></span>
    </div>
    <div class="cv-profile-line">
      <span data-i18n-html="cv.born">Born 15 February 2001, <a href="https://fr.wikipedia.org/wiki/Wuhan" target="_blank" rel="noopener noreferrer">Wuhan</a>, China</span>
    </div>
    <figure class="cv-birth-map">
      {% include wuhan-map.svg %}
      <figcaption data-i18n="cv.born_map">Wuhan, where I was born, in central China</figcaption>
    </figure>
  </header>

  <style>
    /* Locator map under the birth line: an outline of China with Wuhan marked.
       Colours come from the site variables, so it follows light and dark. */
    body.theme-claude .cv-birth-map { margin: 20px 0 0; max-width: 380px; }
    body.theme-claude .cv-birth-map .cn-map-svg {
      background: var(--site-surface);
      border: 1px solid var(--site-border);
      border-radius: var(--site-radius-lg);
      display: block;
      height: auto;
      width: 100%;
    }
    body.theme-claude .cv-birth-map .cn-land {
      fill: color-mix(in srgb, var(--site-accent) 12%, var(--site-surface));
      stroke: var(--site-accent-line);
      stroke-linejoin: round;
      stroke-width: 2.2;
    }
    body.theme-claude .cv-birth-map .cn-ref-dot { fill: var(--site-muted); opacity: 0.55; }
    body.theme-claude .cv-birth-map .cn-ref-label {
      fill: var(--site-muted);
      font-family: var(--site-font-text);
      font-size: 31px;
      font-weight: 500;
    }
    body.theme-claude .cv-birth-map .cn-wuhan-halo { fill: var(--site-accent); opacity: 0.18; }
    body.theme-claude .cv-birth-map .cn-wuhan-dot {
      fill: var(--site-accent);
      stroke: var(--site-surface);
      stroke-width: 4;
    }
    body.theme-claude .cv-birth-map .cn-wuhan-label {
      fill: var(--site-text);
      font-family: var(--site-font-display);
      font-size: 42px;
      font-weight: 600;
    }
    body.theme-claude .cv-birth-map figcaption {
      color: var(--site-muted);
      font-size: 12.5px;
      margin-top: 8px;
    }
  </style>

  <!-- In France the PhD is also a salaried job (contrat doctoral), so it is listed here as well as under Education. -->
  <section class="cv-document-section">
    <h2 data-i18n="home.employment.title">Employment</h2>
    <div class="cv-entry-list">
      <article class="cv-entry">
        <time datetime="2026" data-i18n="cv.doctoral.period">2026–Present</time>
        <div class="cv-entry-content">
          <h3><span data-i18n="home.hero.badge.role">Doctoral researcher</span> <span class="cv-status" data-i18n="cv.employment.status">Current</span></h3>
          <p class="cv-institution">
            <img class="cv-school-logo cv-school-logo-uge" src="/assets/img/uge-mark.svg" width="24" height="24" alt="" loading="lazy" decoding="async">
            <span data-i18n="cv.doctoral.institution">Université Gustave Eiffel, Champs-sur-Marne</span>
          </p>
          <p data-i18n="cv.employment.contract">Fixed-term doctoral contract (non-permanent position), since October 2026.</p>
          <p data-i18n="cv.employment.lab">Laboratory: LAMA (UMR 8050).</p>
        </div>
      </article>
    </div>
  </section>

  <section class="cv-document-section">
    <h2>Education</h2>
    <div class="cv-entry-list">
      <article class="cv-entry">
        <time datetime="2026" data-i18n="cv.doctoral.period">2026–Present</time>
        <div class="cv-entry-content">
          <h3><span data-i18n="cv.doctoral.degree">PhD in Mathematics · Doctoral researcher</span> <span class="cv-status" data-i18n="cv.doctoral.status">Current</span></h3>
          <p class="cv-institution">
            <img class="cv-school-logo cv-school-logo-uge" src="/assets/img/uge-mark.svg" width="24" height="24" alt="" loading="lazy" decoding="async">
            <span data-i18n="cv.doctoral.institution">Université Gustave Eiffel, Champs-sur-Marne</span>
          </p>
          <p data-i18n="cv.doctoral.unit">Research unit: LAMA (UMR 8050, Université Gustave Eiffel & Université Paris-Est Créteil).</p>
          <p data-i18n-html="cv.doctoral.project">Doctoral project: <strong><em>Modèles d’Interfaces en Mécanique Statistique Mathématique</em></strong>.</p>
          <p data-i18n="cv.doctoral.supervisors_plain">Supervisor: Arnaud LE NY (LAMA, Université Paris-Est Créteil). Co-supervisor: Pierre MONMARCHÉ (LAMA, Université Gustave Eiffel).</p>        </div>
      </article>

      <article class="cv-entry">
        <time>2025 – 2026</time>
        <div class="cv-entry-content">
          <h3>Master 2 in Probability and Random Models (PMA)</h3>
          <p class="cv-institution">
            <img class="cv-school-logo" src="/assets/img/sorbonne-universite-logo.jpg" width="24" height="24" alt="" loading="lazy" decoding="async">
            <span>Sorbonne Université, Paris</span>
          </p>
        </div>
      </article>

      <article class="cv-entry">
        <time>2024 – 2025</time>
        <div class="cv-entry-content">
          <h3>Master 1 in Mathematics and Applications</h3>
          <p class="cv-institution">
            <img class="cv-school-logo" src="/assets/img/sorbonne-universite-logo.jpg" width="24" height="24" alt="" loading="lazy" decoding="async">
            <span>Sorbonne Université, Paris</span>
          </p>
        </div>
      </article>

      <article class="cv-entry">
        <time>2023 – 2024</time>
        <div class="cv-entry-content">
          <h3>B.S. in Mathematics</h3>
          <p class="cv-institution">
            <img class="cv-school-logo" src="/assets/img/sorbonne-universite-logo.jpg" width="24" height="24" alt="" loading="lazy" decoding="async">
            <span>Sorbonne Université, Paris</span>
          </p>
          <p>Completed an intensive one-year program to obtain a second Bachelor's degree in Mathematics.</p>
        </div>
      </article>

      <article class="cv-entry">
        <time>2020 – 2023</time>
        <div class="cv-entry-content">
          <h3>B.S. in Physics (Minor in Mathematics)</h3>
          <p class="cv-institution">
            <img class="cv-school-logo" src="/assets/img/sorbonne-universite-logo.jpg" width="24" height="24" alt="" loading="lazy" decoding="async">
            <span>Sorbonne Université, Paris</span>
          </p>
          <p>Completed the MIPI (Math, CS, Physics, Engineering) track in the first year, followed by a Physics Major and Mathematics Minor.</p>
        </div>
      </article>
    </div>
  </section>
</div>
