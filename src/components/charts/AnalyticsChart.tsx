import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export function AnalyticsChart() {
  const data = [
    { day: 'Mon', scans: 20 },
    { day: 'Tue', scans: 41 },
    { day: 'Wed', scans: 35 },
    { day: 'Thu', scans: 66 },
    { day: 'Fri', scans: 72 },
    { day: 'Sat', scans: 48 },
    { day: 'Sun', scans: 59 }
  ];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="scanFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f5ff" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#8a5bff" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Area dataKey="scans" stroke="#8a5bff" fill="url(#scanFill)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
