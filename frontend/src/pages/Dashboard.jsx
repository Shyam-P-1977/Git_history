import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, Users, FileCode, AlertCircle } from 'lucide-react';
import TimelineChart from '../components/TimelineChart';
import Heatmap from '../components/Heatmap';
import ContributorGraph from '../components/ContributorGraph';
import InsightPanel from '../components/InsightPanel';
import { api } from '../services/api';

export default function Dashboard() {
    const [timelineData, setTimelineData] = useState([]);
    const [hotspotsData, setHotspotsData] = useState([]);
    const [contributorsData, setContributorsData] = useState([]);
    const [insightsData, setInsightsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [timeline, hotspots, contributors, insights] = await Promise.all([
                    api.getTimeline(),
                    api.getHotspots(),
                    api.getContributors(),
                    api.getInsights()
                ]);
                setTimelineData(timeline);
                setHotspotsData(hotspots);
                setContributorsData(contributors);
                setInsightsData(insights);
                setLoading(false);
            } catch (err) {
                console.error(err);
                // navigate('/'); // redirect to home if no project data exists
            }
        };
        fetchData();
    }, [navigate]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-blue"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Project Dashboard</h1>
                <p className="text-gray-400">Visualizing repository evolution and analytics</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Timeline Chart - spans 2 cols */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-6 lg:col-span-2"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Activity className="text-accent-blue" />
                        <h2 className="text-xl font-semibold">Project Timeline</h2>
                    </div>
                    <TimelineChart data={timelineData} />
                </motion.div>

                {/* Insights Panel */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-panel p-6"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <AlertCircle className="text-accent-purple" />
                        <h2 className="text-xl font-semibold">Smart Insights</h2>
                    </div>
                    <InsightPanel insights={insightsData} />
                </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Hotspot Heatmap */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-panel p-6"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <FileCode className="text-red-400" />
                        <h2 className="text-xl font-semibold">Hotspot Files</h2>
                    </div>
                    <Heatmap data={hotspotsData} />
                </motion.div>

                {/* Contributor Graph */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-panel p-6"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <Users className="text-green-400" />
                        <h2 className="text-xl font-semibold">Top Contributors</h2>
                    </div>
                    <ContributorGraph data={contributorsData} />
                </motion.div>
            </div>
        </div>
    );
}
