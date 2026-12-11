'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

export function CoreChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-2xl border border-s-stroke2 bg-b-surface2 p-3 text-caption shadow-depth min-w-40">
      {label && <p className="mb-1.5 font-semibold text-t-primary border-b border-s-subtle pb-1">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-t-secondary">
              <span className="size-2.5 rounded-full shrink-0" style={{ background: entry.color || entry.payload?.color }} />
              <span>{entry.name}</span>
            </span>
            <span className="font-mono font-bold tabular-nums text-t-primary">{entry.value?.toLocaleString?.() ?? entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Multi-Series Gradient Area Chart
 */
export function TelemetryAreaChart({
  title = '30-Day Activity & Sessions',
  subtitle = 'Interactive logins and active workspace sessions',
  data = [
    { date: 'Day 1', sessions: 320, users: 240 },
    { date: 'Day 5', sessions: 410, users: 310 },
    { date: 'Day 10', sessions: 380, users: 295 },
    { date: 'Day 15', sessions: 490, users: 375 },
    { date: 'Day 20', sessions: 530, users: 410 },
    { date: 'Day 25', sessions: 610, users: 470 },
  ],
}) {
  return (
    <div className="card p-6 max-md:p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-h6 text-t-primary">{title}</h3>
          {subtitle && <p className="text-caption text-t-secondary mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-4 text-caption font-semibold">
          <span className="flex items-center gap-1.5 text-t-secondary">
            <span className="size-2.5 rounded-full" style={{ background: 'var(--chart-1)' }} /> Sessions
          </span>
          <span className="flex items-center gap-1.5 text-t-secondary">
            <span className="size-2.5 rounded-full" style={{ background: 'var(--chart-2)' }} /> Active Users
          </span>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGrad1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.35} />
                <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="areaGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--chart-2)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'var(--chart-axis)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--chart-axis)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CoreChartTooltip />} />
            <Area type="monotone" dataKey="sessions" name="Sessions" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#areaGrad1)" />
            <Area type="monotone" dataKey="users" name="Active Users" stroke="var(--chart-2)" strokeWidth={2} fill="url(#areaGrad2)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/**
 * Grouped Comparison Bar Chart
 */
export function ComparisonBarChart({
  title = 'Monthly Revenue vs Target',
  data = [
    { month: 'Jan', collected: 42, target: 40 },
    { month: 'Feb', collected: 48, target: 45 },
    { month: 'Mar', collected: 51, target: 50 },
    { month: 'Apr', collected: 64, target: 55 },
  ],
}) {
  return (
    <div className="card p-6 max-md:p-4 space-y-4">
      <h3 className="text-h6 text-t-primary">{title}</h3>
      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--chart-grid)" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--chart-axis)' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: 'var(--chart-axis)' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CoreChartTooltip />} />
            <Bar dataKey="collected" name="Collected" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="target" name="Target" fill="var(--chart-2)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/**
 * Allocation Donut Chart
 */
export function AllocationDonutChart({
  title = 'Plan Distribution',
  data = [
    { name: 'Starter', value: 45, color: 'var(--chart-5)' },
    { name: 'Standard', value: 35, color: 'var(--chart-1)' },
    { name: 'Premium', value: 20, color: 'var(--chart-2)' },
  ],
}) {
  return (
    <div className="card p-6 max-md:p-4 space-y-4">
      <h3 className="text-h6 text-t-primary">{title}</h3>
      <div className="h-56 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={56} outerRadius={84} paddingAngle={4}>
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CoreChartTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 text-caption">
        {data.map((d) => (
          <span key={d.name} className="inline-flex items-center gap-1.5 text-t-secondary font-medium">
            <span className="size-2.5 rounded-full" style={{ background: d.color }} />
            {d.name} ({d.value}%)
          </span>
        ))}
      </div>
    </div>
  );
}

