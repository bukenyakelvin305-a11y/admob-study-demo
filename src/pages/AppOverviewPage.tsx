import { useState } from 'react';
import { AdUnitItem, PageId } from '../data/admobData';
import { StudyDay, formatCount } from '../utils/studyData';

function QuestionIcon({ title }: { title: string }) {
  return (
    <span
      title={title}
      className="inline-flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border border-[#757575] text-[10px] font-medium leading-none text-[#757575]"
    >
      ?
    </span>
  );
}

function Sparkline({
  prevPoints,
  currPoints,
}: {
  prevPoints: string;
  currPoints: string;
}) {
  return (
    <svg
      width="56"
      height="42"
      viewBox="0 0 56 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <polyline
        points={prevPoints}
        fill="none"
        stroke="#d2e3fc"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points={currPoints}
        fill="none"
        stroke="#3367d6"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface AppOverviewPageProps {
  adUnits: AdUnitItem[];
  onNavigate: (page: PageId) => void;
  studyData: StudyDay[];
}

export function AppOverviewPage({ adUnits, onNavigate, studyData }: AppOverviewPageProps) {
  const latest = studyData[studyData.length - 1];
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('Top performers');

  const sortedAdUnits = [...adUnits].sort((a, b) =>
    selectedFilter === 'Top performers'
      ? b.earnings - a.earnings
      : a.name.localeCompare(b.name)
  );

  return (
    <>
      {/* Subheader: App overview */}
      <div className="border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-4">
        <h1 className="text-[22px] font-normal leading-7 text-[#3c4043]">
          App overview
        </h1>
      </div>

      <div className="border-b border-[#fce8b2] bg-[#fef7e0] px-4 py-2 text-[11px] font-medium text-[#8a5a00]">
        DEMONSTRATION MODE · Simulated study data · Daily earnings target: $200
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Card 1: Ads activity performance */}
      <section className="border-y border-[#e0e0e0] bg-white">
        <div className="px-4 pt-5 pb-5">
          <h2 className="text-[18px] font-normal leading-6 text-[#202124]">
            Ads activity performance
          </h2>

          {/* 2-column metrics grid */}
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6">
            {/* 1. Est. earnings */}
            <div className="flex items-center justify-between pr-1">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#5f6368]">
                  <span>Est. earnings</span>
                  <QuestionIcon title="Estimated earnings" />
                </div>
                <div className="mt-2 text-[22px] font-normal leading-7 tracking-[-0.01em] text-[#202124] tabular-nums">
                  {`$${latest.earnings.toFixed(2)}`}
                </div>
                <div className="mt-1.5 text-[12px] leading-4 text-[#a52714] tabular-nums">
                  Daily study target
                </div>
              </div>
              <Sparkline
                prevPoints="2,18 11,17 20,7 29,22 38,23 47,26 54,23"
                currPoints="2,38 11,36 20,33 29,38 38,39 47,36 54,38"
              />
            </div>

            {/* 2. Requests */}
            <div className="flex items-center justify-between pl-1">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#5f6368]">
                  <span>Requests</span>
                  <QuestionIcon title="Ad requests" />
                </div>
                <div className="mt-2 text-[22px] font-normal leading-7 tracking-[-0.01em] text-[#202124] tabular-nums">
                  {formatCount(latest.requests)}
                </div>
                <div className="mt-1.5 text-[12px] leading-4 text-[#2e7d32] tabular-nums">
                  +2.5% vs. previous day
                </div>
              </div>
              <Sparkline
                prevPoints="2,30 11,26 20,17 29,12 38,36 47,29 54,19"
                currPoints="2,29 11,24 20,16 29,20 38,38 47,27 54,7"
              />
            </div>

            {/* 3. Impr. */}
            <div className="flex items-center justify-between pr-1">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#5f6368]">
                  <span>Impr.</span>
                  <QuestionIcon title="Impressions" />
                </div>
                <div className="mt-2 text-[22px] font-normal leading-7 tracking-[-0.01em] text-[#202124] tabular-nums">
                  {formatCount(latest.impressions)}
                </div>
                <div className="mt-1.5 text-[12px] leading-4 text-[#a52714] tabular-nums">
                  +2.5% vs. previous day
                </div>
              </div>
              <Sparkline
                prevPoints="2,26 11,23 20,17 29,12 38,36 47,30 54,22"
                currPoints="2,28 11,26 20,19 29,21 38,38 47,25 54,11"
              />
            </div>

            {/* 4. Match rate */}
            <div className="flex items-center justify-between pl-1">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#5f6368]">
                  <span>Match rate</span>
                  <QuestionIcon title="Match rate" />
                </div>
                <div className="mt-2 text-[22px] font-normal leading-7 tracking-[-0.01em] text-[#202124] tabular-nums">
                  {`${latest.matchRate.toFixed(2)}%`}
                </div>
                <div className="mt-1.5 text-[12px] leading-4 text-[#a52714] tabular-nums">
                  Stable study assumption
                </div>
              </div>
              <Sparkline
                prevPoints="2,18 11,12 20,12 29,18 38,20 47,25 54,38"
                currPoints="2,24 11,25 20,22 29,13 38,19 47,16 54,28"
              />
            </div>

            {/* 5. eCPM */}
            <div className="flex items-center justify-between pr-1">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[12.5px] text-[#5f6368]">
                  <span>RPM</span>
                  <QuestionIcon title="Estimated revenue per thousand impressions" />
                </div>
                <div className="mt-2 text-[22px] font-normal leading-7 tracking-[-0.01em] text-[#202124] tabular-nums">
                  {`$${latest.ecpm.toFixed(2)}`}
                </div>
                <div className="mt-1.5 text-[12px] leading-4 text-[#a52714] tabular-nums">
                  Calculated from earnings and impressions
                </div>
              </div>
              <Sparkline
                prevPoints="2,18 11,21 20,11 29,24 38,23 47,24 54,23"
                currPoints="2,38 11,36 20,34 29,38 38,39 47,36 54,38"
              />
            </div>

            <div className="flex items-center justify-between pr-1">
              <div className="min-w-0">
                <div className="text-[12.5px] text-[#5f6368]">Clicks</div>
                <div className="mt-2 text-[22px] font-normal text-[#202124] tabular-nums">{formatCount(latest.clicks)}</div>
                <div className="mt-1.5 text-[12px] text-[#188038]">CTR {(latest.clicks / latest.impressions * 100).toFixed(2)}%</div>
              </div>
            </div>
            <div className="flex items-center justify-between pl-1">
              <div className="min-w-0">
                <div className="text-[12.5px] text-[#5f6368]">Page views</div>
                <div className="mt-2 text-[22px] font-normal text-[#202124] tabular-nums">{formatCount(latest.pageViews)}</div>
                <div className="mt-1.5 text-[12px] text-[#188038]">Daily study data</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#e0e0e0] px-4 py-3.5">
          <button
            type="button"
            onClick={() => onNavigate('reports')}
            className="text-[14px] font-medium text-[#1a73e8] hover:underline"
          >
            View report
          </button>
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Card 2: Ad unit performance */}
      <section className="border-y border-[#e0e0e0] bg-white">
        <div className="px-4 pt-5">
          <h2 className="text-[18px] font-normal leading-6 text-[#202124]">
            Ad unit performance
          </h2>
          <p className="mt-1 text-[12.5px] text-[#5f6368]">
            By total estimated earnings
          </p>

          {/* Dropdown */}
          <div className="relative mt-4 inline-block">
            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              className="flex h-[42px] min-w-[162px] items-center justify-between gap-4 rounded-[4px] border border-[#bdbdbd] bg-white px-4 text-[14px] font-normal text-[#202124] hover:border-[#757575]"
            >
              <span>{selectedFilter}</span>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M0 0.5L5 5.5L10 0.5H0Z" fill="#5f6368" />
              </svg>
            </button>

            {filterOpen && (
              <div className="absolute left-0 top-[46px] z-10 w-full rounded-[4px] border border-[#dadce0] bg-white py-1 shadow-md">
                {['Top performers', 'Top movers'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSelectedFilter(option);
                      setFilterOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left text-[13.5px] hover:bg-[#f1f3f4] ${
                      selectedFilter === option
                        ? 'bg-[#e8f0fe] text-[#1a73e8]'
                        : 'text-[#202124]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Ad unit row with horizontal scroll track */}
        <div className="mt-3 overflow-x-auto ad-unit-scroll pb-1">
          {sortedAdUnits.map((unit) => (
            <div
              key={unit.id}
              onClick={() => onNavigate('ad-units')}
              className="flex min-w-[490px] cursor-pointer items-start justify-between px-4 py-3 hover:bg-[#fafafa]"
            >
              <div>
                <div className="text-[14px] font-normal text-[#202124]">
                  {unit.name}
                </div>
                <div className="mt-0.5 text-[12px] text-[#5f6368]">
                  {unit.format}
                </div>
              </div>
              <div className="pr-16 text-left">
                <div className="text-[14px] font-normal text-[#202124] tabular-nums">
                  ${unit.earnings.toFixed(2)}
                </div>
                <div className="mt-0.5 text-[12px] text-[#a52714] tabular-nums">
                  {unit.earningsDelta}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-7 border-t border-[#e0e0e0] px-4 py-3.5">
          <button
            type="button"
            onClick={() => onNavigate('reports')}
            className="text-[14px] font-medium text-[#1a73e8] hover:underline"
          >
            View report
          </button>
          <button
            type="button"
            onClick={() => onNavigate('add-ad-unit')}
            className="text-[14px] font-medium text-[#1a73e8] hover:underline"
          >
            Add ad unit
          </button>
        </div>
      </section>
    </>
  );
}
