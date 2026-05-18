import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TimelineChart({ data }) {
    if (!data || data.length === 0) return <div className="text-gray-400 text-center py-10">No data available</div>;

    return (
        <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorCommits" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#58a6ff" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#58a6ff" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
                    <XAxis dataKey="date" stroke="#8b949e" tick={{fill: '#8b949e', fontSize: 12}} tickLine={false} axisLine={false} />
                    <YAxis stroke="#8b949e" tick={{fill: '#8b949e', fontSize: 12}} tickLine={false} axisLine={false} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#0d1117', borderColor: '#30363d', borderRadius: '8px' }}
                        itemStyle={{ color: '#58a6ff' }}
                    />
                    <Area type="monotone" dataKey="commits" stroke="#58a6ff" fillOpacity={1} fill="url(#colorCommits)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
