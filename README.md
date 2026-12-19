# Portfolio site

A portfolio website built with [Astro](https://astro.build), edited with [Pages CMS](https://pagescms.org) and hosted for free on GitHub Pages.

## What's inside

| Where | What it is |
|---|---|
| `src/content/work/` | Case studies, one Markdown file each |
| `src/content/blog/` | Blog posts, one Markdown file each |
| `src/data/site.json` | Name, job title, email, social links |
| `src/data/home.json` | Homepage intro text |
| `src/data/about.json` | About page text, experience, skills |
| `public/images/uploads/` | Images uploaded through the CMS |
| `src/pages/`, `src/layouts/`, `src/components/` | The templates (design) |
| `src/styles/global.css` | All styling. Colors and fonts are at the top |
| `.pages.yml` | What the CMS editor shows |
| `.github/workflows/deploy.yml` | Builds and publishes the site on every change |

## One-time setup

### 1. Put it on GitHub
1. Create a new **public** repository on github.com (for example `portfolio`). Don't add a README.
2. Install [GitHub Desktop](https://desktop.github.com), choose **File → Add local repository**, select this folder, and publish it to the repository you just made.
   (Or from a terminal: `git init`, `git add .`, `git commit -m "First version"`, then follow GitHub's "push an existing repository" commands.)

### 2. Turn on GitHub Pages
1. In the repo, go to **Settings → Pages**.
2. Under **Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The "Deploy to GitHub Pages" run should go green within a couple of minutes. If it ran before you changed the setting, click it and choose **Re-run all jobs**.

### 3. Connect the domain
1. In `astro.config.mjs`, replace `https://example.com` with your real domain and commit.
2. In **Settings → Pages → Custom domain**, enter your domain and save.
3. In Porkbun: **Domain Management → Details → DNS Records → Edit → Quick DNS Config → GitHub**.
4. Once the DNS check passes in GitHub, tick **Enforce HTTPS**.

### 4. Set up the CMS
1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Install the Pages CMS GitHub App when asked, and give it access to this repository.
3. Open the repository. You'll see **Case studies**, **Blog posts**, **Site settings**, **Homepage** and **About page**.

To let someone else edit: add them under **Settings → Collaborators** on GitHub. They sign in to Pages CMS with their own GitHub account.

## Everyday editing

- **Add a case study:** Pages CMS → Case studies → Add. Fill in the fields, upload a cover image, write the story, Save.
- **Hide something without deleting it:** tick **Draft**.
- **Choose what's on the homepage:** tick **Show on homepage**. Use **Sort order** to set the order (lower comes first).
- Every Save triggers a rebuild. Changes are live in about two minutes.

Tip: export cover images at around 2400 × 1600 px (3:2) and keep them under 500 KB.

## Changing the design

Edit the templates with Claude, then push the changes. Good places to start:
- Colors, fonts, spacing: the variables at the top of `src/styles/global.css`
- Homepage layout: `src/pages/index.astro`
- Case study layout: `src/pages/work/[slug].astro`

If you add a new field (say, "Team size" on case studies), add it in both `src/content.config.ts` and `.pages.yml`, then show it in the template.

## Run it locally (optional)

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321.
