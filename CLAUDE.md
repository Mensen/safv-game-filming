# SAFV Game Filming Guidelines

## What This Is

A reference website for the **Swiss American Football Association (SAFV)** providing comprehensive game filming guidelines. Published as a **GitHub Pages** site (built with Jekyll). The target audience is clubs, coaches, filmmakers, and volunteers involved in filming American football games in Switzerland.

## Site Structure (Jekyll)

The site uses Jekyll (natively supported by GitHub Pages — no CI/CD needed). Push to `master` and GitHub builds automatically.

```
safv-game-filming/
  _config.yml              # Jekyll config (baseurl, collections, defaults)
  _layouts/default.html    # Page shell (topbar, sidebar, content area)
  _includes/sidebar.html   # Auto-generated sidebar from page front matter
  _data/sections.yml       # Section names + icons (sidebar order)
  _data/review_rubric.yml  # Structured rubric data (source of truth)
  _docs/                   # All content pages (collection)
    purpose.md
    stakeholders.html
    equip-overview.md
    cameras.md
    tripods.html
    ai-tools.html
    field-planning.md
    equip-prep.html
    sns-continuous.html
    zoom-pan.md
    endzone.html
    live-viewing.md
    livestream.md
    sharing-data.html
    film-compliance.md
    review-checklist.html   # Renders from _data/review_rubric.yml via Liquid
    examples.html
  api/
    review-rubric.json      # Auto-generated JSON endpoint (from review_rubric.yml)
  assets/
    css/style.css           # All styles (extracted from original)
    js/main.js              # Sidebar toggle, section collapse, keyboard nav
  images/                   # ~25 PNG/JPG (diagrams, screenshots, photos)
  index.html                # Redirect to /purpose/
  index-original.html       # Original monolithic file (kept for reference)
```

### Content Pages

Each page in `_docs/` has YAML front matter:

```yaml
---
title: Page Title        # displayed in h1 and browser tab
nav_title: Short Title   # optional — sidebar label (defaults to title)
section: Equipment       # must match a name in _data/sections.yml
order: 2                 # sort order within section
date: 2024-04-01         # displayed in page meta
---
```

Pages are either `.md` (Markdown with inline HTML for custom components) or `.html` (pure HTML for pages with heavy custom components). Both are processed identically by Jekyll.

**To add a new page:** create a file in `_docs/` with the correct front matter. The sidebar auto-generates from the `section` and `order` fields — no other file needs to change.

**To reorder or rename:** change `order` or `title` in the front matter.

### Content Sections (sidebar order)

| Section | Pages |
|---|---|
| Introduction | Purpose, Stakeholders |
| Equipment | Overview, Cameras, Tripods & Stabilisers, Artificial Intelligence |
| Preparation | Field Planning, Equipment Preparation |
| Filming Techniques | Stop & Start vs Continuous, Zooming & Panning, Endzone Angle, Live Game Viewing, Livestream Setup |
| Post-Game Procedures | Sharing Game Data, Film Compliance & Deadlines, Review Checklist |
| Examples | Common Issues (9 annotated examples) |

### Image Paths

In content files, reference images using the Liquid `relative_url` filter to handle the baseurl:

- HTML: `<img src="{{ '/images/filename.png' | relative_url }}" alt="...">`
- Markdown: `![alt]({{ '/images/filename.png' | relative_url }})`

## Key Domain Context

- **SAFV** = Swiss American Football Association (Schweizerischer American Football Verband)
- **TFC** = Tackle Football Conference (Club delegation to determine the league regulations)
- **TK** = Technical Commission (SAFV sub-group which handles rule changes, game standards, and disciplanary actions during the season)
- **NLA/NLB/NLC** = Swiss league tiers (NLA is top tier)
- **Art. 38** of the SAFV Spielreglement mandates game film submission for NLA home teams (26-hour deadline from kickoff)
- **Hudl** = primary film sharing/analysis platform referenced throughout
- Film must capture at least 80% of plays (snap to whistle) to be compliant

## Design System

- Primary color: `#C8102E` (SAFV red)
- Dark sidebar: `#1a1a1a`
- Content max-width: 860px, centered on white background
- Mobile breakpoint: 680px
- Print styles hide topbar/sidebar
- Custom component classes: `.callout`, `.callout-info`, `.setup-card`, `.ai-card`, `.compare-grid`, `.pros-cons`, `.data-table`, `.def-list`, `.steps-list`, `.example-block`

## Local Development

Requires Ruby and Bundler. Run `bundle exec jekyll serve` to preview locally. The `baseurl` in `_config.yml` is set to `/safv-game-filming` for GitHub Pages project sites — adjust to `""` if using a custom domain.

Ruby is installed at `C:\Ruby32-x64\bin` and should be on the system PATH. If `bundle` is not found, restart the terminal or prepend manually: `export PATH="/c/Ruby32-x64/bin:$PATH"`
