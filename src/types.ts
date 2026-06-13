import type { Edge, Node } from '@xyflow/react';

export type AppSummary = {
  id: string;
  name: string;
  environment: 'Production' | 'Staging' | 'Development';
  services: number;
};

export type ServiceStatus = 'Healthy' | 'Degraded' | 'Down';

export type ServiceNodeData = {
  label: string;
  description: string;
  status: ServiceStatus;
  load: number;
  kind: 'service' | 'database';
};

export type ServiceNode = Node<ServiceNodeData>;

export type AppGraph = {
  nodes: ServiceNode[];
  edges: Edge[];
};
