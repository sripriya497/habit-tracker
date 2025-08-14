# Habit Tracker – Goal‑Based Grid (GitHub/LeetCode‑style)

A clean, modern habit tracker with a compact grid that looks like GitHub/LeetCode status graphs. Rows are days (1–31), columns are months (Jan–Dec). Click a square to record progress for a habit using meaningful color levels (e.g., 0 pages → Red, 5 pages → Orange, 10+ pages → Green).

## ✨ Features

- **31×12 Grid**: Days as rows (1–31) × Months as columns (Jan–Dec) for the current year
- **Multiple Habits**: Create, select, and delete habits; each habit keeps its own progress
- **Goal‑Based Levels**: Configure 3 progress levels per habit with custom labels and colors
  - Example: 0 pages (red) → 5 pages (orange) → 10+ pages (green)
- **Fast Input**: Pick a level on the left, then click any cell to mark that day
- **Today Highlight**: The current date is clearly outlined
- **Persistence**: Automatic save to localStorage (with redundant backups)
- **Backup/Restore**: Export all data to JSON and import it later or on another device
- **Responsive UI**: Polished Tailwind styling; keyboard/mouse friendly

## 🧰 Tech Stack

- React + Vite
- Tailwind CSS
- date‑fns
- Lucide React icons
- LocalStorage API (client‑side persistence)

## 🚀 Getting Started

Prerequisites:
- Node.js 18+ and npm

Install & run (from the project folder):
```bash
cd habit-tracker
npm install
npm run dev
```
The dev server prints a Local URL (typically `http://localhost:5173` or `517x`).

If you see “Missing script: dev”, ensure you’re in the repository root (`habit-tracker/`).

## 🎯 How to Use

1) **Add a Habit**
- Click "Add Habit" and enter:
  - Name (required)
  - Optional goal description
  - Three progress levels (label + color); defaults provided

2) **Select a Habit**
- Click a habit card in “Your Habits” to focus its grid

3) **Record Progress**
- Choose a progress level from the left panel
- Click any date cell to mark that day for the selected habit
- Hover shows the date and (if set) the progress label

4) **Manage Habits**
- Delete a habit from its card; related progress is cleaned up automatically

5) **Backup / Restore**
- Use the header buttons:
  - "Backup" downloads a JSON file of habits + progress
  - "Restore" lets you import a previously exported JSON file

## 💾 Data Persistence

Data is saved in your browser’s localStorage and automatically restored on reload. Primary keys used:
- `habit-tasks`: Array of habits
- `habit-task-data`: Object keyed by `YYYY-MM-DD` or `YYYY-M-D` combinations used internally (`year-month-day`), each holding `{ [taskId]: level }`
- Redundant backups: `tasks-backup`, `progress-backup` (and a few rotating timestamped backups for safety)

Example of progress storage (conceptual):
```json
{
  "2025-1-10": { "<taskIdA>": 2 },
  "2025-1-11": { "<taskIdA>": 1, "<taskIdB>": 2 }
}
```

Notes:
- Data is per‑browser and per‑device; to move devices, use Backup/Restore
- Private/Incognito windows may clear storage on close

## 🐞 Troubleshooting

- "No squares" or layout issues: ensure Tailwind is building (`npm run dev`) and the app is at the correct URL
- Changes not persisting: verify you’re not in Private/Incognito mode and that storage isn’t blocked by extensions/privacy settings
- Wrong folder: always run commands from `task-heatmap-journal/`

## 📦 Scripts

```bash
npm run dev     # Start Vite dev server
npm run build   # Production build (dist/)
npm run preview # Preview production build
```

## ☁️ Deploy

- **Vercel/Netlify**: Framework preset “Vite”
  - Build command: `npm run build`
  - Publish directory: `dist`
- **Static hosting**: Any static host can serve the `dist/` output after `npm run build`

## 📜 License

MIT — use it however you like. Contributions welcome!

---

Start tracking your habits with a compact, meaningful grid — and watch your consistency grow. 🌱📈
