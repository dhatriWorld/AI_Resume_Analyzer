# ResumeAI Pro — AI-Powered Resume Analyzer & Builder

> A fully client-side, AI-powered resume analysis and optimization tool that provides ATS scoring, actionable improvement suggestions, job role recommendations, and generates a professional ATS-friendly resume — all without any backend or API keys required.

---
Deployed on Vercel: https://ai-resume-analyzer-88tp.vercel.app/

## ✨ Features

| Feature | Description |
|---|---|
| 📄 **Multi-Format Upload** | Supports PDF, DOC, DOCX, and TXT resumes via drag-and-drop or file browser |
| 🤖 **AI Resume Analysis** | Semantic analysis of resume content, structure, and ATS compatibility |
| 📊 **ATS Score (0–100)** | Weighted scoring across four categories: Content, Sections, ATS Essentials, and Tailoring |
| ✅ **Content Checklist** | Instant pass/warn/fail checks for parse rate, quantified impact, repetition, spelling, and action verbs |
| 💼 **Job Role Recommendations** | Matches your skills against 15+ job profiles (e.g. Software Engineer, Data Scientist, DevOps) with a percentage match score |
| 💡 **Improvement Suggestions** | Prioritized improvement cards (High / Medium / Low) with specific, actionable advice |
| 📈 **ATS Parse Rate** | Visual indicator showing how much of your resume an industry-standard ATS can parse |
| 🔄 **Original vs. Enhanced Preview** | Side-by-side toggle to compare your original resume text with the AI-optimized version |
| 🎨 **Resume Builder** | Generates a polished two-column resume layout populated with your actual parsed data |
| 📥 **Download Options** | Export your enhanced resume as PDF (print-optimized), TXT, or copy to clipboard |

---

## 🗂️ Project Structure

```
AI- resume analyzer ATS-friendly/
│
├── index.html          # Main HTML — all three pages (Upload, Analysis, Builder)
├── styles.css          # Full design system — dark theme, animations, glassmorphism
├── analyzer.js         # ResumeAnalyzer class — parsing, scoring, recommendations
├── resume-builder.js   # ResumeBuilder class — HTML/TXT generation, PDF download
└── app.js              # Application logic — navigation, file handling, UI wiring
```

---

## 🚀 Getting Started

No build step, no dependencies, no API keys needed.

1. **Clone or download** the project folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox).
3. Upload a resume and click **Analyze My Resume**.

> **Tip:** For best PDF text extraction results, use a text-based PDF (not a scanned image).

---

## 🏗️ How It Works

### 1. Text Extraction
- **PDF** files are parsed client-side using [PDF.js](https://mozilla.github.io/pdf.js/) (v3.11) via CDN.
- **TXT / DOC / DOCX** files are read using the browser's native `File.text()` API.

### 2. Resume Parsing (`analyzer.js`)
The `ResumeAnalyzer` class extracts structured data from raw text:
- **Contact info**: name, email, phone, LinkedIn, GitHub, website, location
- **Sections**: detects the presence of 12+ standard resume sections
- **Skills**: matches against a curated library of 60+ technical and 20+ soft-skill keywords
- **Experience entries**: captures job titles, companies, and bullet points
- **Education entries**: captures degree, institution, year, GPA
- **Projects**: captures project title, tech stack, and descriptions
- **Achievements**: extracts award and recognition bullets
- **Quality signals**: quantified results, action verbs, repeated phrases, spelling patterns

### 3. Scoring Engine
The overall ATS score is a weighted composite:

| Category | Weight | What's Measured |
|---|---|---|
| Content | 35% | Quantified impact, action verbs, spelling, format |
| Sections | 25% | Presence of critical & recommended resume sections |
| ATS Essentials | 25% | Email, phone, word count, skills count, social links |
| Tailoring | 15% | Technical keyword density, soft skills, summary presence |

### 4. Resume Builder (`resume-builder.js`)
The `ResumeBuilder` class renders a two-column professional resume from the parsed data:
- **Left column**: Professional Summary, Experience, Projects, Education
- **Right column**: Technical Skills, Soft Skills, ATS Keywords callout, Achievements, ATS Tips
- Exports via browser `print()` for PDF, `Blob` for TXT, and `navigator.clipboard` for copy

---

## 🎨 Design System

- **Theme**: Dark glassmorphism UI with animated gradient orbs and grid overlays
- **Typography**: [Inter](https://fonts.google.com/specimen/Inter) + [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) from Google Fonts
- **Color palette**: Indigo/violet primary (`#6366f1`), emerald success (`#34d399`), rose error (`#f43f5e`)
- **Animations**: CSS-animated loading scanner, animated score ring, number counter, toast notifications, hover micro-interactions

---

## 🧩 Supported Job Roles

The analyzer can match your resume to 15 job profiles:

Software Engineer · Frontend Developer · Backend Developer · Data Scientist · AI/ML Engineer · DevOps Engineer · Product Manager · UX/UI Designer · Data Analyst · Cloud Architect · Cybersecurity Analyst · Mobile App Developer · Project Manager · Marketing Specialist · Business Analyst

---

## 📦 External Dependencies

| Library | Version | Purpose |
|---|---|---|
| [PDF.js](https://cdnjs.com/libraries/pdf.js) | 3.11.174 | Client-side PDF text extraction |
| [Google Fonts](https://fonts.google.com) | CDN | Inter & Space Grotesk typography |

No npm packages, no frameworks, no backend — pure HTML, CSS, and vanilla JavaScript.

---

## ⚙️ Browser Compatibility

Works in all modern browsers that support:
- `File` / `FileReader` API
- `navigator.clipboard` API (HTTPS or localhost required for clipboard)
- CSS Grid & Custom Properties
- ES6+ JavaScript (classes, async/await, arrow functions)

| Browser | Supported |
|---|---|
| Chrome 90+ | ✅ |
| Edge 90+ | ✅ |
| Firefox 90+ | ✅ |
| Safari 15+ | ✅ |

---

## 🔒 Privacy

All processing happens **entirely in the browser**. Your resume file is never uploaded to any server. No data leaves your machine.

---

## 📄 License

This project is open for personal and educational use. Attribution appreciated.
