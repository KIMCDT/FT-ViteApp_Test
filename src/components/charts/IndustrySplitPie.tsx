import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { industryPieData } from '@/data/chartSeries';
import { useTheme } from '@/lib/theme';
import type { IndustrySlug } from '@/types/domain';

const COLORS = ['#86BC25', '#0076A8', '#FFCD00', '#5D2E8C', '#00A3E0', '#E03C31'];

interface Props {
  selected: IndustrySlug[];
  onSliceClick: (slug: IndustrySlug) => void;
}

export function IndustrySplitPie({ selected, onSliceClick }: Props) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={industryPieData}
          dataKey="value"
          nameKey="name"
          innerRadius="50%"
          outerRadius="78%"
          paddingAngle={2}
          stroke={isDark ? '#161618' : '#FFFFFF'}
          strokeWidth={2}
          onClick={(d: { slug?: IndustrySlug }) => {
            if (d?.slug) onSliceClick(d.slug);
          }}
        >
          {industryPieData.map((entry, idx) => {
            const isSelected = selected.length === 0 || selected.includes(entry.slug);
            return (
              <Cell
                key={entry.slug}
                fill={COLORS[idx % COLORS.length]}
                cursor="pointer"
                opacity={isSelected ? 1 : 0.32}
              />
            );
          })}
        </Pie>
        <Tooltip
          contentStyle={{
            background: isDark ? '#161618' : '#FFFFFF',
            border: `1px solid ${isDark ? '#26262A' : 'rgba(10,10,10,0.1)'}`,
            borderRadius: 12,
            fontSize: 12,
          }}
          formatter={(v: number, name: string) => [`${v}% share`, name]}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );
}
