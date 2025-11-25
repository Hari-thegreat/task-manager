
# Task Manager Assessment — React + Tailwind

This is a ready-to-use project scaffold that implements the Task Manager required by the assessment.

**Reference:** the assessment doc you uploaded is at: `/mnt/data/assessment 2.docx`. Please ensure you follow the original instructions. (Source: assessment file.) 

## What this contains
- React app source (in `src/`)
- Tailwind config and PostCSS config
- Components: Login, Dashboard, TaskForm, TaskList, TaskItem, Filters, Modal
- Hooks: useDebounce
- Utils: localStorage helpers
- Mock 20-minute cron (setInterval) (for demo you can temporarily set it to 20s)

## How to run
1. Install Node.js (>=16)
2. Install dependencies:
   ```
   npm install
   ```
3. Start development server:
   ```
   npm start
   ```
4. Open http://localhost:3000

## Notes
- This scaffold uses `localStorage` to persist tasks across reloads.
- The "cron" interval is set to 1,200,000 ms (20 minutes). For demo you can change it to 20,000 ms (20 seconds) in `src/components/Dashboard.jsx`.
- Do **not** commit large video files to GitHub. Upload demo video separately per assessment instructions.

