import { AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InsightPanel({ insights }) {
    if (!insights || insights.length === 0) return <div className="text-gray-400 p-4">No insights available</div>;

    const getIcon = (type) => {
        switch (type) {
            case 'danger': return <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />;
            case 'warning': return <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0" />;
            case 'info': return <Info className="w-5 h-5 text-blue-400 shrink-0" />;
            default: return <Info className="w-5 h-5 text-gray-400 shrink-0" />;
        }
    };

    const getBgColor = (type) => {
        switch (type) {
            case 'danger': return 'bg-red-400/10 border-red-400/20';
            case 'warning': return 'bg-yellow-400/10 border-yellow-400/20';
            case 'info': return 'bg-blue-400/10 border-blue-400/20';
            default: return 'bg-gray-400/10 border-gray-400/20';
        }
    };

    return (
        <div className="flex flex-col gap-3">
            {insights.map((insight, index) => (
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    key={index} 
                    className={`p-3 rounded-lg border flex items-start gap-3 ${getBgColor(insight.type)}`}
                >
                    {getIcon(insight.type)}
                    <p className="text-sm text-gray-200 leading-snug">{insight.message}</p>
                </motion.div>
            ))}
        </div>
    );
}
