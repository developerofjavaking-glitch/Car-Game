import React from 'react';
import { Home, RotateCcw } from 'lucide-react';
import type { HudSnapshot } from '../types/game';

interface GameOverModalProps {
  data: HudSnapshot['gameOver'];
  onPlayAgain: () => void;
  onMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ data, onPlayAgain, onMenu }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_center,rgba(120,0,0,0.3),rgba(6,8,14,0.86))] backdrop-blur-sm">
      <div className="animate-go-in w-full max-w-[390px] p-6 rounded-3xl bg-slate-950/92 border border-white/15 shadow-2xl text-center flex flex-col items-center gap-4">
        <h2 className="font-display text-5xl sm:text-6xl font-black italic tracking-wider leading-none text-rose-500">
          RACE OVER
        </h2>

        <div className="w-full py-3 px-4 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-3 gap-2 tabular-nums">
          <div>
            <div className="text-[10px] font-bold tracking-[0.14em] text-slate-400">SCORE</div>
            <div className="font-display text-3xl font-extrabold text-amber-300">{data.score}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-[0.14em] text-slate-400">COINS</div>
            <div className="font-display text-3xl font-extrabold text-amber-300">{data.coins}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold tracking-[0.14em] text-slate-400">DISTANCE</div>
            <div className="font-display text-3xl font-extrabold text-amber-300">
              {data.meters}m
            </div>
          </div>
        </div>

        <div className="text-sm font-semibold text-slate-300 tabular-nums">
          Best Record <b className="text-white ml-1">{data.best}</b>
          {data.isNewBest && (
            <div className="mt-1 text-xs font-extrabold tracking-[0.14em] text-emerald-400">
              ★ NEW BEST RECORD ★
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
          <button
            type="button"
            onClick={onPlayAgain}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-2xl font-display text-2xl font-extrabold italic tracking-wide text-amber-950 bg-gradient-to-b from-yellow-200 via-amber-400 to-amber-500 border-2 border-yellow-100 shadow-[0_5px_0_#b45309] active:translate-y-1 transition-all whitespace-nowrap"
          >
            <RotateCcw className="w-5 h-5" />
            Play Again
          </button>
          <button
            type="button"
            onClick={onMenu}
            className="inline-flex items-center justify-center gap-2 px-4 min-h-12 rounded-xl text-sm font-bold bg-white/10 border border-white/15 text-slate-100 hover:bg-white/15 transition-colors whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};
