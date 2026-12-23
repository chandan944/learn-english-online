import React, { useEffect, useMemo, useRef, useState } from 'react';
import { IconSearch } from '../../../design-system/icons/Icons';
import { BottomSheet } from '../../../design-system/primitives/BottomSheet';
import type { Chapter, CurriculumUnit } from '../types';

interface UnitSearchSheetProps {
  open: boolean;
  chapters: Chapter[];
  units: CurriculumUnit[];
  onClose: () => void;
  onSelectUnit: (unit: CurriculumUnit) => void;
}

export const UnitSearchSheet: React.FC<UnitSearchSheetProps> = ({
  open,
  chapters,
  units,
  onClose,
  onSelectUnit,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const chapterMap = useMemo(() => new Map(chapters.map((c) => [c.id, c])), [chapters]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return units.slice(0, 12);
    return units
      .filter((u) => {
        const ch = chapterMap.get(u.chapterId);
        return (
          u.code.includes(q) ||
          u.title.toLowerCase().includes(q) ||
          u.subtitle.toLowerCase().includes(q) ||
          (u.vocabulary?.toLowerCase().includes(q) ?? false) ||
          (u.newLanguage?.toLowerCase().includes(q) ?? false) ||
          (ch?.title.toLowerCase().includes(q) ?? false)
        );
      })
      .slice(0, 18);
  }, [query, units, chapterMap]);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      fullHeight
      titleId="search-sheet-title"
      headerLeft={
        <h2 id="search-sheet-title" className="sheet-title">
          Find a Unit
        </h2>
      }
    >
      <div className="search-field">
        <IconSearch size={16} />
        <input
          ref={inputRef}
          type="search"
          placeholder="Search 48 units (e.g. food, questions, 01)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="search-list">
        {results.length === 0 ? (
          <p className="search-empty">No matching units for “{query}”.</p>
        ) : (
          results.map((unit) => {
            const ch = chapterMap.get(unit.chapterId) ?? chapters[0];
            return (
              <button
                key={unit.code}
                type="button"
                className="search-item"
                onClick={() => {
                  onSelectUnit(unit);
                  onClose();
                }}
              >
                <span
                  className="search-item__code mono"
                  style={{
                    background: ch.accentSoft,
                    color: ch.accent,
                    borderColor: ch.accentBorder,
                  }}
                >
                  {unit.code}
                </span>
                <span className="search-item__body">
                  <span className="search-item__title">{unit.title}</span>
                  <span className="search-item__sub">
                    {ch.shortTitle} · {unit.subtitle}
                  </span>
                </span>
                <span className="unit-row__time mono">{unit.estimatedMinutes}m</span>
              </button>
            );
          })
        )}
      </div>
    </BottomSheet>
  );
};
