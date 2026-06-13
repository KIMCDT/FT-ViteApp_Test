import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import type { MaturityDimension } from '@/types/domain';
import { useTheme } from '@/lib/theme';

interface Props {
  data: MaturityDimension[];
  accentHex?: string;
}

export function MaturityRadar({ data, accentHex = '#86BC25' }: Props) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data} outerRadius="78%">
        <PolarGrid stroke={isDark ? 'rgba(255,255,255,0.12)' : 'rgba(10,10,10,0.1)'} />
        <PolarAngleAxis dataKey="dim" tick={{ fontSize: 11, fill: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(10,10,10,0.7)' }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10, fill: isDark ? 'rgba(255,255,255,0.5)' : 'rgba(10,10,10,0.4)' }} />
        <Radar name="Maturity" dataKey="score" stroke={accentHex} fill={accentHex} fillOpacity={0.25} strokeWidth={2} />
        <Tooltip
          contentStyle={{
            background: isDark ? '#161618' : '#FFFFFF',
            border: `1px solid ${isDark ? '#26262A' : 'rgba(10,10,10,0.1)'}`,
            borderRadius: 12,
            fontSize: 12,
          }}
          formatter={(v: number) => `${v} / 100`}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
