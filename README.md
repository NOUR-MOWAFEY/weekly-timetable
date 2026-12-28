# Weekly Timetable — Lecture Schedule (Next.js)

A clean, dark-mode weekly university lecture timetable built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Screenshots

### Weekly Timetable (`/`)
![Weekly Timetable](docs/screenshots/home.png)

### Day Details (`/monday`)
![Monday Schedule Details](docs/screenshots/monday-details.png)

## Project Structure

```text
docs/
└── screenshots/             # Screenshots displayed in this README
src/
├── app/
│   ├── globals.css          # Dark editorial theme tokens & font mapping
│   ├── layout.tsx           # Root layout, Google Fonts, Navbar & footer
│   ├── page.tsx             # Home (/) with the full weekly timetable table
│   ├── sunday/page.tsx      # /sunday
│   ├── monday/page.tsx      # /monday
│   ├── tuesday/page.tsx     # /tuesday
│   ├── wednesday/page.tsx   # /wednesday
│   └── thursday/page.tsx    # /thursday
├── components/
│   ├── Navbar.tsx           # Minimal top bar with active day underline
│   ├── WeeklyTable.tsx      # Full weekly timetable table (days × periods)
│   ├── DaySummary.tsx       # Day header with index, class count & breakdown
│   ├── LectureCard.tsx      # Detailed session row (topics, room, office, notes)
│   ├── SessionBadge.tsx     # Shared LEC (green) / SEC (blue) badge component
│   └── DayPagination.tsx    # Previous / Next day navigation
└── data/
    └── schedule.ts          # All schedule data & helper functions (edit here)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customizing Your Schedule

Edit a single file: `src/data/schedule.ts`. Update any course code, subject name, type (`Lecture` or `Section`), timing, room, building, instructor, office, description, or note — the weekly table and every day page update automatically.
