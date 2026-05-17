# Lumen · Experimental Decision System

AI-native experimental decision system for single-cell and spatial transcriptomics teams in neuro-oncology. Maintains evolving competing mechanistic explanations and ranks the next experiment by expected information gain.

## What it does

Lumen holds multiple competing biological explanations simultaneously, tracks evidence confidence across experiments, and ranks the next experiment by which one best discriminates between those explanations — compressing the loop between results and next-step decisions.

## Setup

```bash
cd lumen
npm install
cp .env.example .env
# Add your Anthropic API key to .env
npm run dev
```

Open http://localhost:5173

## Demo

Click **Load GBM Demo Project** on the first screen to populate with a realistic glioblastoma tumor microenvironment project and generate compelling experiment rankings immediately.

## Stack

- Vite 5 + React 18
- Tailwind CSS 3
- IBM Plex Mono + DM Sans
- Anthropic Claude API (claude-sonnet-4-20250514)
- Lucide React icons

## Project structure

- `src/lib/demoData.js` — GBM demo project data
- `src/lib/prompts.js` — all Anthropic API prompt builders
- `src/lib/anthropic.js` — API client
- `src/hooks/` — state management
- `src/components/screens/` — three main screens
- `src/components/ui/` — all reusable components
- `src/components/layout/` — TopBar, LumenLogo
