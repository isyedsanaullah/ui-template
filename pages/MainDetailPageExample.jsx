'use client';

import { useState } from 'react';
import {
  Building03Icon,
  CreditCardIcon,
  DashboardSquare01Icon,
  FileSpreadsheetIcon,
  Megaphone01Icon,
  Pdf01Icon,
  PencilEdit02Icon,
  SecurityCheckIcon,
  Settings01Icon,
} from '@hugeicons/core-free-icons';
import ThemeProvider from '../theme/ThemeProvider';
import MainTemplate from '../layout/MainTemplate';
import { usePageHeader } from '../layout/HeaderContext';
import { StatCardWithoutChart } from '../components/BoxesAndCards';
import { ResponsiveTabs } from '../components/TabsWithoutGraphs';
import { TelemetryAreaChart } from '../components/Graphs';
import { Button } from '../components/Buttons';
import { SlideOverModal } from '../components/ModalsView';
import { Field } from '../components/Forms';
import { HugeIcon } from '../icons/HugeIcon';

const DETAIL_TABS = [
  { id: 'overview', label: 'Overview', icon: DashboardSquare01Icon },
  { id: 'billing', label: 'Subscription', icon: CreditCardIcon },
  { id: 'controls', label: 'Feature Controls', icon: Settings01Icon },
  { id: 'messages', label: 'Messages', icon: Megaphone01Icon },
  { id: 'audit', label: 'Security & Audit', icon: SecurityCheckIcon, count: 14 },
];

function DetailInner({ onEdit }) {
  const [activeTab, setActiveTab] = useState('overview');

  usePageHeader({
    title: 'Beacon Science College',
    backTo: '/organizations',
    onRefresh: () => {},
    exportOptions: [
      { label: 'Export as PDF', icon: Pdf01Icon, onClick: () => {} },
      { label: 'Export as Excel', icon: FileSpreadsheetIcon, onClick: () => {} },
    ],
    primaryAction: {
      label: 'Edit Details',
      icon: PencilEdit02Icon,
      onClick: onEdit,
    },
  });

  return (
    <>
      {/* Top Entity Profile Banner */}
      <div className="card p-6 max-md:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center justify-center size-16 rounded-3xl bg-[var(--accent-soft)] border border-[var(--accent)]/30 shrink-0">
            <HugeIcon icon={Building03Icon} size={28} active />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-h5 text-t-primary truncate">Beacon Science College</h2>
              <span className="label label-green">Active</span>
              <span className="label label-blue">Premium Plan</span>
            </div>
            <p className="text-caption text-t-secondary mt-1 truncate">
              Code: BSC-01 • admin@beacon.edu • Lahore Campus
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button variant="stroke" icon={PencilEdit02Icon} onClick={onEdit}>
            Edit Details
          </Button>
          <Button variant="danger">Suspend</Button>
        </div>
      </div>

      {/* 4 Capacity KPI Cards Without Charts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCardWithoutChart label="Enrolled Students" value={842} max={1000} caption="Allocated capacity" color="blue" />
        <StatCardWithoutChart label="Faculty & Staff" value={68} max={100} caption="Academic personnel" color="purple" />
        <StatCardWithoutChart label="Admin Seats" value={4} max={5} caption="Tenant administrators" color="amber" />
        <StatCardWithoutChart label="Active Modules" value={18} max={22} caption="Enabled platform tools" color="emerald" />
      </div>

      {/* Responsive Tabs (Icon-only on mobile, Icon + Label on desktop) */}
      <ResponsiveTabs items={DETAIL_TABS} value={activeTab} onChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === 'overview' ? (
        <TelemetryAreaChart />
      ) : (
        <div className="card p-6 max-md:p-4 space-y-2">
          <h3 className="text-h6 text-t-primary capitalize">{activeTab} Panel</h3>
          <p className="text-body-2 text-t-secondary">
            Clean content container inside the selected tab without charts. All cards, tables, or forms placed here automatically adapt to Light and Dark themes.
          </p>
        </div>
      )}
    </>
  );
}

function DetailContent() {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <MainTemplate pageTitle="Organization Details" activePath="/organizations">
      <DetailInner onEdit={() => setEditOpen(true)} />

      <SlideOverModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Organization"
        subtitle="Update profile and contact details"
        icon={PencilEdit02Icon}
        footer={
          <>
            <Button variant="stroke" onClick={() => setEditOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setEditOpen(false)}>Save Updates</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Organization Name" defaultValue="Beacon Science College" />
          <Field label="Official Email" defaultValue="admin@beacon.edu" />
          <Field label="City" defaultValue="Lahore" />
        </div>
      </SlideOverModal>
    </MainTemplate>
  );
}

export default function MainDetailPageExample() {
  return (
    <ThemeProvider>
      <DetailContent />
    </ThemeProvider>
  );
}

