# FBXO45 & ERα — Interactive Science Communication Platform

An interactive, visually stunning web application that transforms Dr. Rangarirai Makuku's Master's thesis into an accessible science communication experience. Built with React, TypeScript, and Tailwind CSS.

---

## About the Research

**Title:** Investigating the Regulatory Role of FBXO45 in Estrogen Receptor Alpha (ERα) Protein Stability and Fulvestrant-Mediated Degradation in Breast Cancer

**Researcher:** Dr. Rangarirai Makuku
**Institution:** Wright State University, 2025
**Department:** Biochemistry and Molecular Biology
**Contact:** rangarirai.makuku@gmail.com

### Key Discovery

This research identifies FBXO45 as a **molecular switch** in breast cancer:

| Context | FBXO45 Role | Effect |
|---|---|---|
| **Wild-type ERα** | Degrader | Destroys ERα, enhances drug sensitivity |
| **Mutant ERα** (Y537S/D538G) | Stabilizer | Protects ERα, contributes to drug resistance |

This dual role opens the door to **precision therapy** — boost FBXO45 in normal tumors, inhibit it in resistant tumors.

---

## Features

- **Audience Toggle** — switch between General Public and Expert views across all content
- **Interactive Charts** — recreated from thesis data using Recharts (degradation curves, proliferation assays, dose-response)
- **Zoomable Western Blots** — all 19 experimental figures with click-to-zoom
- **Molecular Switch Visualization** — interactive toggle comparing wild-type vs mutant ERα behavior
- **Scientific Glossary** — searchable modal with hover tooltips for 25+ scientific terms
- **Dark/Light Mode** — reader preference with system detection
- **Scroll Navigation** — reading progress bar and floating table of contents
- **Responsive Design** — optimized for mobile, tablet, and desktop
- **Framer Motion Animations** — scroll-triggered reveals and smooth transitions
- **Lazy Loading** — code-split sections for fast initial page load

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org) | Type safety |
| [Vite 7](https://vite.dev) | Build tool |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling |
| [Framer Motion](https://www.framer.com/motion) | Animations |
| [Recharts](https://recharts.org) | Data visualization |
| [Lucide React](https://lucide.dev) | Icons |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Navigate to the project
cd scicomm-platform

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── App.tsx                          # Main application layout
├── main.tsx                         # Entry point with providers
├── index.css                        # Tailwind theme & custom utilities
│
├── contexts/
│   ├── AudienceContext.tsx           # General / Expert mode toggle
│   └── ThemeContext.tsx              # Dark / Light mode
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx               # Sticky navigation bar
│   │   ├── Footer.tsx               # Credits and citation
│   │   ├── ScrollProgress.tsx       # Reading progress bar
│   │   └── TableOfContents.tsx      # Floating side TOC
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx          # Title and visual abstract
│   │   ├── WhyItMatters.tsx         # Plain-language significance
│   │   ├── BackgroundExplainer.tsx   # Interactive biology background
│   │   ├── TheQuestion.tsx          # Hypothesis and research aims
│   │   ├── HowWeDidIt.tsx           # Methods pipeline
│   │   ├── KeyFindings.tsx          # Results dashboard (6 findings)
│   │   ├── TheBigPicture.tsx        # Discussion synthesis
│   │   ├── WhatsNext.tsx            # Future research directions
│   │   └── TakeHome.tsx             # Key takeaways and citation
│   │
│   ├── interactive/
│   │   ├── DegradationCurveChart.tsx # Protein decay line charts
│   │   ├── ProliferationChart.tsx    # Growth assay visualization
│   │   ├── IC50ComparisonChart.tsx   # Dose-response curves
│   │   ├── WesternBlotViewer.tsx     # Zoomable figure viewer
│   │   └── MolecularSwitch.tsx       # WT vs mutant toggle panel
│   │
│   ├── ui/
│   │   ├── FigureCard.tsx           # Expandable figure with caption
│   │   ├── StatCard.tsx             # Animated statistic callout
│   │   ├── InfoTooltip.tsx          # Glossary hover tooltips
│   │   ├── AccordionPanel.tsx       # Expandable detail sections
│   │   ├── AudienceToggle.tsx       # General / Expert switch
│   │   └── GlossaryModal.tsx        # Searchable glossary
│   │
│   └── data/
│       ├── thesisContent.ts         # Structured text content
│       ├── figureData.ts            # Figure metadata & captions
│       ├── chartData.ts             # Numerical data for charts
│       └── glossary.ts              # Scientific term definitions
│
public/
└── figures/                         # 19 thesis figures (image1–19.png)
```

---

## Experimental Figures

All 19 figures from the thesis are included as original Western blot images and schematics:

| Figure | Description |
|---|---|
| Fig 1A–1B | ERα functional domains and signaling cascade |
| Fig 2 | Classes of anti-estrogen therapies |
| Fig 3–5 | Ubiquitin-proteasome system and F-box proteins |
| Fig 6–7 | FBXO45 knockdown / overexpression effects on ERα |
| Fig 8A–8B | Fulvestrant time-course (T47D and MCF7) |
| Fig 9 | DMSO vehicle control |
| Fig 10 | CHX chase — protein stability comparison |
| Fig 11 | FBXO45 KD delays fulvestrant-induced ERα loss |
| Fig 12 | FBXO45 KD reduces ERα in Y537S/D538G mutants |
| Fig 14 | Degradation kinetics in mutants ± FBXO45 |
| Fig 15–17 | Cell proliferation assays (WT and mutant) |
| Fig 18 | IC₅₀ dose-response comparison |

---

## Credits

**Research & Content:** Dr. Rangarirai Makuku
**Technical Development:** Ernest Moyo

---

*This platform was created to communicate scientific research to both expert and general audiences, demonstrating how interactive web technologies can make complex molecular biology accessible to everyone.*
