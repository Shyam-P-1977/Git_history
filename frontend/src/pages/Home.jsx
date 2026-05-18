import { motion } from 'framer-motion';
import { GitBranch, Clock, BarChart3, AlertOctagon } from 'lucide-react';
import RepoInput from '../components/RepoInput';

const features = [
    {
        title: 'Project Timeline',
        description: 'Visualize repository evolution with interactive timeline charts.',
        icon: <Clock className="w-6 h-6 text-accent-blue" />
    },
    {
        title: 'Hotspot Detection',
        description: 'Identify files with high code churn and technical debt instantly.',
        icon: <AlertOctagon className="w-6 h-6 text-red-400" />
    },
    {
        title: 'Contributor Insights',
        description: 'Analyze developer activity and collaboration patterns.',
        icon: <BarChart3 className="w-6 h-6 text-accent-purple" />
    },
    {
        title: 'File Evolution',
        description: 'Track how individual files grow and change over time.',
        icon: <GitBranch className="w-6 h-6 text-green-400" />
    }
];

export default function Home() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <div className="text-center mb-16">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight"
                >
                    Time Travel Your <br/>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-blue to-accent-purple">
                        Git History
                    </span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 max-w-2xl mx-auto mb-10"
                >
                    Transform GitHub repositories into interactive visual dashboards. Understand project evolution, hotspots, and technical debt in seconds.
                </motion.p>
                
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <RepoInput />
                </motion.div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-24"
            >
                {features.map((feature, idx) => (
                    <div key={idx} className="glass-panel p-6 hover:-translate-y-2 transition-transform duration-300">
                        <div className="bg-github-darker w-12 h-12 rounded-lg flex items-center justify-center mb-4 border border-github-border">
                            {feature.icon}
                        </div>
                        <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
