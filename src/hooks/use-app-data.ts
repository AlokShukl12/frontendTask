import { useQuery } from '@tanstack/react-query';
import { getAppGraph, getApps } from '../mocks/api';

export function useAppsQuery() {
  return useQuery({
    queryKey: ['apps'],
    queryFn: getApps,
  });
}

export function useAppGraphQuery(appId: string) {
  return useQuery({
    queryKey: ['apps', appId, 'graph'],
    queryFn: () => getAppGraph(appId),
  });
}
