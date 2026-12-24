import { useState } from 'react';
import { Layers, Megaphone, Plus, ShieldCheck } from 'lucide-react';
import {
  BlockingCategory,
  CampaignItem,
  MediationGroup,
} from '../data/admobData';

interface MediationPageProps {
  groups: MediationGroup[];
  onToggleGroup: (id: string) => void;
  onToggleSource: (groupId: string, sourceName: string) => void;
}

export function MediationPage({
  groups,
  onToggleGroup,
  onToggleSource,
}: MediationPageProps) {
  return (
    <div>
      <div className="border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <h1 className="text-[20px] font-normal text-[#3c4043]">Mediation</h1>
        <p className="mt-0.5 text-[12px] text-[#5f6368]">
          Maximize revenue with bidding and waterfall ad sources
        </p>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <div className="space-y-3">
        {groups.map((g) => (
          <section
            key={g.id}
            className="border-y border-[#e0e0e0] bg-white p-4 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-2.5">
                <Layers className="mt-0.5 h-5 w-5 text-[#1a73e8]" />
                <div>
                  <div className="text-[15px] font-medium text-[#202124]">
                    {g.name}
                  </div>
                  <div className="text-[12px] text-[#5f6368]">
                    {g.format} &bull; {g.platform} &bull; {g.adUnitsCount} ad unit
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleGroup(g.id)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  g.status === 'Enabled'
                    ? 'bg-[#e6f4ea] text-[#137333]'
                    : 'bg-[#f1f3f4] text-[#5f6368]'
                }`}
              >
                {g.status}
              </button>
            </div>

            <div>
              <div className="text-[12px] font-medium text-[#5f6368]">
                Bidding ad sources
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {g.biddingSources.map((src) => (
                  <span
                    key={src}
                    className="rounded-full border border-[#dadce0] bg-[#f8f9fa] px-2.5 py-1 text-[11.5px] text-[#202124]"
                  >
                    {src}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[12px] font-medium text-[#5f6368]">
                Waterfall ad sources
              </div>
              <div className="mt-2 divide-y divide-[#f1f3f4] rounded border border-[#e0e0e0]">
                {g.waterfallSources.map((ws) => (
                  <div
                    key={ws.name}
                    className="flex items-center justify-between px-3 py-2.5 text-[13px]"
                  >
                    <div>
                      <div className="text-[#202124]">{ws.name}</div>
                      <div className="text-[11.5px] text-[#5f6368] tabular-nums">
                        eCPM floor: {ws.ecpm}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSource(g.id, ws.name)}
                      className={`h-5 w-9 rounded-full p-0.5 transition ${
                        ws.enabled ? 'bg-[#1a73e8]' : 'bg-[#bdbdbd]'
                      }`}
                      aria-label={`Toggle ${ws.name}`}
                    >
                      <span
                        className={`block h-4 w-4 rounded-full bg-white transition ${
                          ws.enabled ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

interface CampaignsPageProps {
  campaigns: CampaignItem[];
  onAddCampaign: (c: CampaignItem) => void;
  onToggleCampaign: (id: string) => void;
}

export function CampaignsPage({
  campaigns,
  onAddCampaign,
  onToggleCampaign,
}: CampaignsPageProps) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState<CampaignItem['type']>('House ad');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAddCampaign({
      id: `camp-${Date.now()}`,
      name: name.trim(),
      type,
      status: 'Active',
      impressions: '0',
      clicks: '0',
      ctr: '0.00%',
      goal: '5% impression share',
    });
    setName('');
    setCreating(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <div>
          <h1 className="text-[20px] font-normal text-[#3c4043]">Campaigns</h1>
          <p className="text-[12px] text-[#5f6368]">
            Cross-promote apps or run direct-sold deals
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating((v) => !v)}
          className="inline-flex items-center gap-1 rounded bg-[#1a73e8] px-3 py-1.5 text-[12.5px] font-medium text-white"
        >
          <Plus className="h-4 w-4" />
          New
        </button>
      </div>

      {creating && (
        <form
          onSubmit={handleCreate}
          className="border-b border-[#e0e0e0] bg-white p-4 space-y-3"
        >
          <div className="text-[14px] font-medium text-[#202124]">
            Create house ad campaign
          </div>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Campaign name"
            className="w-full rounded border border-[#bdbdbd] px-3 py-2 text-[13.5px] outline-none focus:border-[#1a73e8]"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as CampaignItem['type'])}
            className="w-full rounded border border-[#bdbdbd] bg-white px-3 py-2 text-[13.5px] outline-none"
          >
            <option value="House ad">House ad</option>
            <option value="Mediated house ad">Mediated house ad</option>
            <option value="Direct sold">Direct sold</option>
          </select>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreating(false)}
              className="px-3 py-1.5 text-[13px] text-[#5f6368]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1a73e8] px-4 py-1.5 text-[13px] font-medium text-white"
            >
              Save
            </button>
          </div>
        </form>
      )}

      <div className="h-[10px] bg-[#f1f3f4]" />

      <div className="divide-y divide-[#e0e0e0] border-y border-[#e0e0e0] bg-white">
        {campaigns.map((c) => (
          <div key={c.id} className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-2.5">
                <Megaphone className="mt-0.5 h-4 w-4 text-[#1a73e8]" />
                <div>
                  <div className="text-[14.5px] font-medium text-[#202124]">
                    {c.name}
                  </div>
                  <div className="text-[12px] text-[#5f6368]">
                    {c.type} &bull; {c.goal}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleCampaign(c.id)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  c.status === 'Active'
                    ? 'bg-[#e6f4ea] text-[#137333]'
                    : 'bg-[#f1f3f4] text-[#5f6368]'
                }`}
              >
                {c.status}
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-[12px] tabular-nums">
              <div>
                <div className="text-[#5f6368]">Impressions</div>
                <div className="font-medium text-[#202124]">{c.impressions}</div>
              </div>
              <div>
                <div className="text-[#5f6368]">Clicks</div>
                <div className="font-medium text-[#202124]">{c.clicks}</div>
              </div>
              <div>
                <div className="text-[#5f6368]">CTR</div>
                <div className="font-medium text-[#202124]">{c.ctr}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface BlockingControlsPageProps {
  categories: BlockingCategory[];
  onToggleCategory: (id: string) => void;
}

export function BlockingControlsPage({
  categories,
  onToggleCategory,
}: BlockingControlsPageProps) {
  const [blockedUrls, setBlockedUrls] = useState<string[]>([
    'spam-downloads.example.com',
  ]);
  const [urlInput, setUrlInput] = useState('');

  const addUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput.trim();
    if (!cleaned || blockedUrls.includes(cleaned)) return;
    setBlockedUrls((prev) => [cleaned, ...prev]);
    setUrlInput('');
  };

  return (
    <div>
      <div className="border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <h1 className="text-[20px] font-normal text-[#3c4043]">
          Blocking controls
        </h1>
        <p className="mt-0.5 text-[12px] text-[#5f6368]">
          Control which ads appear in Torch Flashlight
        </p>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Ad review center card */}
      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 text-[#137333]" />
          <div>
            <div className="text-[15px] font-medium text-[#202124]">
              Ad review center
            </div>
            <p className="mt-1 text-[12.5px] text-[#5f6368]">
              Review individual ads shown in your app. All creatives served in the
              last 7 days passed automated brand-safety checks.
            </p>
          </div>
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Category Controls */}
      <section className="border-y border-[#e0e0e0] bg-white">
        <div className="border-b border-[#e8eaed] px-4 py-3">
          <h2 className="text-[15px] font-medium text-[#202124]">
            Sensitive &amp; general categories
          </h2>
        </div>
        <div className="divide-y divide-[#f1f3f4]">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between px-4 py-3"
            >
              <div>
                <div className="text-[13.5px] text-[#202124]">{cat.name}</div>
                <div className="text-[11.5px] text-[#5f6368]">
                  {cat.group} &bull; {cat.imprShare} impr. share
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleCategory(cat.id)}
                className={`rounded-full px-3 py-1 text-[11.5px] font-medium transition ${
                  cat.blocked
                    ? 'bg-[#fce8e6] text-[#c5221f]'
                    : 'bg-[#e6f4ea] text-[#137333]'
                }`}
              >
                {cat.blocked ? 'Blocked' : 'Allowed'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <div className="h-[10px] bg-[#f1f3f4]" />

      {/* Advertiser URLs */}
      <section className="border-y border-[#e0e0e0] bg-white p-4">
        <h2 className="text-[15px] font-medium text-[#202124]">
          Advertiser URLs
        </h2>
        <form onSubmit={addUrl} className="mt-3 flex gap-2">
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Add domain to block (e.g. ads.example.com)"
            className="flex-1 rounded border border-[#bdbdbd] px-3 py-1.5 text-[13px] outline-none focus:border-[#1a73e8]"
          />
          <button
            type="submit"
            className="rounded bg-[#1a73e8] px-3.5 py-1.5 text-[13px] font-medium text-white"
          >
            Block
          </button>
        </form>
        <div className="mt-3 space-y-1.5">
          {blockedUrls.map((url) => (
            <div
              key={url}
              className="flex items-center justify-between rounded bg-[#f8f9fa] px-3 py-1.5 text-[12.5px]"
            >
              <span className="text-[#202124]">{url}</span>
              <button
                type="button"
                onClick={() =>
                  setBlockedUrls((prev) => prev.filter((u) => u !== url))
                }
                className="text-[12px] font-medium text-[#1a73e8]"
              >
                Unblock
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
