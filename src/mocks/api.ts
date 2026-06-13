import type { AppGraph, AppSummary } from '../types';

const apps: AppSummary[] = [
  { id: 'commerce', name: 'Commerce Core', environment: 'Production', services: 5 },
  { id: 'identity', name: 'Identity Hub', environment: 'Staging', services: 4 },
  { id: 'analytics', name: 'Analytics Mesh', environment: 'Development', services: 3 },
];

const graphs: Record<string, AppGraph> = {
  commerce: {
    nodes: [
      {
        id: 'gateway',
        type: 'serviceNode',
        position: { x: 60, y: 110 },
        data: {
          label: 'API Gateway',
          description: 'Routes storefront traffic into the commerce platform.',
          status: 'Healthy',
          load: 42,
          kind: 'service',
        },
      },
      {
        id: 'checkout',
        type: 'serviceNode',
        position: { x: 360, y: 70 },
        data: {
          label: 'Checkout',
          description: 'Coordinates carts, payments, and order creation.',
          status: 'Degraded',
          load: 68,
          kind: 'service',
        },
      },
      {
        id: 'orders-db',
        type: 'serviceNode',
        position: { x: 660, y: 150 },
        data: {
          label: 'Orders DB',
          description: 'Primary order and fulfillment datastore.',
          status: 'Healthy',
          load: 54,
          kind: 'database',
        },
      },
    ],
    edges: [
      { id: 'gateway-checkout', source: 'gateway', target: 'checkout', animated: true },
      { id: 'checkout-orders', source: 'checkout', target: 'orders-db' },
    ],
  },
  identity: {
    nodes: [
      {
        id: 'auth',
        type: 'serviceNode',
        position: { x: 80, y: 95 },
        data: {
          label: 'Auth Service',
          description: 'Issues sessions and access tokens.',
          status: 'Healthy',
          load: 35,
          kind: 'service',
        },
      },
      {
        id: 'profile',
        type: 'serviceNode',
        position: { x: 380, y: 90 },
        data: {
          label: 'Profile API',
          description: 'Serves user account metadata.',
          status: 'Healthy',
          load: 48,
          kind: 'service',
        },
      },
      {
        id: 'directory',
        type: 'serviceNode',
        position: { x: 650, y: 185 },
        data: {
          label: 'Directory DB',
          description: 'Stores identity records and access policy references.',
          status: 'Down',
          load: 91,
          kind: 'database',
        },
      },
    ],
    edges: [
      { id: 'auth-profile', source: 'auth', target: 'profile', animated: true },
      { id: 'profile-directory', source: 'profile', target: 'directory' },
    ],
  },
  analytics: {
    nodes: [
      {
        id: 'collector',
        type: 'serviceNode',
        position: { x: 90, y: 100 },
        data: {
          label: 'Event Collector',
          description: 'Receives product and behavior events.',
          status: 'Healthy',
          load: 58,
          kind: 'service',
        },
      },
      {
        id: 'stream',
        type: 'serviceNode',
        position: { x: 365, y: 70 },
        data: {
          label: 'Stream Worker',
          description: 'Normalizes and enriches incoming events.',
          status: 'Degraded',
          load: 76,
          kind: 'service',
        },
      },
      {
        id: 'warehouse',
        type: 'serviceNode',
        position: { x: 640, y: 160 },
        data: {
          label: 'Warehouse',
          description: 'Stores modeled analytics datasets.',
          status: 'Healthy',
          load: 61,
          kind: 'database',
        },
      },
    ],
    edges: [
      { id: 'collector-stream', source: 'collector', target: 'stream', animated: true },
      { id: 'stream-warehouse', source: 'stream', target: 'warehouse' },
    ],
  },
};

let forceError = false;

function delay<T>(value: T, ms = 650): Promise<T> {
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (forceError) {
        reject(new Error('Mock API failure is enabled.'));
        return;
      }

      resolve(structuredClone(value));
    }, ms);
  });
}

export function setMockApiError(enabled: boolean) {
  forceError = enabled;
}

export function getMockApiError() {
  return forceError;
}

export function getApps() {
  return delay(apps, 450);
}

export function getAppGraph(appId: string) {
  const graph = graphs[appId];

  if (!graph) {
    return Promise.reject(new Error(`No graph found for app "${appId}".`));
  }

  return delay(graph);
}
