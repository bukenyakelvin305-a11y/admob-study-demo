import { useState } from 'react';
import { AdMobDrawer, AdMobTopBar } from './components/AdMobChrome';
import {
  AdUnitItem,
  AppItem,
  BlockingCategory,
  CampaignItem,
  INITIAL_AD_UNITS,
  INITIAL_APPS,
  INITIAL_BLOCKING_CATEGORIES,
  INITIAL_CAMPAIGNS,
  INITIAL_MEDIATION_GROUPS,
  MediationGroup,
  PageId,
} from './data/admobData';
import { AppOverviewPage } from './pages/AppOverviewPage';
import { ReportsPage } from './pages/ReportsPage';
import {
  AddAdUnitPage,
  AdUnitsPage,
  AppsPage,
} from './pages/AppsAndAdUnitsPages';
import {
  BlockingControlsPage,
  CampaignsPage,
  MediationPage,
} from './pages/MonetizationPages';
import {
  PaymentsPage,
  PolicyCenterPage,
  SettingsPage,
} from './pages/AccountPages';
import { buildStudyData } from './utils/studyData';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [apps, setApps] = useState<AppItem[]>(INITIAL_APPS);
  const [adUnits, setAdUnits] = useState<AdUnitItem[]>(INITIAL_AD_UNITS);
  const studyData = buildStudyData();
  const latestStudyDay = studyData[studyData.length - 1];
  const studyAdUnits = adUnits.map((unit) => ({ ...unit, earnings: latestStudyDay.earnings }));

  const [mediationGroups, setMediationGroups] = useState<MediationGroup[]>(
    INITIAL_MEDIATION_GROUPS
  );
  const [campaigns, setCampaigns] = useState<CampaignItem[]>(INITIAL_CAMPAIGNS);
  const [blockingCategories, setBlockingCategories] = useState<
    BlockingCategory[]
  >(INITIAL_BLOCKING_CATEGORIES);

  const handleToggleAdUnitStatus = (id: string) => {
    setAdUnits((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === 'Active' ? 'Paused' : 'Active' }
          : u
      )
    );
  };

  const handleToggleMediationGroup = (id: string) => {
    setMediationGroups((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, status: g.status === 'Enabled' ? 'Paused' : 'Enabled' }
          : g
      )
    );
  };

  const handleToggleWaterfallSource = (groupId: string, sourceName: string) => {
    setMediationGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              waterfallSources: g.waterfallSources.map((ws) =>
                ws.name === sourceName ? { ...ws, enabled: !ws.enabled } : ws
              ),
            }
          : g
      )
    );
  };

  const handleToggleCampaign = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === 'Active' ? 'Paused' : 'Active' }
          : c
      )
    );
  };

  const handleToggleBlockingCategory = (id: string) => {
    setBlockingCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, blocked: !cat.blocked } : cat
      )
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#f1f3f4]">
      <div className="relative mx-auto min-h-screen w-full max-w-[460px] bg-[#f1f3f4] sm:border-x sm:border-[#e0e0e0]">
        <AdMobTopBar
          onOpenDrawer={() => setDrawerOpen(true)}
          onNavigate={setActivePage}
        />

        <AdMobDrawer
          open={drawerOpen}
          activePage={activePage}
          onClose={() => setDrawerOpen(false)}
          onNavigate={setActivePage}
        />

        <main className="pb-6">
          {activePage === 'overview' && (
            <AppOverviewPage adUnits={studyAdUnits} studyData={studyData} onNavigate={setActivePage} />
          )}

          {activePage === 'reports' && (
            <ReportsPage adUnits={studyAdUnits} studyData={studyData} onNavigate={setActivePage} />
          )}

          {activePage === 'apps' && (
            <AppsPage
              apps={apps}
              onAddApp={(app) => setApps((prev) => [app, ...prev])}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'ad-units' && (
            <AdUnitsPage
              adUnits={adUnits}
              onToggleStatus={handleToggleAdUnitStatus}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'add-ad-unit' && (
            <AddAdUnitPage
              onCreate={(unit) => setAdUnits((prev) => [...prev, unit])}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'mediation' && (
            <MediationPage
              groups={mediationGroups}
              onToggleGroup={handleToggleMediationGroup}
              onToggleSource={handleToggleWaterfallSource}
            />
          )}

          {activePage === 'campaigns' && (
            <CampaignsPage
              campaigns={campaigns}
              onAddCampaign={(c) => setCampaigns((prev) => [c, ...prev])}
              onToggleCampaign={handleToggleCampaign}
            />
          )}

          {activePage === 'blocking' && (
            <BlockingControlsPage
              categories={blockingCategories}
              onToggleCategory={handleToggleBlockingCategory}
            />
          )}

          {activePage === 'policy' && <PolicyCenterPage />}

          {activePage === 'payments' && <PaymentsPage />}

          {activePage === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
