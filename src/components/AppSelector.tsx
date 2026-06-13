import { ServerCrash } from 'lucide-react';
import { useAppsQuery } from '../hooks/use-app-data';
import { useUiStore } from '../store/ui-store';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';

export function AppSelector() {
  const { data: apps, isLoading, error, refetch } = useAppsQuery();
  const selectedAppId = useUiStore((state) => state.selectedAppId);
  const setSelectedAppId = useUiStore((state) => state.setSelectedAppId);

  return (
    <section className="panel-section app-list-section">
      <div className="section-heading">
        <span>Apps</span>
        <span className="section-count">{apps?.length ?? 0}</span>
      </div>
      {isLoading ? (
        <div className="stack">
          <Skeleton className="app-skeleton" />
          <Skeleton className="app-skeleton" />
          <Skeleton className="app-skeleton" />
        </div>
      ) : error ? (
        <div className="panel-error">
          <ServerCrash size={18} aria-hidden="true" />
          <span>Apps unavailable</span>
          <Button size="sm" onClick={() => void refetch()}>
            Retry
          </Button>
        </div>
      ) : (
        <div className="app-list">
          {apps?.map((app) => (
            <button
              key={app.id}
              type="button"
              className={`app-list-item ${selectedAppId === app.id ? 'app-list-item-active' : ''}`}
              onClick={() => setSelectedAppId(app.id)}
            >
              <span className="app-list-name">{app.name}</span>
              <span className="app-list-meta">
                {app.environment} / {app.services} services
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
