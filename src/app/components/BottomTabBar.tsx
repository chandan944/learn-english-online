import React from 'react';
import { APP_TABS, type AppTab } from '../navigation';

interface BottomTabBarProps {
  activeTab: AppTab;
  unreadChatCount?: number;
  pendingRequestsCount?: number;
  onSelectTab: (tab: AppTab) => void;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  unreadChatCount = 0,
  pendingRequestsCount = 0,
  onSelectTab,
}) => (
  <nav className="tab-bar" aria-label="App navigation">
    {APP_TABS.map((tab) => {
      const Icon = tab.icon;
      const isActive = tab.id === activeTab;
      const badge =
        tab.id === 'chat'
          ? unreadChatCount
          : tab.id === 'friends'
          ? pendingRequestsCount
          : 0;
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
            {badge > 0 && <span className="tab-badge mono">{badge}</span>}
          </span>
          <span className="tab-btn__label">{tab.label}</span>
        </button>
      );
    })}
  </nav>
);
