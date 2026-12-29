import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { DrawerSectionId } from '../data/labStations';
import { AboutSection } from '../sections/AboutSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { TimelineSection } from '../sections/TimelineSection';
import { StatementSection } from '../sections/StatementSection';
import { ToolkitSection } from '../sections/ToolkitSection';
import { ResumeSection } from '../sections/ResumeSection';
import { ContactSection } from '../sections/ContactSection';

export type DrawerSection = DrawerSectionId;

interface StationDrawerProps {
  activeSection: DrawerSection | null;
  onSelectSection: (section: DrawerSection) => void;
  onClose: () => void;
}

const TABS: { id: DrawerSection; label: string }[] = [
  { id: 'about', label: '01 About' },
  { id: 'projects', label: '02 Projects' },
  { id: 'timeline', label: '03 Timeline' },
  { id: 'statement', label: '04 Ethos' },
  { id: 'toolkit', label: '05 Toolkit' },
  { id: 'resume', label: '06 Resume' },
  { id: 'contact', label: '07 Contact' },
];

export function StationDrawer({
  activeSection,
  onSelectSection,
  onClose,
}: StationDrawerProps) {
  return (
    <AnimatePresence>
      {activeSection && (
        <motion.div
          key="station-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <motion.aside
            key="station-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-5xl flex-col border-l border-[#e11d2e]/40 bg-[#050505] shadow-[0_0_80px_rgba(0,0,0,0.95)]"
          >
            {/* Top Drawer Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#09090d] px-4 sm:px-6 py-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectSection(tab.id)}
                    className={`px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      activeSection === tab.id
                        ? 'bg-[#e11d2e] text-white font-bold'
                        : 'border border-white/10 bg-black/60 text-zinc-400 hover:border-[#e11d2e]/50 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close dossier drawer"
                className="inline-flex items-center gap-1.5 border border-white/15 bg-black px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-200 hover:border-[#e11d2e] hover:text-white cursor-pointer"
              >
                <span>Return to 3D Lab</span>
                <X className="h-4 w-4 text-[#e11d2e]" />
              </button>
            </div>

            {/* Scrollable Editorial Content */}
            <div className="flex-1 overflow-y-auto">
              {activeSection === 'about' && <AboutSection />}
              {activeSection === 'projects' && <ProjectsSection />}
              {activeSection === 'timeline' && <TimelineSection />}
              {activeSection === 'statement' && <StatementSection />}
              {activeSection === 'toolkit' && <ToolkitSection />}
              {activeSection === 'resume' && <ResumeSection />}
              {activeSection === 'contact' && <ContactSection />}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
