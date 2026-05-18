export default function Heatmap({ data }) {
    if (!data || data.length === 0) return <div className="text-gray-400 text-center py-10">No data available</div>;

    const maxChanges = Math.max(...data.map(d => d.changes));

    const getColor = (changes) => {
        const ratio = changes / maxChanges;
        if (ratio > 0.7) return 'bg-red-500';
        if (ratio > 0.4) return 'bg-yellow-500';
        if (ratio > 0.1) return 'bg-green-500';
        return 'bg-green-900';
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
                <thead className="text-xs uppercase bg-github-dark border-b border-github-border">
                    <tr>
                        <th className="px-4 py-3">File</th>
                        <th className="px-4 py-3 text-center">Changes</th>
                        <th className="px-4 py-3 text-center">Hotspot</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index} className="border-b border-github-border hover:bg-github-dark/50 transition">
                            <td className="px-4 py-3 font-medium text-gray-200 break-all">{item.name}</td>
                            <td className="px-4 py-3 text-center">{item.changes}</td>
                            <td className="px-4 py-3">
                                <div className="w-full bg-gray-700 rounded-full h-2">
                                    <div className={`h-2 rounded-full ${getColor(item.changes)}`} style={{ width: `${(item.changes / maxChanges) * 100}%` }}></div>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
