import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';
import { buildTrend } from '@/data/chartSeries';
import { industries } from '@/data/industries';
import { useTheme } from '@/lib/theme';
import type { IndustrySlug } from '@/types/domain';

const COLORS = ['#86BC25', '#0076A8', '#FFCD00', '#5D2E8C', '#00A3E0', '#E03C31'];

interface Props {
  selectedIndustries: IndustrySlug[];
}

export function TrendArea({ selectedIndustries }: Props) {
  const data = useMemo(() => buildTrend(), []);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const visible = selectedIndustries.length > 0
    ? industries.filter((i) => selectedIndustries.includes(i.slug))
    : industries;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <defs>
          {industries.map((ind, idx) => (
            <linearGradient key={ind.slug} id={`grad-${ind.slug}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.45} />
              <stop offset="95%" stopColor={COLORS[idx % COLORS.length]} stopOpacity={0.02} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.08)'} vertical={false} />
        <XAxis dataKey="year" stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(10,10,10,0.6)'} tick={{ fontSize: 11 }} />
        <YAxis stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(10,10,10,0.6)'} tick={{ fontSize: 11 }} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{
            background: isDark ? '#161618' : '#FFFFFF',
            border: `1px solid ${isDark ? '#26262A' : 'rgba(10,10,10,0.1)'}`,
            borderRadius: 12,
            fontSize: 12,
          }}
          formatter={(v: number) => `${v}%`}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
        {visible.map((ind) => {
          const idx = industries.findIndex((i) => i.slug === ind.slug);
          return (
            <Area
              key={ind.slug}
              type="monotone"
              dataKey={ind.name}
              stroke={COLORS[idx % COLORS.length]}
              fill={`url(#grad-${ind.slug})`}
              strokeWidth={2}
            />
          );
        })}
      </AreaChart>
    </ResponsiveContainer>
  );
}
