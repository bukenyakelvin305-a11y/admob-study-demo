import { useState } from 'react';
import {
  Bell,
  FileBarChart2,
  Home,
  Layers,
  LayoutGrid,
  Megaphone,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  Smartphone,
  Wallet,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PageId } from '../data/admobData';

export function AdMobLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M18 6C24.6274 6 30 11.3726 30 18V27.2C30 28.7464 28.7464 30 27.2 30C25.6536 30 24.4 28.7464 24.4 27.2V18C24.4 14.4654 21.5346 11.6 18 11.6V6Z"
        fill="#FBBC04"
      />
      <path
        d="M18 6C11.3726 6 6 11.3726 6 18C6 23.6227 9.86694 28.3422 15.0853 29.6448C16.5858 30.0193 18.1068 29.1066 18.4813 27.6061C18.8559 26.1056 17.9432 24.5846 16.4427 24.2101C13.6626 23.5161 11.6 20.9987 11.6 18C11.6 14.4654 14.4654 11.6 18 11.6V6Z"
        fill="#EA4335"
      />
      <circle cx="27.2" cy="27.2" r="2.8" fill="#4285F4" />
    </svg>
  );
}

interface TopBarProps {
  onOpenDrawer: () => void;
  onNavigate: (page: PageId) => void;
}

export function AdMobTopBar({ onOpenDrawer, onNavigate }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <header className="relative z-30 flex h-[56px] items-center justify-between border-b border-[#e0e0e0] bg-white px-4">
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f1f3f4]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 6H21M3 12H21M3 18H21"
              stroke="#5f6368"
              strokeWidth="2"
              strokeLinecap="square"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="flex items-center gap-2 text-left"
        >
          <AdMobLogo />
          <div className="flex items-baseline gap-1 text-[20px] leading-none tracking-[-0.015em] text-[#5f6368]">
            <span className="font-medium">Google</span>
            <span className="font-normal">AdMob</span>
          </div>
        </button>
      </div>

      <div className="flex items-center gap-3.5">
        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v);
              setAccountOpen(false);
            }}
            aria-label="Notifications"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f1f3f4]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5f6368"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-10 z-40 w-[300px] rounded-lg border border-[#dadce0] bg-white shadow-lg">
              <div className="flex items-center justify-between border-b border-[#e8eaed] px-4 py-2.5">
                <span className="text-[13.5px] font-medium text-[#202124]">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="text-[#5f6368] hover:text-[#202124]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="divide-y divide-[#f1f3f4] text-[12.5px]">
                <div className="flex gap-2.5 px-4 py-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1e8e3e]" />
                  <div>
                    <div className="font-medium text-[#202124]">
                      app-ads.txt verified
                    </div>
                    <div className="mt-0.5 text-[#5f6368]">
                      Torch Flashlight app-ads.txt file was crawled and verified.
                    </div>
                  </div>
                </div>
                <div className="flex gap-2.5 px-4 py-3">
                  <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#1a73e8]" />
                  <div>
                    <div className="font-medium text-[#202124]">
                      Payment threshold reached
                    </div>
                    <div className="mt-0.5 text-[#5f6368]">
                      Estimated balance ($5785.46) is eligible for the next cycle.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Teal user avatar */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setAccountOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#00796b]"
            aria-label="Account"
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="13.5" r="5.2" fill="#b2dfdb" />
              <path
                d="M7.5 31C8.8 25.3 13 22 18 22C23 22 27.2 25.3 28.5 31"
                fill="#b2dfdb"
              />
            </svg>
          </button>

          {accountOpen && (
            <div className="absolute right-0 top-11 z-40 w-[260px] rounded-lg border border-[#dadce0] bg-white p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#00796b]">
                  <svg width="40" height="40" viewBox="0 0 36 36" fill="none">
                    <circle cx="18" cy="13.5" r="5.2" fill="#b2dfdb" />
                    <path
                      d="M7.5 31C8.8 25.3 13 22 18 22C23 22 27.2 25.3 28.5 31"
                      fill="#b2dfdb"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-medium text-[#202124]">
                    Torch Publisher
                  </div>
                  <div className="truncate text-[12px] text-[#5f6368]">
                    publisher@torchapp.io
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded bg-[#f8f9fa] px-2.5 py-2 text-[11.5px] text-[#5f6368]">
                Publisher ID:{' '}
                <span className="font-mono text-[#202124]">pub-8492014829301425</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(false);
                  onNavigate('settings');
                }}
                className="mt-3 w-full rounded border border-[#dadce0] py-1.5 text-[12.5px] font-medium text-[#1a73e8] hover:bg-[#f8f9fa]"
              >
                Account settings
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

const DRAWER_ITEMS: { id: PageId; label: string; icon: typeof Home }[] = [
  { id: 'overview', label: 'Home', icon: Home },
  { id: 'apps', label: 'Apps', icon: Smartphone },
  { id: 'ad-units', label: 'Ad units', icon: LayoutGrid },
  { id: 'mediation', label: 'Mediation', icon: Layers },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
  { id: 'blocking', label: 'Blocking controls', icon: SlidersHorizontal },
  { id: 'policy', label: 'Policy center', icon: ShieldAlert },
  { id: 'payments', label: 'Payments', icon: Wallet },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface DrawerProps {
  open: boolean;
  activePage: PageId;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function AdMobDrawer({ open, activePage, onClose, onNavigate }: DrawerProps) {
  if (!open) return null;

  const normalizedActive = activePage === 'add-ad-unit' ? 'ad-units' : activePage;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-[272px] flex-col bg-white shadow-xl">
        <div className="flex h-[56px] items-center justify-between border-b border-[#e0e0e0] px-4">
          <div className="flex items-center gap-2">
            <AdMobLogo />
            <div className="flex items-baseline gap-1 text-[19px] leading-none text-[#5f6368]">
              <span className="font-medium">Google</span>
              <span className="font-normal">AdMob</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#5f6368] hover:bg-[#f1f3f4]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Selected app pill */}
        <div className="border-b border-[#e8eaed] px-4 py-3">
          <div className="text-[11px] font-medium uppercase tracking-wider text-[#5f6368]">
            Current App
          </div>
          <div className="mt-1 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[#1a73e8] text-[11px] font-semibold text-white">
              TF
            </div>
            <div>
              <div className="text-[13px] font-medium text-[#202124]">
                Torch Flashlight
              </div>
              <div className="text-[11px] text-[#5f6368]">Android</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-2 pr-3">
          {DRAWER_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = normalizedActive === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`flex w-full items-center gap-3.5 rounded-r-full px-5 py-2.5 text-left text-[13.5px] font-medium transition ${
                  isActive
                    ? 'bg-[#e8f0fe] text-[#1967d2]'
                    : 'text-[#3c4043] hover:bg-[#f1f3f4]'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] ${
                    isActive ? 'text-[#1967d2]' : 'text-[#5f6368]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#e8eaed] px-4 py-3 text-[11.5px] text-[#5f6368]">
          <div>Publisher ID: pub-8492014829301425</div>
        </div>
      </aside>
    </div>
  );
}
