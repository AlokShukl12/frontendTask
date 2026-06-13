import { X } from 'lucide-react';
import type { ServiceNode, ServiceNodeData } from '../types';
import { useUiStore } from '../store/ui-store';
import { AppSelector } from './AppSelector';
import { NodeInspector } from './NodeInspector';
import { Button } from './ui/button';

type RightPanelProps = {
  selectedNode: ServiceNode | null;
  onUpdateNodeData: (nodeId: string, data: Partial<ServiceNodeData>) => void;
  onAddNode: () => void;
};

export function RightPanel({ selectedNode, onUpdateNodeData, onAddNode }: RightPanelProps) {
  const isOpen = useUiStore((state) => state.isMobilePanelOpen);
  const setOpen = useUiStore((state) => state.setMobilePanelOpen);

  return (
    <>
      <div className={`panel-backdrop ${isOpen ? 'panel-backdrop-open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`right-panel ${isOpen ? 'right-panel-open' : ''}`} aria-label="Application panel">
        <div className="panel-mobile-header">
          <span>Inspector</span>
          <Button size="icon" variant="ghost" onClick={() => setOpen(false)} aria-label="Close panel">
            <X size={18} aria-hidden="true" />
          </Button>
        </div>
        <AppSelector />
        <NodeInspector node={selectedNode} onUpdateNodeData={onUpdateNodeData} onAddNode={onAddNode} />
      </aside>
    </>
  );
}
