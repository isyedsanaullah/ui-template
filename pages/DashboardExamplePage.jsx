'use client';

import { useState, useMemo } from 'react';
import {
  Add01Icon,
  Settings01Icon,
  UserGroupIcon,
  CreditCardIcon,
  ChartHistogramIcon,
  Building03Icon,
} from '@hugeicons/core-free-icons';
import ThemeProvider, { useTheme } from '../theme/ThemeProvider';
import MainTemplate from '../layout/MainTemplate';
import TabsWithGraphs from '../components/TabsWithGraphs';
import { ResponsiveTabs } from '../components/TabsWithoutGraphs';
import FilterToolbar from '../components/SearchAndFilters';
import { TableHeader, DataTable, Pagination } from '../components/TablesAndPagination';
import { StatStrip, AlertBox } from '../components/BoxesAndCards';
import { Button, ButtonShowcase } from '../components/Buttons';
import { SlideOverModal, CenteredModal, ModalsShowcase } from '../components/ModalsView';
import { Field, Select, SampleFormCard } from '../components/Forms';
import { ComparisonBarChart, AllocationDonutChart } from '../components/Graphs';

const SAMPLE_ROWS = [
  { id: '1', name: 'Beacon Science College', email: 'admin@beacon.edu', city: 'Lahore', code: 'BSC-01', phone: '+92 300 1234567', status: 'active', plan: 'premium', renewalDate: 'Dec 18, 2026' },
  { id: '2', name: 'Crescent Tech Institute', email: 'office@crescent.edu', city: 'Islamabad', code: 'CTI-02', phone: '+92 321 7654321', status: 'active', plan: 'standard', renewalDate: 'Jan 04, 2027' },
  { id: '3', name: 'Horizon Commerce Academy', email: 'info@horizon.edu', city: 'Karachi', code: 'HCA-03', phone: '+92 333 9988776', status: 'expired', plan: 'starter', renewalDate: 'Nov 10, 2026' },
  { id: '4', name: 'Summit Medical Prep', email: 'dean@summit.edu', city: 'Rawalpindi', code: 'SMP-04', phone: '+92 345 1122334', status: 'suspended', plan: 'standard', renewalDate: 'Oct 28, 2026' },
];

function DashboardContent() {
  const { plan, setPlan } = useTheme();
  const [activePath, setActivePath] = useState('/dashboard');
  const [selectedCard, setSelectedCard] = useState(null);
  const [activeSectionTab, setActiveSectionTab] = useState('overview');

  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('');
  const [expiringOnly, setExpiringOnly] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [page, setPage] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [centeredOpen, setCenteredOpen] = useState(false);

  const filteredRows = useMemo(() => {
    return SAMPLE_ROWS.filter((r) => {
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q || r.name.toLowerCase().includes(q) || r.code.toLowerCase().includes(q) || r.city.toLowerCase().includes(q);
      const matchPlan = !planFilter || r.plan === planFilter;
      const matchCard =
        !selectedCard ||
        (selectedCard === 'active' && r.status === 'active') ||
        (selectedCard === 'suspended' && r.status === 'suspended') ||
        (selectedCard === 'pending' && r.status === 'expired');
      return matchSearch && matchPlan && matchCard;
    });
  }, [search, planFilter, selectedCard]);

  return (
    <MainTemplate
      pageTitle="Platform Dashboard"
      activePath={activePath}
      onNavigate={setActivePath}
    >
      <div className="flex flex-wrap items-center justify-end gap-3">
        <Select
          value={plan}
          onChange={setPlan}
          className="w-40"
          options={[
            { id: 'starter', name: 'Accent: Starter' },
            { id: 'standard', name: 'Accent: Standard' },
            { id: 'premium', name: 'Accent: Premium' },
            { id: 'enterprise', name: 'Accent: Enterprise' },
          ]}
        />
        <Button variant="primary" icon={Add01Icon} onClick={() => setDrawerOpen(true)}>
          New Workspace
        </Button>
      </div>

      {/* 1. Horizontal KPI Strip */}
      <StatStrip
        items={[
          { label: 'Total Revenue', value: '$148,920', delta: 12.4, subtitle: 'vs last month', icon: CreditCardIcon },
          { label: 'Active Members', value: '18,430', delta: 8.1, subtitle: 'across 224 orgs', icon: UserGroupIcon },
          { label: 'Organizations', value: '224', delta: 4.5, subtitle: '14 added this month', icon: Building03Icon },
          { label: 'Avg Engagement', value: '91.2%', delta: -1.4, subtitle: 'weekly active ratio', icon: ChartHistogramIcon },
        ]}
      />

      {/* 2. Tabs With Graphs (4 Sparkline Tab Cards + Interactive Area Chart) */}
      <TabsWithGraphs selectedCard={selectedCard} onCardSelect={setSelectedCard} />

      {/* 3. Filter Toolbar + Data Table + Pagination */}
      <FilterToolbar
        search={search}
        onSearchChange={setSearch}
        planFilter={planFilter}
        onPlanFilterChange={setPlanFilter}
        expiringOnly={expiringOnly}
        onToggleExpiring={() => setExpiringOnly((p) => !p)}
        onReset={() => {
          setSearch('');
          setPlanFilter('');
          setExpiringOnly(false);
          setSelectedCard(null);
        }}
      />

      <section className="card p-0 overflow-hidden">
        <TableHeader
          title="Workspaces Directory"
          totalCount={filteredRows.length}
          selectedCount={selectedIds.length}
          onExport={() => {}}
        />
        <DataTable
          rows={filteredRows}
          selectedIds={selectedIds}
          onToggleSelect={(id) =>
            setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
          }
          onToggleAll={(checked) => setSelectedIds(checked ? filteredRows.map((r) => r.id) : [])}
          onRowClick={() => setDrawerOpen(true)}
          hasActiveFilters={Boolean(search || planFilter || selectedCard)}
          onResetFilters={() => {
            setSearch('');
            setPlanFilter('');
            setSelectedCard(null);
          }}
        />
      </section>

      <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />

      {/* 4. Tabs Without Graphs (Mobile = Icon Only, Desktop = Icon + Label) */}
      <ResponsiveTabs value={activeSectionTab} onChange={setActiveSectionTab} />

      {/* 5. Secondary Graphs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ComparisonBarChart />
        <AllocationDonutChart />
      </div>

      {/* 6. Modals & Buttons & Forms Showcase */}
      <AlertBox
        variant="info"
        title="Responsive Modal & Tab Behaviour"
        description="Modals open either on the right side or centered in-place with background blur and locked page scroll. Tabs collapse to icons on mobile."
      />
      <ModalsShowcase onOpenDrawer={() => setDrawerOpen(true)} onOpenCentered={() => setCenteredOpen(true)} />
      <ButtonShowcase />
      <SampleFormCard />

      {/* Right-Side Slide-Over Modal */}
      <SlideOverModal
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Create / Edit Workspace"
        subtitle="Right-side drawer with blurred backdrop & non-scrollable background"
        icon={Settings01Icon}
        footer={
          <>
            <Button variant="stroke" onClick={() => setDrawerOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setDrawerOpen(false)}>Save Workspace</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Organization Name" placeholder="e.g. Northstar Academy" required />
          <Field label="Admin Email" type="email" placeholder="admin@northstar.edu" required />
          <Field label="Notes" textarea placeholder="Optional provisioning details..." />
        </div>
      </SlideOverModal>

      {/* Centered In-Place Modal */}
      <CenteredModal
        open={centeredOpen}
        onClose={() => setCenteredOpen(false)}
        title="Confirm Action"
        subtitle="Centered in-place dialog with blurred backdrop"
        footer={
          <>
            <Button variant="stroke" onClick={() => setCenteredOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setCenteredOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p className="text-body-2 text-t-secondary">
          Background scrolling is locked while this centered modal is open. Press Escape or click outside to close.
        </p>
      </CenteredModal>
    </MainTemplate>
  );
}

export default function DashboardExamplePage() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  );
}

