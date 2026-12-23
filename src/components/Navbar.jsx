import React from 'react';
import { ArrowLeft, Moon, Search, Sun, Volume2, VolumeX } from 'lucide-react';

export function Navbar({
  theme,
  onToggleTheme,
  isSoundOn,
  onToggleSound,
  onOpenSearch,
  activeProject,
  onBackToPortfolio,
}) {
  const isDark = theme === 'dark';

  return (
    <header className="relative z-10 flex items-center justify-between px-6 sm:px-9 lg:px-11 pt-5 pb-4">
      {/* Left Navigation */}
      <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
        {activeProject ? (
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="group font-heading inline-flex items-center gap-2 rounded-full border border-[#2A2825]/20 bg-white/55 px-3.5 py-1.5 text-[13px] font-medium text-[#1E1D1A] shadow-xs backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:bg-white/85 dark:border-white/15 dark:bg-white/[0.07] dark:text-[#F4F1EA] dark:hover:bg-white/[0.14] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={onOpenSearch}
          className="group font-heading inline-flex items-center gap-2 rounded-full border border-[#2A2825]/12 bg-white/40 px-3.5 py-1.5 text-[13px] font-medium text-[#4F4B43] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xs transition-all hover:border-[#2A2825]/25 hover:bg-white/75 hover:text-[#1E1D1A] dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.1] dark:hover:text-[#F4F1EA] cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:scale-105" />
          <span>Search</span>
          <kbd className="font-archivo hidden sm:inline-flex items-center rounded border border-[#2A2825]/15 bg-white/60 px-1.5 py-0.5 text-[10px] font-semibold text-[#6B675E] dark:border-white/10 dark:bg-white/10 dark:text-slate-400">
            ⌘K
          </kbd>
        </button>
      </nav>

      {/* Right Utility Controls */}
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        {/* Theme Toggle Pill */}
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={onToggleTheme}
          className="relative inline-flex h-[27px] w-[50px] shrink-0 items-center rounded-full bg-[#2C2B29] p-[3px] shadow-inner transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-500 dark:bg-[#2B3342] cursor-pointer"
        >
          <span className="pointer-events-none flex w-full items-center justify-between px-1.5 text-stone-300/90">
            <Sun className="h-3 w-3 text-amber-300 transition-opacity duration-200 opacity-0 dark:opacity-100" />
            <Moon className="h-3 w-3 text-stone-200 transition-opacity duration-200 opacity-100 dark:opacity-0" />
          </span>

          <span
            className={`absolute top-[3px] left-[3px] flex h-[21px] w-[21px] items-center justify-center rounded-full bg-[#F5F2EB] shadow-sm transition-transform duration-300 ease-out dark:bg-[#0F141D] ${
              isDark ? 'translate-x-[23px]' : 'translate-x-0'
            }`}
          />
        </button>

        {/* Theme-Synced Sound Toggle */}
        <button
          type="button"
          aria-pressed={isSoundOn}
          onClick={onToggleSound}
          title={
            isSoundOn
              ? `Playing ${isDark ? 'night' : 'morning'} ambient sound`
              : `Enable ${isDark ? 'night' : 'morning'} ambient sound`
          }
          className={`font-heading inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 sm:gap-2 rounded-full border px-3 sm:px-3.5 py-1.5 text-[12.5px] sm:text-[13px] font-medium backdrop-blur-xs transition-all duration-200 cursor-pointer ${
            isSoundOn
              ? 'border-[#2A2825]/40 bg-white/75 text-[#1A1917] shadow-[0_4px_14px_-4px_rgba(32,26,16,0.16),inset_0_1px_0_rgba(255,255,255,0.8)] dark:border-slate-200/35 dark:bg-white/14 dark:text-[#F4F1EA] dark:shadow-none'
              : 'border-[#2A2825]/22 bg-white/30 text-[#524E46] hover:border-[#2A2825]/45 hover:bg-white/60 dark:border-slate-300/20 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-slate-300/40 dark:hover:bg-white/[0.09]'
          }`}
        >
          <span>{isSoundOn ? 'Sound On' : 'Sound Off'}</span>
          {isSoundOn ? (
            <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
              <span className="w-[2px] h-full rounded-full bg-current animate-sound-bar-1" />
              <span className="w-[2px] h-full rounded-full bg-current animate-sound-bar-2" />
              <span className="w-[2px] h-full rounded-full bg-current animate-sound-bar-3" />
            </span>
          ) : (
            <VolumeX className="h-3.5 w-3.5 shrink-0 opacity-75" />
          )}
        </button>
      </div>
    </header>
  );
}
