import { ReportDayRow } from '../data/admobData';

export interface StudyDay extends ReportDayRow {
  pageViews: number;
  ctr: number;
  dayKey: string;
}

const STORAGE_KEY = 'admob-study-demo-metrics-v2';
const DAY_MS = 24 * 60 * 60 * 1000;
const TODAY_EARNINGS = 6136.34;

function makeDay(date: Date, earnings: number, impressions: number, pageViews: number): StudyDay {
  const clicks = Math.round(impressions * 0.02);
  return {
    dayKey: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase(),
    earnings: Number(earnings.toFixed(2)),
    requests: Math.round(impressions / 0.92),
    impressions,
    clicks,
    pageViews,
    ctr: clicks / impressions * 100,
    matchRate: 97.2,
    ecpm: earnings / impressions * 1000,
  };
}

function randomDailyIncrease(): number {
  // Generated once when a new day is added, then persisted with that day's row.
  return Math.round((197 + Math.random() * 34) * 100) / 100;
}

export function buildStudyData(today = new Date()): StudyDay[] {
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, '0')}-${String(end.getDate()).padStart(2, '0')}`;
  let rows: StudyDay[] = [];

  try {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (saved) rows = JSON.parse(saved) as StudyDay[];
  } catch {
    rows = [];
  }

  if (!rows.length) {
    rows = Array.from({ length: 30 }, (_, index) => {
      const progress = index / 29;
      const date = new Date(end.getTime() - (29 - index) * DAY_MS);
      const earnings = index === 29 ? TODAY_EARNINGS : 5000 + progress * (TODAY_EARNINGS - 5000);
      return makeDay(date, earnings, Math.round(90000 + progress * 30000), Math.round(75000 + progress * 25000));
    });
  }

  rows.sort((a, b) => a.dayKey.localeCompare(b.dayKey));
  const lastKey = rows[rows.length - 1]?.dayKey;
  if (lastKey !== todayKey) {
    const lastDate = new Date(`${lastKey}T00:00:00`);
    const nextDate = new Date(lastDate.getTime() + DAY_MS);
    while (nextDate <= end) {
      const previous = rows[rows.length - 1];
      rows.push(makeDay(
        nextDate,
        previous.earnings + randomDailyIncrease(),
        Math.round(previous.impressions * 1.025),
        Math.round(previous.pageViews * 1.025)
      ));
      nextDate.setTime(nextDate.getTime() + DAY_MS);
    }
  }

  // Today's demonstration starting value is fixed at $6,136.34.
  // Tomorrow's saved row will add a random $197.00–$231.00 to this amount.
  const current = rows.findIndex((row) => row.dayKey === todayKey);
  if (current >= 0) {
    const row = rows[current];
    rows[current] = makeDay(end, TODAY_EARNINGS, row.impressions, row.pageViews);
  }

  rows = rows.slice(-90);
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch {
    // The demo still works for the current session if storage is unavailable.
  }
  return rows;
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}
