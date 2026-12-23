import React from 'react';
import { APP_TABS, type AppTab } from '../navigation';

interface BottomTabBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onSelectTab,
}) => (
  <nav className="tab-bar" aria-label="App navigation">
    {APP_TABS.map((tab) => {
      const Icon = tab.icon;
      const isActive = tab.id === activeTab;
      return (
        <button
          key={tab.id}
          type="button"
          className={`tab-btn ${isActive ? 'tab-btn--active' : ''}`}
          onClick={() => onSelectTab(tab.id)}
          aria-current={isActive ? 'page' : undefined}
        >
          <span className="tab-btn__icon-wrap">
            <Icon size={20} strokeWidth={isActive ? 2.1 : 1.7} />
          </span>
          <span className="tab-btn__label">{tab.label}</span>
        </button>
      );
    })}
  </nav>
);
