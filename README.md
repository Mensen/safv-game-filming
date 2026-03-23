# SAFV Game Filming Guidelines

Reference website for the Swiss American Football Association (SAFV) providing game filming guidelines for clubs, coaches, filmmakers, and volunteers.

**Live site:** [safv-game-filming](https://safv-ch.github.io/safv-game-filming/) *(update this URL to match your GitHub Pages deployment)*

---

## Editing Content

All content lives in the `_docs/` folder. Each page is a single file — either Markdown (`.md`) or HTML (`.html`).

To edit a page:

1. Open the file in `_docs/` (e.g. `_docs/cameras.md`)
2. Change the text
3. Commit and push — GitHub Pages rebuilds automatically

You can edit directly on GitHub by clicking the pencil icon on any file — no need to clone the repo.

### Markdown pages

Pages like `purpose.md` or `cameras.md` use Markdown, which is a simple text format:

```markdown
## This is a heading

Regular paragraph text. **Bold text** and *italic text*.

- Bullet point one
- Bullet point two

1. Numbered item
2. Another item
```

For a quick Markdown reference, see [markdownguide.org/cheat-sheet](https://www.markdownguide.org/cheat-sheet/).

### HTML pages

Pages with complex layouts (comparison grids, setup cards, AI tool cards) use HTML with the same front matter header. Edit the text inside the HTML tags — the structure and class names control the styling.

---

## Front Matter

Every page starts with a YAML header between `---` lines. This controls where the page appears in the sidebar and what metadata is shown.

```yaml
---
title: Cameras                # page title (shown in heading and browser tab)
nav_title: Overview           # optional — shorter label for the sidebar
section: Equipment            # which sidebar section this page belongs to
order: 2                      # sort position within the section
date: 2024-04-01              # date shown below the page title
---
```

**Available sections** (in sidebar order): Introduction, Equipment, Preparation, Filming Techniques, Post-Game Procedures, Examples.

---

## Adding a New Page

1. Create a new file in `_docs/` — e.g. `_docs/my-new-page.md`
2. Add the front matter header (copy from an existing page and adjust)
3. Write your content below the `---`
4. Commit and push

The sidebar updates automatically — no other file needs to change. The page URL will be `/<filename>/` (e.g. `/my-new-page/`).

---

## Adding Images

1. Place the image file in the `images/` folder
2. Reference it in your content:

   **In Markdown files:**
   ```
   ![Description]({{ '/images/my-image.png' | relative_url }})
   ```

   **In HTML files:**
   ```html
   <img src="{{ '/images/my-image.png' | relative_url }}" alt="Description">
   ```

---

## Previewing Locally

Requires [Ruby](https://rubyinstaller.org/) installed.

```bash
gem install jekyll bundler
jekyll serve --baseurl ""
```

Then open **http://localhost:4000** in your browser. Changes to files are picked up automatically.

---

## Project Structure

```
_docs/              ← all content pages (edit these)
_layouts/           ← page template (topbar, sidebar, content area)
_includes/          ← sidebar navigation (auto-generated)
_data/sections.yml  ← sidebar section names and icons
assets/css/         ← stylesheet
assets/js/          ← sidebar toggle and keyboard shortcuts
images/             ← all images (diagrams, screenshots, photos)
```
