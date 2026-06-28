import { LineChart as ReLineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Area, AreaChart } from 'recharts';

export function LineChart({ data = [] }) {
  if (!data.length) return <p style={{ color: 'var(--text-muted)', padding: 20 }}>No data yet</p>;

  return (
    <div className="chart-card">
      <p className="chart-title">Completions — Last 7 Days</p>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#06D6A0" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06D6A0" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="0" stroke="var(--bg-secondary)" vertical={false} />
          <XAxis
            dataKey="_id"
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
          <Area
            type="monotone"
            dataKey="count"
            stroke="#06D6A0"
            strokeWidth={3}
            fill="url(#greenGrad)"
            dot={{ fill: '#06D6A0', stroke: '#000', strokeWidth: 2, r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
