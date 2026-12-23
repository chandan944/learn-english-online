import React from 'react';
import { BRAND } from '../../core/config/brand';
import { BrandMark, IconProgressRing, IconSearch } from '../../design-system/icons/Icons';
import type { AppTab } from '../navigation';

interface AppHeaderProps {
  activeTab: AppTab;
  title: string;
  dailyCompleted: number;
  dailyGoal: number;
  onOpenSearch: () => void;
  onGoHome: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeTab,
  title,
  dailyCompleted,
  dailyGoal,
  onOpenSearch,
  onGoHome,
}) => {
  const ratio = Math.min(1, dailyCompleted / Math.max(1, dailyGoal));

  return (
    <header className="app-header">
      <div className="app-header__left">
        {activeTab === 'path' ? (
          <button
            type="button"
            className="app-brand"
            onClick={onGoHome}
            aria-label={`${BRAND.name} home`}
          >
            <BrandMark size={26} />
            <span className="app-brand__name">{title}</span>
          </button>
        ) : (
          <span className="app-header__title">{title}</span>
        )}
      </div>

      <div className="app-header__right">
        <div
          className="rhythm-chip"
          title={`Daily goal: ${dailyCompleted} of ${dailyGoal} units`}
          aria-label={`Daily goal ${dailyCompleted} of ${dailyGoal}`}
        >
          <IconProgressRing
            progress={ratio}
            size={16}
            strokeWidth={2.2}
            color="var(--ch-foundations)"
          />
          <span className="mono">
            {dailyCompleted}/{dailyGoal}
          </span>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onOpenSearch}
          aria-label="Search units"
        >
          <IconSearch size={18} />
        </button>
      </div>
    </header>
  );
};
