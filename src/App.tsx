import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { LabHUD } from './components/LabHUD';
import { DrawerSection, StationDrawer } from './components/StationDrawer';
import { LabCanvas } from './three/LabCanvas';
import { LabStationId, WorkstationTab } from './data/labStations';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TimelineSection } from './sections/TimelineSection';
import { StatementSection } from './sections/StatementSection';
import { ToolkitSection } from './sections/ToolkitSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [ready, setReady] = useState(false);
  const [viewMode, setViewMode] = useState<'lab' | 'editorial'>('lab');
  const [activeStation, setActiveStation] = useState<LabStationId>('overview');
  const [poweredOn, setPoweredOn] = useState(true);
  const [activeTab, setActiveTab] = useState<WorkstationTab>('overview');
  const [drawerSection, setDrawerSection] = useState<DrawerSection | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (viewMode !== 'editorial') {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [viewMode]);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'hero' ? 0 : -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleTogglePower = useCallback(() => {
    setPoweredOn((prev) => {
      const next = !prev;
      if (next) {
        setActiveStation('workstation');
      }
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#e11d2e] selection:text-white">
      <Preloader onComplete={() => setReady(true)} />

      {viewMode === 'lab' ? (
        <div className="relative h-screen w-screen overflow-hidden bg-[#040406]">
          <LabCanvas
            activeStation={activeStation}
            onSelectStation={setActiveStation}
            poweredOn={poweredOn}
            onTogglePower={handleTogglePower}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onOpenDrawer={(section) => setDrawerSection(section)}
            introReady={ready}
          />

          <LabHUD
            activeStation={activeStation}
            onSelectStation={setActiveStation}
            poweredOn={poweredOn}
            onTogglePower={handleTogglePower}
            onOpenDrawer={(section) => setDrawerSection(section)}
            onSwitchToEditorial={() => setViewMode('editorial')}
          />

          <StationDrawer
            activeSection={drawerSection}
            onSelectSection={setDrawerSection}
            onClose={() => setDrawerSection(null)}
          />
        </div>
      ) : (
        <>
          <Navbar
            onNavigate={handleNavigate}
            onEnterLab={() => {
              window.scrollTo({ top: 0 });
              setViewMode('lab');
            }}
          />

          <main>
            <HeroSection ready={ready} onNavigate={handleNavigate} />
            <AboutSection />
            <ProjectsSection />
            <TimelineSection />
            <StatementSection />
            <ToolkitSection />
            <ResumeSection />
            <ContactSection />
          </main>

          <FooterSection onBackToTop={handleBackToTop} />
        </>
      )}
    </div>
  );
}

export default App;
