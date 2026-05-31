import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="border-b border-white/[0.05] bg-black/30 backdrop-blur-xl py-4 px-6 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <Activity className="w-8 h-8 text-accent-blue group-hover:text-accent-purple transition-colors neon-text" />
                    <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-accent-blue to-accent-purple neon-text">
                        GitLens
                    </span>
                </Link>
                <div className="flex gap-4">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all text-sm font-semibold border border-white/10 hover:border-accent-purple/50">View on GitHub</a>
                </div>
            </div>
        </nav>
    );
}
