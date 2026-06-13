import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from 'recharts';
import { buildCapabilityMix } from '@/data/chartSeries';
import { capabilities } from '@/data/capabilities';
import { useTheme } from '@/lib/theme';

export function CapabilityMixBar() {
  const data = useMemo(() => buildCapabilityMix(), []);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const axisColor = isDark ? 'rgba(255,255,255,0.6)' : 'rgba(10,10,10,0.6)';
  const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.08)';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
        <CartesianGrid stroke={gridColor} vertical={false} />
        <XAxis dataKey="industry" stroke={axisColor} tick={{ fontSize: 11 }} interval={0} angle={-12} dy={8} height={48} />
        <YAxis stroke={axisColor} tick={{ fontSize: 11 }} unit="%" />
        <Tooltip
          contentStyle={{
            background: isDark ? '#161618' : '#FFFFFF',
            border: `1px solid ${isDark ? '#26262A' : 'rgba(10,10,10,0.1)'}`,
            borderRadius: 12,
            fontSize: 12,
          }}
          cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(10,10,10,0.04)' }}
          formatter={(v: number) => `${v}%`}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
        {capabilities.map((cap) => (
          <Bar key={cap.slug} dataKey={cap.name} stackId="mix" fill={cap.accentHex} radius={[0, 0, 0, 0]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}
