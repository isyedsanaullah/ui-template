'use client';

import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { StatCardWithChart } from './BoxesAndCards';

const DEFAULT_SERIES = [
  { label: 'Jan', active: 120, pending: 18, suspended: 4 },
  { label: 'Feb', active: 138, pending: 22, suspended: 3 },
  { label: 'Mar', active: 152, pending: 15, suspended: 5 },
  { label: 'Apr', active: 171, pending: 24, suspended: 2 },
  { label: 'May', active: 195, pending: 19, suspended: 3 },
  { label: 'Jun', active: 224, pending: 27, suspended: 2 },
];

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border border-s-stroke2 bg-b-surface2 p-3.5 text-caption shadow-depth min-w-44">
      <p className="mb-2 font-semibold text-t-primary border-b border-s-subtle pb-1.5">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-2 text-t-secondary">
              <span className="size-2.5 rounded-full shrink-0" style={{ background: entry.color }} />
              <span>{entry.name}</span>
            </span>
            <span className="font-mono font-bold tabular-nums text-t-primary">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * TabsWithGraphs — Segmented KPI Stat Cards acting as interactive chart filter tabs.
 * Clicking a card highlights its series in the AreaChart below and filters linked tables.
 */
export default function TabsWithGraphs({
  data = DEFAULT_SERIES,
  selectedCard: controlledCard,
  onCardSelect,
}) {
  const [internalCard, setInternalCard] = useState(null);
  const selectedCard = controlledCard !== undefined ? controlledCard : internalCard;

  const handleCardClick = (id) => {
    const next = selectedCard === id ? null : id;
    setInternalCard(next);
    onCardSelect?.(next);
  };

  const cards = [
    {
      id: 'active',
      label: 'Active Workspaces',
      value: '224',
      caption: 'healthy tenants',
      delta: 14.8,
      isUpgrade: true,
      sparkline: data.map((d) => ({ val: d.active })),
    },
    {
      id: 'pending',
      label: 'Pending Onboarding',
      value: '27',
      caption: 'awaiting activation',
      delta: 8.2,
      isUpgrade: true,
      sparkline: data.map((d) => ({ val: d.pending })),
    },
    {
      id: 'suspended',
      label: 'Suspended',
      value: '2',
      caption: 'requires review',
      delta: -33.3,
      isUpgrade: false,
      sparkline: data.map((d) => ({ val: d.suspended })),
    },
    {
      id: 'retention',
      label: 'Net Retention',
      value: '98.4%',
      caption: 'rolling 6 months',
      delta: 2.1,
      isUpgrade: true,
      sparkline: [{ val: 94 }, { val: 95 }, { val: 96 }, { val: 97 }, { val: 98.4 }],
    },
  ];

  const getOpacity = (key) => (selectedCard === null || selectedCard === key ? 1 : 0.2);

  return (
    <section aria-label="KPI Tabs with Telemetry Graph" className="card p-6 max-md:p-4 space-y-6">
      {/* 4 Segmented KPI Cards */}
      <div
        role="tablist"
        className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-2.5 p-2 rounded-4xl bg-b-depth2 border border-s-subtle"
      >
        {cards.map((tab) => (
          <StatCardWithChart
            key={tab.id}
            label={tab.label}
            value={tab.value}
            caption={tab.caption}
            delta={tab.delta}
            sparkline={tab.sparkline}
            isUpgrade={tab.isUpgrade}
            isSelected={selectedCard === tab.id}
            onClick={() => handleCardClick(tab.id)}
          />
        ))}
      </div>

      {/* Interactive Chart Panel */}
      <div role="tabpanel" className="pt-1">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
          <div>
            <h3 className="text-h6 text-t-primary">
              {selectedCard ? `Focused Telemetry: ${selectedCard.toUpperCase()}` : 'Platform Growth & Activity Telemetry'}
            </h3>
            <p className="text-caption text-t-secondary mt-0.5">
              Click any metric card above to isolate its trend line
            </p>
          </div>

          <div className="flex items-center gap-3 text-caption">
            <span className="inline-flex items-center gap-1.5 text-t-secondary">
              <span className="size-2.5 rounded-full" style={{ background: 'var(--chart-2)' }} /> Active
            </span>
            <span className="inline-flex items-center gap-1.5 text-t-secondary">
              <span className="size-2.5 rounded-full" style={{ background: 'var(--chart-1)' }} /> Pending
            </span>
            <span className="inline-flex items-center gap-1.5 text-t-secondary">
              <span className="size-2.5 rounded-full" style={{ background: 'var(--primary-03)' }} /> Suspended
            </span>
            {selectedCard && (
              <button
                type="button"
                onClick={() => handleCardClick(selectedCard)}
                className="px-3 py-1 rounded-full bg-b-surface1 border border-s-subtle text-[11px] font-semibold text-t-secondary hover:text-t-primary cursor-pointer"
              >
                Reset view
              </button>
            )}
          </div>
        </div>

        <div className="h-64 max-md:h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="tplActiveGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="var(--chart-2)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="tplPendingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--chart-axis)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--chart-axis)' }} axisLine={false} tickLine={false} width={38} />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="active"
                name="Active Workspaces"
                stroke="var(--chart-2)"
                strokeOpacity={getOpacity('active')}
                strokeWidth={selectedCard === 'active' ? 3 : 2.25}
                fill="url(#tplActiveGrad)"
              />
              <Area
                type="monotone"
                dataKey="pending"
                name="Pending"
                stroke="var(--chart-1)"
                strokeOpacity={getOpacity('pending')}
                strokeWidth={selectedCard === 'pending' ? 3 : 2.25}
                fill="url(#tplPendingGrad)"
              />
              <Area
                type="monotone"
                dataKey="suspended"
                name="Suspended"
                stroke="var(--primary-03)"
                strokeOpacity={getOpacity('suspended')}
                strokeWidth={selectedCard === 'suspended' ? 3 : 2}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

