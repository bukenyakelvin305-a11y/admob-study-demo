import { useState } from 'react';
import { ArrowLeft, Calendar, Download } from 'lucide-react';
import {
  AdUnitItem,
  COUNTRY_REPORT_DATA,
  PageId,
} from '../data/admobData';
import { StudyDay, formatCount } from '../utils/studyData';

type ReportMetric = 'earnings' | 'requests' | 'impressions' | 'clicks' | 'pageViews' | 'ctr' | 'matchRate' | 'ecpm';

const METRICS: {
  key: ReportMetric;
  label: string;
  total: string;
  color: string;
  fmt: (v: number) => string;
}[] = [
  { key: 'earnings', label: 'Est. earnings', total: '$5785.46', color: '#1a73e8', fmt: (v) => `$${v.toFixed(2)}` },
  { key: 'requests', label: 'Requests', total: '25.40k', color: '#1e8e3e', fmt: (v) => `${(v / 1000).toFixed(2)}k` },
  { key: 'impressions', label: 'Impr.', total: '15.72k', color: '#9334e6', fmt: (v) => `${(v / 1000).toFixed(2)}k` },
  { key: 'matchRate', label: 'Match rate', total: '97.81%', color: '#e37400', fmt: (v) => `${v.toFixed(2)}%` },
  { key: 'ecpm', label: 'RPM', total: '', color: '#00897b', fmt: (v) => `$${v.toFixed(2)}` },
  { key: 'clicks', label: 'Clicks', total: '', color: '#c5221f', fmt: (v) => formatCount(v) },
  { key: 'pageViews', label: 'Page views', total: '', color: '#5f6368', fmt: (v) => formatCount(v) },
  { key: 'ctr', label: 'CTR', total: '', color: '#f9ab00', fmt: (v) => `${v.toFixed(2)}%` },
];

interface ReportsPageProps {
  adUnits: AdUnitItem[];
  onNavigate: (page: PageId) => void;
  studyData: StudyDay[];
}

export function ReportsPage({ adUnits, onNavigate, studyData }: ReportsPageProps) {
  const [activeMetric, setActiveMetric] = useState<ReportMetric>('earnings');
  const [dateRange, setDateRange] = useState('Last 7 days');
  const [breakdownTab, setBreakdownTab] = useState<'date' | 'adunit' | 'country'>('date');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [exported, setExported] = useState(false);

  const daysToShow = dateRange === 'Last 7 days' ? 7 : dateRange === 'Last 14 days' ? 14 : 30;
  const visibleData = studyData.slice(-daysToShow);
  const latest = visibleData[visibleData.length - 1];
  const meta = METRICS.find((m) => m.key === activeMetric)!;
  const values = visibleData.map((d) => d[activeMetric]);
  const minVal = activeMetric === 'matchRate' ? 95 : 0;
  const maxVal = activeMetric === 'matchRate' ? 100 : Math.max(...values) * 1.15;

  const width = 410;
  const height = 165;
  const padL = 42;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const pts = visibleData.map((d, i) => {
    const x = padL + (i / (visibleData.length - 1)) * plotW;
    const ratio = (d[activeMetric] - minVal) / (maxVal - minVal || 1);
    const y = padT + plotH - ratio * plotH;
    return { x, y, date: d.date, val: d[activeMetric] };
  });

  const linePath = pts
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(
    1
  )} L ${pts[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#e8eaed]"
            aria-label="Back to App overview"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-[19px] font-normal text-[#3c4043]">
              AdMob Network report
            </h1>
            <p className="text-[12px] text-[#5f6368]">Torch Flashlight</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setExported(true);
            setTimeout(() => setExported(false), 2000);
          }}
          className="inline-flex items-center gap-1.5 rounded border border-[#dadce0] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#1a73e8] hover:bg-[#f1f3f4]"
        >
          <Download className="h-3.5 w-3.5" />
          {exported ? 'CSV Saved' : 'Export'}
        </button>
      </div>

      <div className="flex justify-end border-b border-[#e8eaed] bg-white px-4 py-1.5">
        <span className="text-[10px] font-medium tracking-wide text-[#80868b]">SAMPLE DATA · PRIVATE STUDY</span>
      </div>

      {/* Date filter */}
      <div className="flex items-center justify-between border-b border-[#e0e0e0] bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 text-[12.5px] text-[#5f6368]">
          <Calendar className="h-4 w-4" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="bg-transparent font-medium text-[#202124] outline-none"
          >
            <option>Last 7 days</option>
            <option>Last 14 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
          </select>
        </div>
        <span className="text-[11.5px] text-[#5f6368]">{visibleData[0].date} – {visibleData[visibleData.length - 1].date}</span>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Metric Selector & Chart Card */}
      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {METRICS.map((m) => {
            const active = m.key === activeMetric;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => setActiveMetric(m.key)}
                className={`shrink-0 rounded-lg border px-3 py-2 text-left transition ${
                  active
                    ? 'border-[#1a73e8] bg-[#e8f0fe]'
                    : 'border-[#dadce0] bg-white hover:bg-[#f8f9fa]'
                }`}
              >
                <div className="text-[11px] text-[#5f6368]">{m.label}</div>
                <div className="mt-0.5 text-[15px] font-medium text-[#202124] tabular-nums">
                  {m.fmt(latest[m.key])}
                </div>
              </button>
            );
          })}
        </div>

        {/* SVG Chart */}
        <div className="relative mt-3">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full overflow-visible"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            <defs>
              <linearGradient id="reportArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={meta.color} stopOpacity="0.18" />
                <stop offset="100%" stopColor={meta.color} stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 0.5, 1].map((t, idx) => {
              const v = minVal + t * (maxVal - minVal);
              const y = padT + plotH - t * plotH;
              return (
                <g key={idx}>
                  <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#e8eaed" />
                  <text
                    x={padL - 6}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#5f6368] text-[10px] tabular-nums"
                  >
                    {meta.fmt(v)}
                  </text>
                </g>
              );
            })}

            <path d={areaPath} fill="url(#reportArea)" />
            <path d={linePath} fill="none" stroke={meta.color} strokeWidth="2" />

            {pts.map((p, i) => (
              <g key={p.date}>
                {(i === 0 || i === 3 || i === pts.length - 1) && (
                  <text
                    x={p.x}
                    y={height - 6}
                    textAnchor="middle"
                    className="fill-[#5f6368] text-[10px]"
                  >
                    {p.date}
                  </text>
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIdx === i ? 4.5 : 2.5}
                  fill={hoveredIdx === i ? '#ffffff' : meta.color}
                  stroke={meta.color}
                  strokeWidth={hoveredIdx === i ? 2 : 0}
                />
                <rect
                  x={p.x - plotW / 14}
                  y={padT}
                  width={plotW / 7}
                  height={plotH}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(i)}
                />
              </g>
            ))}
          </svg>

          {hoveredIdx !== null && (
            <div className="mt-1 flex items-center justify-between rounded bg-[#f8f9fa] px-3 py-1.5 text-[12px]">
              <span className="text-[#5f6368]">{pts[hoveredIdx].date}</span>
              <span className="font-medium text-[#202124] tabular-nums">
                {meta.label}: {meta.fmt(pts[hoveredIdx].val)}
              </span>
            </div>
          )}
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Breakdown Table */}
      <section className="border-y border-[#e0e0e0] bg-white">
        <div className="flex border-b border-[#e0e0e0]">
          {[
            { id: 'date', label: 'By date' },
            { id: 'adunit', label: 'By ad unit' },
            { id: 'country', label: 'By country' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setBreakdownTab(tab.id as typeof breakdownTab)}
              className={`flex-1 py-3 text-[13px] font-medium transition ${
                breakdownTab === tab.id
                  ? 'border-b-2 border-[#1a73e8] text-[#1a73e8]'
                  : 'text-[#5f6368] hover:bg-[#f8f9fa]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          {breakdownTab === 'date' && (
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#e8eaed] bg-[#f8f9fa] text-[#5f6368]">
                  <th className="px-4 py-2.5 font-medium">Date</th>
                  <th className="px-3 py-2.5 text-right font-medium">Est. earnings</th>
                  <th className="px-3 py-2.5 text-right font-medium">Requests</th>
                  <th className="px-3 py-2.5 text-right font-medium">Impr.</th>
                  <th className="px-4 py-2.5 text-right font-medium">eCPM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f3f4] tabular-nums">
                {visibleData.map((row) => (
                  <tr key={row.date}>
                    <td className="px-4 py-2.5 text-[#202124]">{row.date}</td>
                    <td className="px-3 py-2.5 text-right font-medium text-[#202124]">
                      ${row.earnings.toFixed(2)}
                    </td>
                    <td className="px-3 py-2.5 text-right text-[#5f6368]">
                      {(row.requests / 1000).toFixed(2)}k
                    </td>
                    <td className="px-3 py-2.5 text-right text-[#5f6368]">
                      {(row.impressions / 1000).toFixed(2)}k
                    </td>
                    <td className="px-4 py-2.5 text-right text-[#5f6368]">
                      ${row.ecpm.toFixed(2)}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-[#dadce0] bg-[#f8f9fa] font-medium">
                  <td className="px-4 py-2.5">Total</td>
                  <td className="px-3 py-2.5 text-right">{`$${visibleData.reduce((sum, row) => sum + row.earnings, 0).toFixed(2)}`}</td>
                  <td className="px-3 py-2.5 text-right">{formatCount(visibleData.reduce((sum, row) => sum + row.requests, 0))}</td>
                  <td className="px-3 py-2.5 text-right">{formatCount(visibleData.reduce((sum, row) => sum + row.impressions, 0))}</td>
                  <td className="px-4 py-2.5 text-right">{`$${latest.ecpm.toFixed(2)}`}</td>
                </tr>
              </tbody>
            </table>
          )}

          {breakdownTab === 'adunit' && (
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#e8eaed] bg-[#f8f9fa] text-[#5f6368]">
                  <th className="px-4 py-2.5 font-medium">Ad unit</th>
                  <th className="px-3 py-2.5 text-right font-medium">Est. earnings</th>
                  <th className="px-3 py-2.5 text-right font-medium">Match</th>
                  <th className="px-4 py-2.5 text-right font-medium">eCPM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f3f4] tabular-nums">
                {adUnits.map((u) => (
                  <tr key={u.id}>
                    <td className="px-4 py-2.5">
                      <div className="text-[#202124]">{u.name}</div>
                      <div className="text-[11px] text-[#5f6368]">{u.format}</div>
                    </td>
                    <td className="px-3 py-2.5 text-right font-medium text-[#202124]">
                      ${u.earnings.toFixed(2)}
                    </td>
                    <td className="px-3 py-2.5 text-right text-[#5f6368]">{u.matchRate}</td>
                    <td className="px-4 py-2.5 text-right text-[#5f6368]">{u.ecpm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {breakdownTab === 'country' && (
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#e8eaed] bg-[#f8f9fa] text-[#5f6368]">
                  <th className="px-4 py-2.5 font-medium">Country</th>
                  <th className="px-3 py-2.5 text-right font-medium">Est. earnings</th>
                  <th className="px-3 py-2.5 text-right font-medium">Impr.</th>
                  <th className="px-4 py-2.5 text-right font-medium">eCPM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f3f4] tabular-nums">
                {COUNTRY_REPORT_DATA.map((c) => (
                  <tr key={c.country}>
                    <td className="px-4 py-2.5 text-[#202124]">{c.country}</td>
                    <td className="px-3 py-2.5 text-right font-medium text-[#202124]">
                      {c.earnings}
                    </td>
                    <td className="px-3 py-2.5 text-right text-[#5f6368]">{c.impressions}</td>
                    <td className="px-4 py-2.5 text-right text-[#5f6368]">{c.ecpm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
