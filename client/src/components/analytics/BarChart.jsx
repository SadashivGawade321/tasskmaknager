import { BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';

const CATEGORY_COLORS = {
  Work: '#3A86FF', Personal: '#06D6A0', Design: '#FF006E',
  Development: '#FFD60A', Marketing: '#FF8500', Research: '#8338EC', Other: '#888',
};

export function BarChart({ data = {} }) {
  const chartData = Object.entries(data).map(([name, value]) => ({ name, value }));

  if (!chartData.length) return <p style={{ color: 'var(--text-muted)', padding: 20 }}>No data yet</p>;

  return (
    <div className="chart-card">
      <p className="chart-title">Tasks by Category</p>
      <ResponsiveContainer width="100%" height={220}>
        <ReBarChart data={chartData} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="0" stroke="var(--bg-secondary)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fontFamily: 'Space Grotesk', fontWeight: 700, fill: 'var(--text-muted)' }}
            axisLine={{ stroke: 'var(--border-color)' }}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 10, fontFamily: 'Space Grotesk', fontWeight: 700, fill: 'var(--text-muted)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              border: '2px solid #000',
              borderRadius: 2,
              fontFamily: 'Space Grotesk',
              fontSize: 12,
              fontWeight: 700,
              background: 'var(--surface)',
              color: 'var(--text)',
            }}
          />
          <Bar dataKey="value" radius={[0, 0, 0, 0]} stroke="var(--border-color)" strokeWidth={2}>
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#888'} />
            ))}
          </Bar>
        </ReBarChart>
      </ResponsiveContainer>
    </div>
  );
}
