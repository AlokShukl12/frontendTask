import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Bug, PanelRightOpen, RefreshCw, Target } from 'lucide-react';
import { getMockApiError, setMockApiError } from '../mocks/api';
import { useUiStore } from '../store/ui-store';
import { Button } from './ui/button';

type TopBarProps = {
  onFitView: () => void;
};

export function TopBar({ onFitView }: TopBarProps) {
  const queryClient = useQueryClient();
  const openPanel = useUiStore((state) => state.setMobilePanelOpen);
  const [errorEnabled, setErrorEnabled] = useState(getMockApiError());

  function toggleMockError() {
    const next = !errorEnabled;
    setErrorEnabled(next);
    setMockApiError(next);
    void queryClient.invalidateQueries({ queryKey: ['apps'] });
  }

  return (
    <header className="top-bar">
      <div className="brand">
        <div className="brand-mark">AG</div>
        <div>
          <h1>App Graph Builder</h1>
          <p>Service map workspace</p>
        </div>
      </div>
      <div className="top-actions">
        <Button size="icon" variant="ghost" onClick={onFitView} aria-label="Fit graph" title="Fit graph">
          <Target size={18} aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant={errorEnabled ? 'danger' : 'ghost'}
          onClick={toggleMockError}
          aria-label="Toggle mock API error"
          title="Toggle mock API error"
        >
          <Bug size={18} aria-hidden="true" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          onClick={() => void queryClient.invalidateQueries()}
          aria-label="Refresh data"
          title="Refresh data"
        >
          <RefreshCw size={18} aria-hidden="true" />
        </Button>
        <Button
          className="mobile-panel-trigger"
          size="icon"
          variant="primary"
          onClick={() => openPanel(true)}
          aria-label="Open panel"
          title="Open panel"
        >
          <PanelRightOpen size={18} aria-hidden="true" />
        </Button>
      </div>
    </header>
  );
}
