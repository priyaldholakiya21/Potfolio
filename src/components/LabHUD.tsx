import { useState } from 'react';
import {
  ArrowUpRight,
  Box,
  FileText,
  LayoutList,
  Menu,
  Power,
  RotateCcw,
  X,
} from 'lucide-react';
import { HERO_TICKER_ITEMS, IDENTITY } from '../data/portfolioData';
import { DrawerSectionId, LAB_STATIONS, LabStationId } from '../data/labStations';
import { TechTicker } from './TechTicker';

interface LabHUDProps {
  activeStation: LabStationId;
  onSelectStation: (id: LabStationId) => void;
  poweredOn: boolean;
  onTogglePower: () => void;
  onOpenDrawer: (section: DrawerSectionId) => void;
  onSwitchToEditorial: () => void;
}

export function LabHUD({
  activeStation,
  onSelectStation,
  poweredOn,
  onTogglePower,
  onOpenDrawer,
  onSwitchToEditorial,
}: LabHUDProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentStation =
    LAB_STATIONS.find((s) => s.id === activeStation) ?? LAB_STATIONS[0];

  const handleStationPick = (id: LabStationId) => {
    setMobileOpen(false);
    onSelectStation(id);
  };

  return (
    <>
      {/* TOP FLOATING LAB HEADER */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-30 py-4">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8">
          {/* Left Brand Monogram */}
          <button
            type="button"
            onClick={() => handleStationPick('overview')}
            className="pointer-events-auto group flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e11d2e] font-display text-base font-black italic tracking-tight text-white shadow-[0_0_22px_rgba(225,29,46,0.6)] transition-transform group-hover:scale-105">
              {IDENTITY.initials}
            </span>
            <div className="hidden xl:flex flex-col items-start">
              <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                PRIYAL.LAB
              </span>
              <span className="font-mono-tech text-[9px] uppercase tracking-wider text-zinc-400">
                AI RESEARCH FACILITY
              </span>
            </div>
          </button>

          {/* Center Station Switcher Pill */}
          <nav
            aria-label="3D Laboratory Stations"
            className="pointer-events-auto hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full border border-white/12 bg-[#0a0a0e]/85 px-1.5 py-1.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          >
            {LAB_STATIONS.map((station) => {
              const isActive = activeStation === station.id;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => handleStationPick(station.id)}
                  className={`whitespace-nowrap rounded-full px-2.5 lg:px-3.5 py-1.5 text-[11px] lg:text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#e11d2e] text-white font-semibold shadow-[0_0_16px_rgba(225,29,46,0.55)]'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {station.shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Resume + Power + Editorial Mode Toggle */}
          <div className="pointer-events-auto flex items-center gap-1.5 lg:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDrawer('resume')}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#e11d2e]/70 bg-[#e11d2e]/15 px-2.5 lg:px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-[#e11d2e] cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[#ff4d3b]" />
              <span className="hidden sm:inline">Resume</span>
            </button>

            <button
              type="button"
              onClick={onTogglePower}
              title="Toggle Workstation Power"
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 lg:px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer ${
                poweredOn
                  ? 'border-[#e11d2e]/70 bg-[#e11d2e]/20 text-white shadow-[0_0_18px_rgba(225,29,46,0.35)]'
                  : 'border-white/15 bg-[#0d0d11]/90 text-zinc-400 hover:border-[#e11d2e]'
              }`}
            >
              <Power className={`h-3.5 w-3.5 ${poweredOn ? 'text-[#ff4d3b]' : 'text-zinc-400'}`} />
              <span className="hidden xl:inline">{poweredOn ? 'OS ON' : 'OS OFF'}</span>
            </button>

            <button
              type="button"
              onClick={onSwitchToEditorial}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-[#0d0d11]/90 px-2.5 lg:px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-100 backdrop-blur-md transition-all hover:border-[#e11d2e] hover:text-white cursor-pointer"
            >
              <LayoutList className="h-3.5 w-3.5 text-[#e11d2e]" />
              <span className="hidden xl:inline">Editorial View</span>
              <span className="hidden sm:inline xl:hidden">Editorial</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle lab station menu"
              className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0d0d11]/90 text-white"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Station Drawer */}
        {mobileOpen && (
          <div className="pointer-events-auto md:hidden mx-4 mt-3 rounded-2xl border border-white/12 bg-[#0b0b0f]/95 p-3 backdrop-blur-xl shadow-2xl">
            <div className="grid grid-cols-2 gap-1.5">
              {LAB_STATIONS.map((station) => (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => handleStationPick(station.id)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium ${
                    activeStation === station.id
                      ? 'bg-[#e11d2e] text-white'
                      : 'bg-white/5 text-zinc-300'
                  }`}
                >
                  <span>{station.shortLabel}</span>
                  <span className="font-mono-tech text-[10px] opacity-70">{station.code}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* BOTTOM FLOATING STATION INFO + DOSSIER ACTIONS */}
      <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-30">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 sm:px-8 pb-3">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            {/* Active Station HUD Card */}
            <div className="pointer-events-auto max-w-md rounded-xl border border-white/12 bg-[#08080c]/88 px-4 py-3 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.75)]">
              <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#ff4d3b]">
                <Box className="h-3 w-3" />
                <span>
                  STATION {currentStation.code} // {currentStation.label}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {currentStation.description}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {currentStation.drawerSection && (
                  <button
                    type="button"
                    onClick={() => onOpenDrawer(currentStation.drawerSection!)}
                    className="inline-flex items-center gap-1 bg-[#e11d2e] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#ff2b39] cursor-pointer"
                  >
                    <span>Open Dossier</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                )}
                {activeStation !== 'overview' && (
                  <button
                    type="button"
                    onClick={() => onSelectStation('overview')}
                    className="inline-flex items-center gap-1 border border-white/15 bg-black/70 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-200 hover:border-[#e11d2e] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset View</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenDrawer('projects')}
                  className="border border-white/15 bg-black/70 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-300 hover:border-[#e11d2e] hover:text-white cursor-pointer"
                >
                  Projects
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDrawer('resume')}
                  className="border border-white/15 bg-black/70 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-300 hover:border-[#e11d2e] hover:text-white cursor-pointer"
                >
                  Resume / CV
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDrawer('contact')}
                  className="border border-white/15 bg-black/70 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-300 hover:border-[#e11d2e] hover:text-white cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Right Quick Hint Badge */}
            <div className="pointer-events-auto hidden lg:flex items-center gap-3 rounded-full border border-white/10 bg-[#08080c]/85 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
              <span>Drag to Orbit · Click Monitors or Power Button · Scroll to Zoom</span>
            </div>
          </div>
        </div>

        {/* Bottom Condensed Marquee Ticker matching reference */}
        <TechTicker items={HERO_TICKER_ITEMS} className="pointer-events-auto !py-2 opacity-90" />
      </div>
    </>
  );
}
