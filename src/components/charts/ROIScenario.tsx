import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useTheme } from '@/lib/theme';

interface Point {
  month: number;
  baseline: number;
  transformed: number;
  benefit: number;
}

function buildSeries(investmentM: number, savingsPctPerMonth: number, months = 36): Point[] {
  const points: Point[] = [];
  let cumBaseline = 0;
  let cumTransformed = -investmentM; // upfront investment
  for (let m = 0; m <= months; m++) {
    cumBaseline += 1.0; // baseline run-rate cost normalized to 1.0/mo
    cumTransformed += 1.0 * (1 - savingsPctPerMonth / 100);
    points.push({
      month: m,
      baseline: Number(cumBaseline.toFixed(2)),
      transformed: Number(cumTransformed.toFixed(2)),
      benefit: Number((cumBaseline - cumTransformed).toFixed(2)),
    });
  }
  return points;
}

export function ROIScenario() {
  const [investment, setInvestment] = useState(12); // months of baseline run-rate
  const [savings, setSavings] = useState(22); // % per month savings post go-live
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const data = useMemo(() => buildSeries(investment, savings), [investment, savings]);
  const breakeven = data.find((p) => p.benefit >= 0)?.month ?? null;

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <SliderControl
          label="Upfront investment"
          value={investment}
          min={3}
          max={36}
          unit="months of run-rate"
          onChange={setInvestment}
        />
        <SliderControl
          label="Post go-live savings"
          value={savings}
          min={5}
          max={45}
          unit="% per month"
          onChange={setSavings}
        />
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
            <CartesianGrid stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.08)'} vertical={false} />
            <XAxis dataKey="month" stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(10,10,10,0.6)'} tick={{ fontSize: 11 }} unit="mo" />
            <YAxis stroke={isDark ? 'rgba(255,255,255,0.6)' : 'rgba(10,10,10,0.6)'} tick={{ fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: isDark ? '#161618' : '#FFFFFF',
                border: `1px solid ${isDark ? '#26262A' : 'rgba(10,10,10,0.1)'}`,
                borderRadius: 12,
                fontSize: 12,
              }}
              labelFormatter={(m: number) => `Month ${m}`}
              formatter={(v: number, name: string) => [`${v.toFixed(2)}× run-rate`, name]}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
            <Line type="monotone" dataKey="baseline" stroke="#9CA3AF" strokeWidth={2} dot={false} name="Status quo" />
            <Line type="monotone" dataKey="transformed" stroke="#86BC25" strokeWidth={2.5} dot={false} name="Transformed (cumulative)" />
            {breakeven !== null && (
              <ReferenceLine
                x={breakeven}
                stroke="#86BC25"
                strokeDasharray="4 4"
                label={{ value: `Break-even • mo ${breakeven}`, position: 'top', fill: '#86BC25', fontSize: 11 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-ink-soft dark:text-white/60">
        Illustrative model — adjust the sliders to see how upfront investment and ongoing savings reshape the payback curve.
      </p>
    </div>
  );
}

function SliderControl({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-ink dark:text-white">{label}</span>
        <span className="tabular-nums text-ink-soft dark:text-white/70">
          {value} <span className="text-xs text-ink-soft/70 dark:text-white/50">{unit}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full appearance-none rounded-full bg-ink/10 dark:bg-white/10 accent-brand"
      />
    </label>
  );
}
