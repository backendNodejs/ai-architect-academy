import React from 'react';
import type { Mode, Pair } from '../lib/course';
export type ReadingProps = { mode: Mode; changeMode: (mode: Mode) => void };
export function ReadingTabs({ mode, changeMode }: ReadingProps) {
  return (
    <div className="tabs flex">
      {(['ru', 'both', 'en'] as Mode[]).map((m) => (
        <button key={m} aria-pressed={mode === m} onClick={() => changeMode(m)}>
          {m === 'both' ? 'RU + EN' : m.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
export const parallelText =
  (mode: Mode) =>
  ([ru, en]: Pair) => (
    <span className="pair">
      {mode !== 'en' && <span lang="ru">{ru}</span>}
      {mode !== 'ru' && (
        <span lang="en" className={mode === 'both' ? 'paired' : ''}>
          {en}
        </span>
      )}
    </span>
  );
