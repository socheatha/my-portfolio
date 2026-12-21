import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-display font-bold text-lg text-white">
          Socheatha<span className="text-accent-400">.</span>Tey
        </div>

        <p className="text-sm text-ink-400">Senior PHP Web Developer · Phnom Penh, Cambodia</p>

        <p className="text-sm text-ink-500 flex items-center gap-1.5">
          Built with <Heart size={14} className="text-accent-400 fill-accent-400" /> using React
        </p>
      </div>
    </footer>
  );
}
