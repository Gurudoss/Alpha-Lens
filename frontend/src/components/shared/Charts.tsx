import * as React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AllocationItem, PricePoint } from '@/types';
import { formatCompactCurrency, formatCurrency, formatLargeNumber } from '@/utils/format';
import { CHART_COLORS } from '@/constants';

const GRID_STROKE = 'hsl(var(--border) / 0.5)';
const AXIS_TICK_COLOR = 'hsl(var(--muted-foreground))';

interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
  dataKey: string | number;
  payload: Record<string, unknown>;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string | number;
  valueFormatter?: (value: number) => string;
  labelFormatter?: (label: string | number) => string;
}

function ChartTooltip({
  active,
  payload,
  label,
  valueFormatter = (v) => String(v),
  labelFormatter = (l) => String(l),
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-md">
      {label !== undefined && (
        <p className="mb-1 font-medium text-popover-foreground">{labelFormatter(label)}</p>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={`${entry.name}-${idx}`} className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-muted-foreground">{entry.name}</span>
            <span className="ml-auto font-medium text-popover-foreground">
              {valueFormatter(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const formatDateTick = (value: string) => {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(d);
};

const formatCurrencyTick = (value: number) => formatCompactCurrency(value);

const formatVolumeTick = (value: number) => formatLargeNumber(value);

const DEFAULT_HEIGHT = 300;

interface PriceAreaChartProps {
  data: PricePoint[];
  height?: number;
  color?: string;
}

export function PriceAreaChart({
  data,
  height = DEFAULT_HEIGHT,
  color = CHART_COLORS[0],
}: PriceAreaChartProps) {
  const gradientId = React.useId();
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.35} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDateTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          minTickGap={32}
        />
        <YAxis
          tickFormatter={formatCurrencyTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={64}
          domain={['auto', 'auto']}
        />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(v) => formatCurrency(v)}
              labelFormatter={(l) => formatDateTick(String(l))}
            />
          }
        />
        <Area
          type="monotone"
          dataKey="close"
          name="Price"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface PortfolioLineChartProps {
  data: PricePoint[];
  height?: number;
}

export function PortfolioLineChart({ data, height = DEFAULT_HEIGHT }: PortfolioLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDateTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          minTickGap={32}
        />
        <YAxis
          tickFormatter={formatCurrencyTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={64}
          domain={['auto', 'auto']}
        />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(v) => formatCurrency(v)}
              labelFormatter={(l) => formatDateTick(String(l))}
            />
          }
        />
        <Line
          type="monotone"
          dataKey="close"
          name="Portfolio Value"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

interface VolumeBarChartProps {
  data: PricePoint[];
  height?: number;
  color?: string;
}

export function VolumeBarChart({
  data,
  height = DEFAULT_HEIGHT,
  color = CHART_COLORS[4],
}: VolumeBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDateTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          minTickGap={32}
        />
        <YAxis
          tickFormatter={formatVolumeTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={48}
        />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(v) => formatLargeNumber(v)}
              labelFormatter={(l) => formatDateTick(String(l))}
            />
          }
        />
        <Bar dataKey="volume" name="Volume" fill={color} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface AllocationPieChartProps {
  data: AllocationItem[];
  height?: number;
}

export function AllocationPieChart({ data, height = DEFAULT_HEIGHT }: AllocationPieChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
          stroke="hsl(var(--background))"
          strokeWidth={2}
        >
          {data.map((entry, idx) => (
            <Cell key={`cell-${idx}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(v) => formatCompactCurrency(v)}
            />
          }
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

interface HorizontalBarItem {
  label: string;
  value: number;
  color?: string;
}

interface HorizontalBarChartProps {
  data: HorizontalBarItem[];
  height?: number;
  formatter?: (value: number) => string;
}

export function HorizontalBarChart({
  data,
  height = DEFAULT_HEIGHT,
  formatter = (v) => String(v),
}: HorizontalBarChartProps) {
  const chartData = data.map((d, idx) => ({
    label: d.label,
    value: d.value,
    color: d.color ?? CHART_COLORS[idx % CHART_COLORS.length],
  }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} horizontal={false} />
        <XAxis
          type="number"
          tickFormatter={formatter}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="label"
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={120}
        />
        <Tooltip
          content={<ChartTooltip valueFormatter={formatter} />}
          cursor={{ fill: 'hsl(var(--muted) / 0.3)' }}
        />
        <Bar dataKey="value" name="Value" radius={[0, 4, 4, 0]}>
          {chartData.map((entry, idx) => (
            <Cell key={`bar-cell-${idx}`} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

interface RadialGaugeProps {
  value: number;
  max: number;
  label: string;
  color?: string;
  size?: number;
}

export function RadialGauge({
  value,
  max,
  label,
  color = CHART_COLORS[0],
  size = 200,
}: RadialGaugeProps) {
  const pct = Math.min(Math.max((value / max) * 100, 0), 100);
  const data = [{ name: label, value: pct, fill: color }];
  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          data={data}
          startAngle={90}
          endAngle={-270}
          innerRadius="70%"
          outerRadius="100%"
        >
          <PolarAngleAxis
            type="number"
            domain={[0, 100]}
            angleAxisId={0}
            tick={false}
          />
          <RadialBar
            dataKey="value"
            background={{ fill: 'hsl(var(--muted))' }}
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-semibold text-foreground">
          {Math.round(pct)}%
        </span>
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
    </div>
  );
}

interface MultiLineChartProps {
  data: Record<string, unknown>[];
  lines: { key: string; name: string; color: string }[];
  height?: number;
}

export function MultiLineChart({
  data,
  lines,
  height = DEFAULT_HEIGHT,
}: MultiLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_STROKE} vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={formatDateTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          minTickGap={32}
        />
        <YAxis
          tickFormatter={formatCurrencyTick}
          tick={{ fill: AXIS_TICK_COLOR, fontSize: 12 }}
          axisLine={false}
          tickLine={false}
          width={64}
          domain={['auto', 'auto']}
        />
        <Tooltip
          content={
            <ChartTooltip
              valueFormatter={(v) => formatCurrency(v)}
              labelFormatter={(l) => formatDateTick(String(l))}
            />
          }
        />
        {lines.map((line) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            name={line.name}
            stroke={line.color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
