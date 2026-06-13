import { Box, GitBranch, LayoutDashboard, Settings } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Graphs', icon: GitBranch },
  { label: 'Services', icon: Box },
  { label: 'Settings', icon: Settings },
];

export function AppRail() {
  return (
    <aside className="left-rail" aria-label="Primary navigation">
      {navItems.map(({ label, icon: Icon }, index) => (
        <button
          key={label}
          type="button"
          className={`rail-button ${index === 1 ? 'rail-button-active' : ''}`}
          aria-label={label}
          title={label}
        >
          <Icon size={19} aria-hidden="true" />
        </button>
      ))}
    </aside>
  );
}
