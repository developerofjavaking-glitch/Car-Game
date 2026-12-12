import React from 'react';
import { CarFront, Play, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, DIFFICULTY_CONFIG, IMG_FILES } from '../data/gameConfig';
import type { Difficulty, SaveData } from '../types/game';
import { SoundBar } from './SoundBar';

interface MainMenuProps {
  visible: boolean;
  save: SaveData;
  onStart: () => void;
  onSelectDifficulty: (d: Difficulty) => void;
  onOpenGarage: () => void;
  onOpenAwards: () => void;
  onToggleMute: () => void;
  onChangeVolume: (pct: number) => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  visible,
  save,
  onStart,
  onSelectDifficulty,
  onOpenGarage,
  onOpenAwards,
  onToggleMute,
  onChangeVolume,
}) => {
  if (!visible) return null;

  const unlockedCount = Object.keys(save.ach).length;
  const difficulties: Difficulty[] = ['easy', 'normal', 'hard'];

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_50%_38%,rgba(9,12,18,0.28),rgba(9,12,18,0.86))] overflow-auto scroll-panel">
      <div className="w-full max-w-[430px] my-auto p-6 rounded-3xl bg-slate-950/85 border border-white/15 shadow-2xl backdrop-blur-xl flex flex-col items-center gap-4">
        <img
          src={IMG_FILES.logo}
          alt="Apex Highway emblem"
          draggable={false}
          className="animate-floaty w-28 sm:w-36 aspect-square rounded-2xl object-cover border-2 border-amber-400/85 shadow-2xl"
        />

        <div className="text-center">
          <h1 className="font-display text-5xl sm:text-6xl font-black italic tracking-wide leading-none text-white drop-shadow-[0_3px_0_#c2410c]">
            APEX HIGHWAY
          </h1>
          <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-400">
            Multi-Biome Arcade Car Racing
          </p>
        </div>

        {/* Clean unboxed career strip */}
        <div className="flex items-center justify-center gap-3.5 text-xs sm:text-sm font-semibold text-slate-300 tabular-nums py-0.5">
          <span>
            Best <b className="text-amber-300 font-extrabold ml-0.5">{save.best}</b>
          </span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>
            Coins <b className="text-amber-300 font-extrabold ml-0.5">{save.coins}</b>
          </span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span>
            Races <b className="text-amber-300 font-extrabold ml-0.5">{save.games}</b>
          </span>
        </div>

        <button
          id="startBtn"
          type="button"
          onClick={onStart}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-3.5 rounded-2xl font-display text-3xl font-extrabold italic tracking-wide text-amber-950 bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-500 border-2 border-yellow-100 shadow-[0_6px_0_#b45309,0_14px_28px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#b45309] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
        >
          <Play className="w-6 h-6 fill-amber-950" />
          Start Race
        </button>

        {/* Segmented difficulty selector */}
        <div
          role="group"
          aria-label="Difficulty"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/5 border border-white/10"
        >
          {difficulties.map(d => {
            const active = save.diff === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onSelectDifficulty(d)}
                className={`px-4 min-h-10 rounded-lg text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {DIFFICULTY_CONFIG[d].label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={onOpenGarage}
            className="inline-flex items-center gap-2 px-4 min-h-10 rounded-xl text-xs sm:text-sm font-bold bg-white/8 border border-white/15 text-slate-100 hover:bg-white/15 active:translate-y-0.5 transition-all whitespace-nowrap"
          >
            <CarFront className="w-4 h-4 text-amber-300" />
            Garage
          </button>
          <button
            type="button"
            onClick={onOpenAwards}
            className="inline-flex items-center gap-2 px-4 min-h-10 rounded-xl text-xs sm:text-sm font-bold bg-white/8 border border-white/15 text-slate-100 hover:bg-white/15 active:translate-y-0.5 transition-all whitespace-nowrap tabular-nums"
          >
            <Trophy className="w-4 h-4 text-amber-300" />
            Awards ({unlockedCount}/{ACHIEVEMENTS.length})
          </button>
        </div>

        <SoundBar
          muted={save.muted}
          volume={save.volume}
          onToggleMute={onToggleMute}
          onChangeVolume={onChangeVolume}
          ariaLabel="Menu sound controls"
        />

        <p className="text-[11px] sm:text-xs text-slate-400 text-center leading-relaxed max-w-xs">
          Steer with ← → / A D keys, touch buttons, or drag · P to pause · M to mute
        </p>
      </div>
    </div>
  );
};
