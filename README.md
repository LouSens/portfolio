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

A showcase of my projects, built with **React** and **Vite**. One page, plus a case study for each project. The build writes the finished page into `index.html`, so it shows before any script has run.

---

## What is on the site

- **Projects**: five projects, each with a short recording of the real app, and four smaller ones. A project opens in a window with my part, the tools and the code.
- **Case studies**: every project has its own address (`#project=<id>`) with screens, a workflow and the decisions behind it. The back button closes it.
- **Tools**: pick a tool to see the projects that use it, or a project to see its tools.
- **Education and awards**: with photos and certificates.
- **Contact**: a message form backed by a **Cloudflare Worker + KV** counter and **Web3Forms** email.

Light on a phone: a video loads only when it is on screen, one at a time on a phone. With data saver, reduced motion or a weak device the page shows pictures with a play button.

---

## Repository structure

```
portfolio-website/
├── index.html
├── scripts/prerender.mjs       # Writes the finished page into dist/index.html, part of npm run build
├── static/                     # Published assets
│   ├── show/                   # Demo videos and pictures of the page (-l laptop, -s phone)
│   ├── docs/  media/  screenshots/
├── src/
│   ├── App.jsx                 # The page and the case study in the address
│   ├── server.jsx              # The page as text, for the prerender step
│   ├── components/             # One file for each part of the page
│   ├── data/                   # All facts: projectList, projects, showcase, portfolioData, techStack
│   ├── styles/                 # show.css for the page, case.css for the case studies
│   └── utils/videos.js         # Which videos play, and when
├── design/                     # Concept designs; the only place that uses Tailwind
├── videos/                     # Sources of the earlier demo videos
└── originals/                  # Full-size sources that are not published
```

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
