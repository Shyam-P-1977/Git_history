import { motion } from 'framer-motion';
import { Flag, Zap, Rocket } from 'lucide-react';

export default function RepoMilestones({ data }) {
    if (!data || data.length === 0) return null;

    // Sort data chronologically just in case
    const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    const inception = sortedData[0];
    const latest = sortedData[sortedData.length - 1];
    
    // Find the day with the highest activity
    let peak = sortedData[0];
    for (let entry of sortedData) {
        if (entry.commits > peak.commits) {
            peak = entry;
        }
    }

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    };

    const milestones = [
        {
            id: 'inception',
            title: 'Journey Began',
            date: formatDate(inception.date),
            desc: 'The very first commit was made.',
            icon: <Rocket className="w-6 h-6 text-accent-purple" />,
            color: 'border-accent-purple',
            bg: 'bg-accent-purple/10'
        },
        {
            id: 'peak',
            title: 'Peak Activity Day',
            date: formatDate(peak.date),
            desc: `${peak.commits} commits pushed in a single day!`,
            icon: <Zap className="w-6 h-6 text-yellow-400" />,
            color: 'border-yellow-400',
            bg: 'bg-yellow-400/10'
        },
        {
            id: 'latest',
            title: 'Most Recent Work',
            date: formatDate(latest.date),
            desc: 'The latest changes were made here.',
            icon: <Flag className="w-6 h-6 text-green-400" />,
            color: 'border-green-400',
            bg: 'bg-green-400/10'
        }
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-6 mb-6"
        >
            <div className="flex items-center gap-2 mb-8">
                <Flag className="text-green-400 w-6 h-6 neon-text" />
                <h2 className="text-xl font-semibold">The Project Journey Map</h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 relative">
                {/* Connecting line */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 z-0"></div>
                
                {milestones.map((m, idx) => (
                    <motion.div 
                        key={m.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.2 }}
                        className="relative z-10 flex flex-col items-center text-center group"
                    >
                        <div className={`w-16 h-16 rounded-full border-2 ${m.color} ${m.bg} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform backdrop-blur-md`}>
                            {m.icon}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">{m.title}</h3>
                        <span className="text-sm font-semibold text-accent-blue mb-2">{m.date}</span>
                        <p className="text-sm text-gray-400 leading-snug max-w-xs">{m.desc}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
