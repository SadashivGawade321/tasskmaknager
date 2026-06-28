import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = {
  Pending: '#FFD60A',
  'In Progress': '#3A86FF',
  Completed: '#06D6A0',
  Archived: '#888888',
};

export function DonutChart({ data = {} }) {
  const chartData = Object.entries(data).map(([name, value]) => ({ name, value }));

  if (!chartData.length) return <p style={{ color: 'var(--text-muted)', padding: 20 }}>No data yet</p>;

  return (
    <div className="chart-card">
      <p className="chart-title">Tasks by Status</p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            stroke="var(--border-color)"
            strokeWidth={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name] || '#888'} />
            ))}
          </Pie>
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
          <Legend
            iconType="square"
            wrapperStyle={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
