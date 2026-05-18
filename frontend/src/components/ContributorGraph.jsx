import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function ContributorGraph({ data }) {
    if (!data || data.length === 0) return <div className="text-gray-400 text-center py-10">No data available</div>;

    return (
        <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#30363d" horizontal={false} />
                    <XAxis type="number" stroke="#8b949e" tick={{fill: '#8b949e'}} />
                    <YAxis dataKey="name" type="category" stroke="#8b949e" tick={{fill: '#8b949e'}} width={100} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#0d1117', borderColor: '#30363d', borderRadius: '8px' }}
                        cursor={{fill: '#161b22'}}
                    />
                    <Bar dataKey="commits" radius={[0, 4, 4, 0]}>
                        {
                            data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index === 0 ? '#8957e5' : '#58a6ff'} />
                            ))
                        }
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
