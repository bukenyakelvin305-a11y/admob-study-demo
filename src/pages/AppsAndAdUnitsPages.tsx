import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Plus,
  Search,
  Smartphone,
} from 'lucide-react';
import { AdUnitItem, AppItem, PageId } from '../data/admobData';

interface AppsPageProps {
  apps: AppItem[];
  onAddApp: (app: AppItem) => void;
  onNavigate: (page: PageId) => void;
}

export function AppsPage({ apps, onAddApp, onNavigate }: AppsPageProps) {
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPlatform, setNewPlatform] = useState<'Android' | 'iOS'>('Android');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = apps.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.packageName.toLowerCase().includes(search.toLowerCase())
  );

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleCreateApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const slug = newName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '.');
    onAddApp({
      id: `app-${Date.now()}`,
      name: newName.trim(),
      platform: newPlatform,
      packageName:
        newPlatform === 'Android'
          ? `com.${slug}.android`
          : `id${Math.floor(6000000000 + Math.random() * 999999999)}`,
      appId: `ca-app-pub-8492014829301425~${Math.floor(1000000000 + Math.random() * 8999999999)}`,
      approvalStatus: 'Getting ready',
      appAdsTxtStatus: 'Not found',
      earnings: '$0.00',
      requests: '0',
      impressions: '0',
      matchRate: '0.00%',
      ecpm: '$0.00',
    });
    setNewName('');
    setShowAdd(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <h1 className="text-[20px] font-normal text-[#3c4043]">Apps</h1>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded bg-[#1a73e8] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#1557b0]"
        >
          <Plus className="h-4 w-4" />
          Add app
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleCreateApp}
          className="border-b border-[#e0e0e0] bg-white p-4 space-y-3"
        >
          <div className="text-[14px] font-medium text-[#202124]">
            Set up a new app
          </div>
          <div>
            <label className="block text-[12px] text-[#5f6368]">Platform</label>
            <div className="mt-1 flex gap-2">
              {(['Android', 'iOS'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setNewPlatform(p)}
                  className={`rounded border px-3 py-1.5 text-[12.5px] font-medium ${
                    newPlatform === p
                      ? 'border-[#1a73e8] bg-[#e8f0fe] text-[#1a73e8]'
                      : 'border-[#dadce0] text-[#5f6368]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[12px] text-[#5f6368]">App name</label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Torch Pro"
              className="mt-1 w-full rounded border border-[#bdbdbd] px-3 py-2 text-[13.5px] outline-none focus:border-[#1a73e8]"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="rounded px-3 py-1.5 text-[13px] font-medium text-[#5f6368] hover:bg-[#f1f3f4]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-[#1a73e8] px-4 py-1.5 text-[13px] font-medium text-white"
            >
              Add app
            </button>
          </div>
        </form>
      )}

      <div className="border-b border-[#e0e0e0] bg-white px-4 py-2.5">
        <div className="relative flex items-center">
          <Search className="pointer-events-none absolute left-2.5 h-4 w-4 text-[#5f6368]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter apps by name or package"
            className="w-full rounded bg-[#f1f3f4] py-1.5 pl-8 pr-3 text-[13px] outline-none focus:bg-white focus:ring-1 focus:ring-[#1a73e8]"
          />
        </div>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <div className="divide-y divide-[#e0e0e0] border-y border-[#e0e0e0] bg-white">
        {filtered.map((app) => (
          <div key={app.id} className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e8f0fe] text-[#1a73e8]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('overview')}
                    className="text-left text-[15px] font-medium text-[#1a73e8] hover:underline"
                  >
                    {app.name}
                  </button>
                  <div className="text-[12px] text-[#5f6368]">
                    {app.platform} &bull; {app.packageName}
                  </div>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  app.approvalStatus === 'Ready'
                    ? 'bg-[#e6f4ea] text-[#137333]'
                    : 'bg-[#fef7e0] text-[#b06000]'
                }`}
              >
                <CheckCircle2 className="h-3 w-3" />
                {app.approvalStatus}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between rounded bg-[#f8f9fa] px-3 py-2 text-[11.5px]">
              <span className="truncate font-mono text-[#5f6368]">{app.appId}</span>
              <button
                type="button"
                onClick={() => handleCopy(app.appId, app.id)}
                className="ml-2 inline-flex shrink-0 items-center gap-1 font-medium text-[#1a73e8]"
              >
                {copiedId === app.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy ID
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-[12px]">
              <div>
                <div className="text-[#5f6368]">Est. earnings</div>
                <div className="font-medium text-[#202124] tabular-nums">
                  {app.earnings}
                </div>
              </div>
              <div>
                <div className="text-[#5f6368]">Impr.</div>
                <div className="font-medium text-[#202124] tabular-nums">
                  {app.impressions}
                </div>
              </div>
              <div>
                <div className="text-[#5f6368]">app-ads.txt</div>
                <div className="font-medium text-[#137333]">{app.appAdsTxtStatus}</div>
              </div>
            </div>

            <div className="mt-3 flex gap-5 border-t border-[#f1f3f4] pt-2.5 text-[13px] font-medium text-[#1a73e8]">
              <button type="button" onClick={() => onNavigate('overview')}>
                App overview
              </button>
              <button type="button" onClick={() => onNavigate('ad-units')}>
                Ad units
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface AdUnitsPageProps {
  adUnits: AdUnitItem[];
  onToggleStatus: (id: string) => void;
  onNavigate: (page: PageId) => void;
}

export function AdUnitsPage({
  adUnits,
  onToggleStatus,
  onNavigate,
}: AdUnitsPageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div>
      <div className="flex items-center justify-between border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#e8eaed]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-[19px] font-normal text-[#3c4043]">Ad units</h1>
            <p className="text-[11.5px] text-[#5f6368]">Torch Flashlight</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('add-ad-unit')}
          className="inline-flex items-center gap-1.5 rounded bg-[#1a73e8] px-3 py-1.5 text-[13px] font-medium text-white hover:bg-[#1557b0]"
        >
          <Plus className="h-4 w-4" />
          Add ad unit
        </button>
      </div>

      <div className="h-[10px] bg-[#f1f3f4]" />

      <div className="divide-y divide-[#e0e0e0] border-y border-[#e0e0e0] bg-white">
        {adUnits.map((unit) => (
          <div key={unit.id} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[15px] font-medium text-[#202124]">
                  {unit.name}
                </div>
                <div className="mt-0.5 text-[12px] text-[#5f6368]">
                  {unit.format} &bull; {unit.appName}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleStatus(unit.id)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  unit.status === 'Active'
                    ? 'bg-[#e6f4ea] text-[#137333]'
                    : 'bg-[#f1f3f4] text-[#5f6368]'
                }`}
              >
                {unit.status}
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between rounded bg-[#f8f9fa] px-3 py-2 text-[11.5px]">
              <span className="truncate font-mono text-[#5f6368]">
                {unit.adUnitId}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(unit.adUnitId, unit.id)}
                className="ml-2 inline-flex shrink-0 items-center gap-1 font-medium text-[#1a73e8]"
              >
                {copiedId === unit.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2 text-[12px] tabular-nums">
              <div>
                <div className="text-[#5f6368]">Est. earnings</div>
                <div className="font-medium text-[#202124]">
                  ${unit.earnings.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-[#5f6368]">Requests</div>
                <div className="font-medium text-[#202124]">{unit.requests}</div>
              </div>
              <div>
                <div className="text-[#5f6368]">Match rate</div>
                <div className="font-medium text-[#202124]">{unit.matchRate}</div>
              </div>
              <div>
                <div className="text-[#5f6368]">eCPM</div>
                <div className="font-medium text-[#202124]">{unit.ecpm}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface AddAdUnitPageProps {
  onCreate: (unit: AdUnitItem) => void;
  onNavigate: (page: PageId) => void;
}

const FORMATS: {
  format: AdUnitItem['format'];
  desc: string;
}[] = [
  { format: 'Banner', desc: 'Rectangular ads that occupy a portion of an app screen.' },
  { format: 'Interstitial', desc: 'Full-page ads that appear at natural breaks or transitions.' },
  { format: 'Rewarded', desc: 'Full-screen video ads that reward users for watching.' },
  { format: 'Native advanced', desc: 'Customizable ads that match the look and feel of your app.' },
  { format: 'App open', desc: 'Ads shown when users open or switch back to your app.' },
];

export function AddAdUnitPage({ onCreate, onNavigate }: AddAdUnitPageProps) {
  const [selectedFormat, setSelectedFormat] =
    useState<AdUnitItem['format'] | null>(null);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFormat || !name.trim()) return;
    onCreate({
      id: `au-${Date.now()}`,
      name: name.trim(),
      format: selectedFormat,
      adUnitId: `ca-app-pub-8492014829301425/${Math.floor(1000000000 + Math.random() * 8999999999)}`,
      appName: 'Torch Flashlight',
      status: 'Active',
      earnings: 0,
      earningsDelta: '$0.00 (0.00%)',
      requests: '0',
      impressions: '0',
      matchRate: '0.00%',
      ecpm: '$0.00',
    });
    onNavigate('ad-units');
  };

  return (
    <div>
      <div className="flex items-center gap-2 border-b border-[#e0e0e0] bg-[#f8f9fa] px-4 py-3.5">
        <button
          type="button"
          onClick={() => onNavigate('ad-units')}
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#e8eaed]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="text-[19px] font-normal text-[#3c4043]">Add ad unit</h1>
      </div>

      <div className="p-4">
        {!selectedFormat ? (
          <div className="space-y-3">
            <p className="text-[13px] text-[#5f6368]">
              Select an ad format for Torch Flashlight
            </p>
            {FORMATS.map((f) => (
              <div
                key={f.format}
                className="rounded-lg border border-[#dadce0] bg-white p-4"
              >
                <div className="text-[15px] font-medium text-[#202124]">
                  {f.format}
                </div>
                <p className="mt-1 text-[12.5px] text-[#5f6368]">{f.desc}</p>
                <button
                  type="button"
                  onClick={() => setSelectedFormat(f.format)}
                  className="mt-3 rounded border border-[#dadce0] px-4 py-1.5 text-[13px] font-medium text-[#1a73e8] hover:bg-[#e8f0fe]"
                >
                  Select
                </button>
              </div>
            ))}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-[#dadce0] bg-white p-4 space-y-4"
          >
            <div>
              <span className="rounded bg-[#e8f0fe] px-2 py-0.5 text-[11.5px] font-medium text-[#1a73e8]">
                {selectedFormat}
              </span>
              <h2 className="mt-2 text-[16px] font-medium text-[#202124]">
                Configure ad unit
              </h2>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#5f6368]">
                Ad unit name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={`e.g. ${selectedFormat.toLowerCase().replace(/\s+/g, '_')}_torch_android`}
                className="mt-1.5 w-full rounded border border-[#bdbdbd] px-3 py-2 text-[14px] outline-none focus:border-[#1a73e8]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedFormat(null)}
                className="rounded px-3 py-1.5 text-[13px] font-medium text-[#5f6368] hover:bg-[#f1f3f4]"
              >
                Back
              </button>
              <button
                type="submit"
                className="rounded bg-[#1a73e8] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[#1557b0]"
              >
                Create ad unit
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
