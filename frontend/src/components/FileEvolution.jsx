export default function FileEvolution({ data }) {
    if (!data) return <div className="text-gray-400 text-center py-10">Select a file from heatmap (Not implemented yet for demo)</div>;
    
    return (
        <div className="p-4">
            <h3 className="text-lg font-semibold text-white mb-4">File Details</h3>
            <p className="text-gray-400 mb-2">Click on a file in the Hotspots table to view its evolution. (Coming soon)</p>
        </div>
    );
}
