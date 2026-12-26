import {
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Layers,
  Network,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

export function TechIcon({ iconKey, className = 'h-4 w-4' }: { iconKey: string; className?: string }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none">
          <path
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.4v.6H5.9S3 6.2 3 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.1S16.5 2 11.9 2Zm-2.4 1.3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#38BDF8"
          />
          <path
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2h-4.4v-.6h6.2s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2H17v2.1s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v3.8S7.5 22 12.1 22Zm2.4-1.3a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FACC15"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#38BDF8" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="#38BDF8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'django':
      return (
        <span className="inline-flex items-center justify-center rounded bg-[#092e20] px-1 py-0.5 font-mono-tech text-[9px] font-bold text-[#44b78b] border border-[#44b78b]/30">
          dj
        </span>
      );
    case 'java':
      return <Code2 className={`${className} text-orange-400`} />;
    case 'javascript':
      return (
        <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#f7df1e] font-mono-tech text-[9px] font-black text-black">
          JS
        </span>
      );
    case 'html':
      return <FileCode2 className={`${className} text-orange-500`} />;
    case 'css':
      return <Layers className={`${className} text-sky-400`} />;
    case 'postgresql':
      return <Database className={`${className} text-sky-400`} />;
    case 'mysql':
      return <Database className={`${className} text-amber-400`} />;
    case 'sql':
      return <Terminal className={`${className} text-emerald-400`} />;
    case 'rest':
      return <Server className={`${className} text-rose-400`} />;
    case 'ml':
      return <BrainCircuit className={`${className} text-[#e11d2e]`} />;
    case 'nlp':
      return <Sparkles className={`${className} text-rose-400`} />;
    case 'bert':
      return <Cpu className={`${className} text-amber-400`} />;
    case 'dsa':
      return <Network className={`${className} text-cyan-400`} />;
    case 'github':
      return <GitBranch className={`${className} text-white`} />;
    default:
      return <Braces className={`${className} text-zinc-300`} />;
  }
}

export function GlobeBadge() {
  return <Globe className="h-3.5 w-3.5 text-[#e11d2e]" />;
}
