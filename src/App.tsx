import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  useReactFlow,
  type Edge,
  type EdgeChange,
  type NodeChange,
  type OnNodesDelete,
} from '@xyflow/react';
import { AppRail } from './components/AppRail';
import { GraphCanvas } from './components/GraphCanvas';
import { RightPanel } from './components/RightPanel';
import { TopBar } from './components/TopBar';
import { useAppGraphQuery } from './hooks/use-app-data';
import { useUiStore } from './store/ui-store';
import type { ServiceNode, ServiceNodeData } from './types';

function App() {
  const selectedAppId = useUiStore((state) => state.selectedAppId);
  const selectedNodeId = useUiStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useUiStore((state) => state.setSelectedNodeId);
  const { fitView } = useReactFlow<ServiceNode, Edge>();
  const graphQuery = useAppGraphQuery(selectedAppId);
  const graph = graphQuery.data;
  const [nodes, setNodes] = useState<ServiceNode[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  useEffect(() => {
    if (graph) {
      setNodes(graph.nodes);
      setEdges(graph.edges);
      setSelectedNodeId(null);
      window.setTimeout(() => void fitView({ padding: 0.2 }), 0);
    }
  }, [fitView, graph, setSelectedNodeId]);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  );

  const onNodesChange = useCallback(
    (changes: NodeChange<ServiceNode>[]) => setNodes((current) => applyNodeChanges(changes, current)),
    [],
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange<Edge>[]) => setEdges((current) => applyEdgeChanges(changes, current)),
    [],
  );

  const onNodesDelete: OnNodesDelete<ServiceNode> = useCallback(
    (deletedNodes) => {
      if (deletedNodes.some((node) => node.id === selectedNodeId)) {
        setSelectedNodeId(null);
      }
    },
    [selectedNodeId, setSelectedNodeId],
  );

  const updateNodeData = useCallback((nodeId: string, data: Partial<ServiceNodeData>) => {
    setNodes((current) =>
      current.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              data: {
                ...node.data,
                ...data,
              },
            }
          : node,
      ),
    );
  }, []);

  const addNode = useCallback(() => {
    const id = `service-${Date.now()}`;
    const nextNode: ServiceNode = {
      id,
      type: 'serviceNode',
      position: { x: 140 + nodes.length * 45, y: 260 },
      data: {
        label: 'New Service',
        description: 'New service node',
        status: 'Healthy',
        load: 20,
        kind: 'service',
      },
    };

    setNodes((current) => [...current, nextNode]);
    setEdges((current) =>
      nodes[0] ? addEdge({ id: `${nodes[0].id}-${id}`, source: nodes[0].id, target: id }, current) : current,
    );
    setSelectedNodeId(id);
  }, [nodes, setSelectedNodeId]);

  return (
    <div className="app-shell">
      <TopBar onFitView={() => void fitView({ padding: 0.2 })} />
      <div className="workspace">
        <AppRail />
        <GraphCanvas
          nodes={nodes}
          edges={edges}
          isLoading={graphQuery.isLoading}
          error={graphQuery.error}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onSelectionChange={setSelectedNodeId}
          onNodesDelete={onNodesDelete}
          onRetry={() => void graphQuery.refetch()}
        />
        <RightPanel selectedNode={selectedNode} onUpdateNodeData={updateNodeData} onAddNode={addNode} />
      </div>
    </div>
  );
}

export default App;
