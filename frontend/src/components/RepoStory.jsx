import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function RepoStory({ insights, summary }) {
    if (!summary || !insights) return null;

    const { totalCommits, totalContributors, totalAdditions } = summary;

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 mb-6 bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 border-accent-blue/20"
        >
            <div className="flex items-center gap-2 mb-4">
                <Sparkles className="text-yellow-400 w-6 h-6" />
                <h2 className="text-2xl font-bold text-white">The Story of this Project</h2>
            </div>
            <p className="text-lg text-gray-200 leading-relaxed">
                This project has seen a total of <strong className="text-accent-blue">{totalCommits} changes</strong> made by <strong className="text-accent-purple">{totalContributors} developers</strong>.
                Together, they have written around <strong className="text-green-400">{totalAdditions} lines of code</strong>!
                {insights && insights.length > 0 && (
                    <span className="block mt-2">
                        {insights[0].message}
                    </span>
                )}
            </p>
        </motion.div>
    );
}
