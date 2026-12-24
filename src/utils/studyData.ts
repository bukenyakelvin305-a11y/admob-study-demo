import { ReportDayRow } from '../data/admobData';

export interface StudyDay extends ReportDayRow {
  pageViews: number;
  ctr: number;
  dayKey: string;
}

const STORAGE_KEY = 'admob-study-demo-metrics-v1';
const DAY_MS = 24 * 60 * 60 * 1000;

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
      const variation = Math.sin(index * 1.73) * 0.035 + Math.cos(index * 0.61) * 0.018;
      const earnings = index === 29 ? 213.25 : (142.35 + progress * 70.90) * (1 + variation);
      const impressions = index === 29 ? 973534 : Math.round((648217 + progress * 325317) * (1 + variation));
      const pageViews = index === 29 ? 834219 : Math.round((586431 + progress * 247788) * (1 + variation));
      return makeDay(date, earnings, impressions, pageViews);
    });
  }

  const lastKey = rows[rows.length - 1]?.dayKey;
  if (lastKey !== todayKey) {
    const last = rows[rows.length - 1];
    const lastDate = new Date(`${last.dayKey}T00:00:00`);
    const nextDate = new Date(lastDate.getTime() + DAY_MS);
    while (nextDate <= end) {
      const previous = rows[rows.length - 1];
      rows.push(makeDay(
        nextDate,
        previous.earnings * 1.025,
        Math.round(previous.impressions * 1.025),
        Math.round(previous.pageViews * 1.025)
      ));
      nextDate.setTime(nextDate.getTime() + DAY_MS);
    }
  }

  rows = rows.slice(-90);
  try {
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows));
  } catch {
    // Sample metrics remain available for the current session if storage is unavailable.
  }
  return rows;
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}
