import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function RepoInput() {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!url) return;
        
        try {
            setLoading(true);
            setError(null);
            await api.analyzeRepo(url);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to analyze repository');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-accent-blue to-accent-purple rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
                <div className="relative flex items-center glass-panel p-2 pl-4">
                    <Search className="w-6 h-6 text-gray-400" />
                    <input 
                        type="url" 
                        required
                        placeholder="https://github.com/username/repository"
                        className="w-full bg-transparent border-none text-white px-4 py-2 focus:outline-none placeholder-gray-500"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        disabled={loading}
                    />
                    <button 
                        type="submit"
                        disabled={loading}
                        className="bg-accent-blue hover:bg-blue-600 text-white font-medium px-6 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-70"
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Analyze'}
                    </button>
                </div>
            </form>
            {error && (
                <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-center mt-4"
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
}
