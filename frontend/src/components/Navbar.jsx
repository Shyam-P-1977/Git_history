import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="border-b border-github-border bg-github-dark py-4 px-6 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <Activity className="w-8 h-8 text-accent-blue group-hover:text-accent-purple transition-colors" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-blue to-accent-purple">
                        GitLens
                    </span>
                </Link>
                <div className="flex gap-4">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition">GitHub</a>
                </div>
            </div>
        </nav>
    );
}
