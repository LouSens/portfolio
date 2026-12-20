<div align="center">

# 🌌 David Kurniawan: Portfolio

**Full-Stack & AI Systems Portfolio**

[![React](https://img.shields.io/badge/React-18-20232A?logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-0055FF?logo=framer&logoColor=white)](https://motion.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-KV-F38020?logo=cloudflareworkers&logoColor=white)](https://workers.cloudflare.com/)
[![HyperFrames](https://img.shields.io/badge/HyperFrames-demo%20videos-FF5A36)](https://hyperframes.heygen.com/)

</div>

A portfolio built with **React**, **Framer Motion** and **Tailwind CSS**. Everything is on one page built around piles of cards you open, and each project opens into a full case study.

---

## ✨ What is on the site

- 🃏 **Hero**: a fanned hand of five project cards that closes as you scroll.
- 📚 **Projects**: the main five stack up as you scroll; the others are rows with drawn pictures, and earlier work is a plain list.
- 📑 **Case studies**: every project opens a full-screen write-up (`#project=<id>`) with real screens, demo videos, a workflow diagram and the decisions behind it. The back button closes it and returns to where you were.
- 🏆 **Awards**: the main result leads with its photos, school awards sit behind More. Each result has a badge (seal, medal or shield), and each row opens to details, photos and certificates.
- 🧰 **Tools**: stickers on a laptop lid (`Laptop.jsx`, data in `src/data/techStack.js`); press one to see where it was used, or drag it with a mouse.
- 📊 **GitHub activity**: commits, merged pull requests, a contribution map and languages. `scripts/snapshot-github.py` builds `src/data/githubSnapshot.json` from local clones, and `scripts/snapshot-github-public.mjs` refreshes the public numbers. The section shows it instantly and upgrades to live GitHub data when the API answers.
- 📬 **Contact**: a message form backed by a **Cloudflare Worker + KV** counter and **Web3Forms** email dispatch.
- 🎨 **Look**: light mode only, with a logo, icons and badges drawn for the site. Colours are CSS variables that Tailwind reads.
- 🖱 **Hover and touch**: cards make room, drawn pictures play a small scene, and on phones they play when a row reaches the middle of the screen.
- 🎞 **Motion**: sections ease in and out with CSS scroll-driven animations. Browsers without them, and visitors who ask for reduced motion, get the page without that movement.

---

## 🛠 Technology Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18 & Vite 5 | Components and fast builds |
| **Styling** | Tailwind CSS 3 & plain CSS | Layout, glass surfaces and shared tokens |
| **Animation** | Framer Motion & Lenis | Card and photo transitions, smooth scroll |
| **Routing** | A small hash router (`src/utils/route.js`) | Links without a router dependency or server rewrites |
| **Serverless Backend** | Cloudflare Workers & KV | Inquiry counter and API endpoint |
| **Email Dispatch** | Web3Forms API | Contact form notifications |
| **Demo Videos** | HyperFrames, Playwright | Walkthroughs rendered from real captures of each app |
| **Typography** | Parkinsans | All text |

---

## 📁 Repository Structure

```
portfolio-website/
├── index.html                  # HTML entry point
├── vite.config.js              # Vite build setup
├── tailwind.config.js          # Design tokens and fonts
├── static/                     # Published assets
│   ├── CV_DAVID KURNIAWAN.pdf
│   ├── docs/                   # Pitch decks, proposals, Dean's List certificates
│   ├── media/                  # Award photos, certificates, demo videos (media/demos)
│   └── screenshots/            # App screens used in the case studies
├── design/
│   ├── previews/               # Concept designs rendered to images (see design/README.md)
│   └── neuralvoid-ui/          # Storyboard for NeuralVoid's interface
├── videos/                     # Demo video sources
│   ├── build-videos.py         # One plan → the three HyperFrames compositions
│   ├── build-storyboards.py    # Storyboard sheets for review
│   ├── kerjacerdas-demo/       # Composition, captures, brief and storyboard
│   ├── orion-demo/             # Same, plus the script that captures the running app
│   ├── neuralvoid-demo/
│   └── neuralvoid-demo-sample/ # Made-up watch history and capture scripts
├── originals/                  # Full-size sources that are not published
└── src/
    ├── main.jsx
    ├── App.jsx                 # Smooth scroll and case study state
    ├── site.css                # Home page styles and scroll animations
    ├── index.css               # Tokens and shared styles
    ├── data/                   # Projects, awards, tools, GitHub snapshot
    ├── utils/                  # Hash routes, image helpers, GitHub API, nav sections
    └── components/
        ├── Hero.jsx                # My name, one line and the hand of cards
        ├── Projects.jsx            # Pile, rows and list
        ├── Below.jsx               # Everything after Projects, loaded later
        ├── About.jsx
        ├── AwardsSection.jsx
        ├── Laptop.jsx             # Tools as stickers on a laptop lid
        ├── More.jsx               # Closed part of a list
        ├── ActivitySection.jsx     # GitHub activity
        ├── ScopeInquiryDrawer.jsx  # Contact links and message form
        ├── ProjectDetailModal.jsx  # Full-screen case study
        ├── Logo.jsx, Icons.jsx, Badge.jsx, Art.jsx  # Drawn assets
        └── Navbar.jsx, Footer.jsx, Lightbox.jsx, PillRow.jsx
```

---

## 🎬 Demo videos

The walkthroughs in the case studies are silent, captioned videos of about 26 to 31 seconds, built with [HyperFrames](https://hyperframes.heygen.com/) from captures of each app:

| Project | Source of the screens |
|---|---|
| **KerjaCerdas** | Real screenshots of the app |
| **Orion** | The front end run locally and driven with Playwright |
| **NeuralVoid** | The app run locally on a made-up watch history |

To change one, edit the plan in `videos/build-videos.py`, then:

```bash
python videos/build-videos.py          # regenerate the compositions
cd videos/orion-demo
npx hyperframes check                  # lint, layout and contrast checks
npx hyperframes render                 # needs FFmpeg on PATH
```

The web copies in `static/media/demos/` are 720p re-encodes of the renders. Renders and snapshots are not committed.

---

## 💻 Featured Systems & Case Studies

1. **[KerjaCerdas](https://github.com/LouSens/KerjaCerdas.git)** (*Backend & AI, 2026*)
   - AI talent-matching platform that ranks candidates on skills they can prove.
   - Proof-weighted four-factor ranking over `pgvector` embeddings, skill-gap analysis with course recommendations, a LangGraph career advisor, and Gemini CV parsing with PII redaction. Finalist and Tier 3 Award at PIDI Digdaya x Hackathon 2026.

2. **[Orion](https://github.com/LouSens/orion.git)** (*Tech Lead & Backend Architect, 2026*)
   - AI expense reimbursement automation.
   - Six-agent LangGraph workflow, deterministic policy evaluation with duplicate detection, rate limiting, and 85% test coverage. Ranked 24th of 100+ teams at UMHackathon 2026.

3. **[NeuralVoid](https://github.com/LouSens/neural-void.git)** (*Full-Stack & ML Engineer, Jan 2026*)
   - TikTok habit analytics written for non-technical people.
   - A 25-feature pipeline feeding an XGBoost, Random Forest and Logistic Regression ensemble (~96% accuracy), shown as plain-language numbers, a habit level, and a plan with the hours each change would give back.

4. **[Indonesian Legal RAG](https://huggingface.co/HuangYiYang/Llama-3-8B-Indonesian-Legal)** (*ML & Search Engineer, 2026*)
   - Hybrid statutory search and retrieval.
   - BM25 plus dense retrieval with HyDE, cross-encoder reranking and exact article citations; model published on Hugging Face.

Also on GitHub, not shown on the site: **[Startup EMP](https://github.com/nerdylive123/Startup-emp.git)**, an accelerator triage platform with a four-phase LangGraph pipeline.

---

## 🏆 Honors & Recognition

- 🏅 **Finalist, Tier 3 Award: PIDI Digdaya x Hackathon 2026** (*Sep 2026*): Bank Indonesia. Top 80 of more than 2,000 teams with KerjaCerdas.
- 🥈 **Silver Award: SEA-CICSIC 2026** (*Jun 2026*): China-ASEAN Innovation Competition (Omni-QC).
- 🏅 **Ranked 24th of 100+ teams: UMHackathon 2026** (*Apr 2026*): Universiti Malaya, with Orion.
- 🥉 **3rd Place: DPickleball AI Tournament** (*Oct 2025*): run by XMUM AI Club (Leap), with a reinforcement learning agent (PPO).
- 🌟 **Top 20% Globally: International Quant Championship** (*Apr 2025*): WorldQuant, Stage 1; Bronze level in the WorldQuant Challenge.
- 🎓 **Dean's List, three consecutive semesters**: Xiamen University Malaysia (top 16% of cohort, 3.84 / 4.00 GPA).
- 🥇 **Gold medal, Physics: ONSK 2023**: Olimpiade Nasional Sains dan Kedokteran.
- 🏅 **Ranked 13th, Physics: OSN provincial round** (*2023*).

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm`

### Installation

```bash
git clone https://github.com/LouSens/portfolio.git
cd portfolio

npm install
npm run dev
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_key_here
VITE_CLOUDFLARE_WORKER_URL=https://portfolio-inquiries.your-subdomain.workers.dev
```

### Building for Production

```bash
npm run build
npm run preview
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
