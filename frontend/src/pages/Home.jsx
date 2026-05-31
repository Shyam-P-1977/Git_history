import { motion } from 'framer-motion';
import { GitBranch, Clock, BarChart3, AlertOctagon } from 'lucide-react';
import RepoInput from '../components/RepoInput';

const features = [
    {
        title: 'Project Timeline',
        description: 'See a clear picture of when the work was done.',
        icon: <Clock className="w-6 h-6 text-accent-blue" />
    },
    {
        title: 'Busy Files',
        description: 'Find out which files change the most and might need attention.',
        icon: <AlertOctagon className="w-6 h-6 text-red-400" />
    },
    {
        title: 'Team Activity',
        description: 'See who is writing the code and working together.',
        icon: <BarChart3 className="w-6 h-6 text-accent-purple" />
    },
    {
        title: 'File History',
        description: 'Watch how your project\'s files grow over time.',
        icon: <GitBranch className="w-6 h-6 text-green-400" />
    }
];

export default function Home() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 relative">
            {/* Background glowing orbs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent-blue/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>
            
            <div className="text-center mb-16 relative">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-8xl font-extrabold mb-6 tracking-tight neon-text"
                >
                    See Your Project's <br/>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-blue to-accent-purple">
                        Story
                    </span>
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl text-gray-300 max-w-3xl mx-auto mb-12 font-light"
                >
                    Turn your GitHub repositories into beautiful, easy-to-read dashboards. Understand how your project grew, who built it, and where the most work happened.
                </motion.p>
                
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="max-w-3xl mx-auto"
                >
                    <RepoInput />
                </motion.div>
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-32"
            >
                {features.map((feature, idx) => (
                    <div key={idx} className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300 group">
                        <div className="bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:scale-110 group-hover:bg-white/10 transition-all">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-400 text-base leading-relaxed">{feature.description}</p>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
