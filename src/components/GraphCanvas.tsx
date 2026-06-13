import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  type Edge,
  type EdgeChange,
  type NodeChange,
  type OnNodesDelete,
} from '@xyflow/react';
import ServiceNodeCard from './ServiceNodeCard';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import type { ServiceNode } from '../types';

const nodeTypes = {
  serviceNode: ServiceNodeCard,
};

type GraphCanvasProps = {
  nodes: ServiceNode[];
  edges: Edge[];
  isLoading: boolean;
  error: Error | null;
  onNodesChange: (changes: NodeChange<ServiceNode>[]) => void;
  onEdgesChange: (changes: EdgeChange<Edge>[]) => void;
  onSelectionChange: (nodeId: string | null) => void;
  onNodesDelete: OnNodesDelete<ServiceNode>;
  onRetry: () => void;
};

export function GraphCanvas({
  nodes,
  edges,
  isLoading,
  error,
  onNodesChange,
  onEdgesChange,
  onSelectionChange,
  onNodesDelete,
  onRetry,
}: GraphCanvasProps) {
  if (isLoading) {
    return (
      <main className="canvas-shell canvas-center">
        <Skeleton className="canvas-loading" />
      </main>
    );
  }

  if (error) {
    return (
      <main className="canvas-shell canvas-center">
        <div className="empty-state">
          <h2>Graph failed to load</h2>
          <p>{error.message}</p>
          <Button onClick={onRetry}>Retry</Button>
        </div>
      </main>
    );
  }

  return (
    <main className="canvas-shell">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={(_, node) => onSelectionChange(node.id)}
        onPaneClick={() => onSelectionChange(null)}
        onNodesDelete={onNodesDelete}
        deleteKeyCode={['Backspace', 'Delete']}
        fitView
        fitViewOptions={{ padding: 0.2 }}
      >
        <Background variant={BackgroundVariant.Dots} gap={22} size={1.4} color="#b8c1cc" />
        <Controls showInteractive={false} />
        <MiniMap pannable zoomable />
      </ReactFlow>
    </main>
  );
}
