import { Activity, Cpu, Info } from 'lucide-react';
import type { ServiceNode, ServiceNodeData, ServiceStatus } from '../types';
import { useUiStore } from '../store/ui-store';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent } from './ui/tabs';
import { Textarea } from './ui/textarea';

type NodeInspectorProps = {
  node: ServiceNode | null;
  onUpdateNodeData: (nodeId: string, data: Partial<ServiceNodeData>) => void;
  onAddNode: () => void;
};

function statusTone(status: ServiceStatus) {
  if (status === 'Healthy') return 'success';
  if (status === 'Degraded') return 'warning';
  return 'danger';
}

function clampLoad(value: number) {
  if (Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

export function NodeInspector({ node, onUpdateNodeData, onAddNode }: NodeInspectorProps) {
  const activeTab = useUiStore((state) => state.activeInspectorTab);
  const setActiveTab = useUiStore((state) => state.setActiveInspectorTab);

  if (!node) {
    return (
      <section className="panel-section inspector-empty">
        <div className="empty-icon">
          <Info size={20} aria-hidden="true" />
        </div>
        <h2>No node selected</h2>
        <p>Select a service in the graph to inspect and edit its runtime settings.</p>
        <Button onClick={onAddNode}>Add Node</Button>
      </section>
    );
  }

  function update(data: Partial<ServiceNodeData>) {
    if (node) {
      onUpdateNodeData(node.id, data);
    }
  }

  const load = clampLoad(node.data.load);

  return (
    <section className="panel-section inspector-section">
      <div className="inspector-title-row">
        <div>
          <span className="eyebrow">Service Node</span>
          <h2>{node.data.label}</h2>
        </div>
        <Badge tone={statusTone(node.data.status)}>{node.data.status}</Badge>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        options={[
          { value: 'config', label: 'Config' },
          { value: 'runtime', label: 'Runtime' },
        ]}
      >
        <TabsContent activeValue={activeTab} value="config">
          <label className="field">
            <span>Name</span>
            <Input value={node.data.label} onChange={(event) => update({ label: event.target.value })} />
          </label>
          <label className="field">
            <span>Description</span>
            <Textarea
              rows={4}
              value={node.data.description}
              onChange={(event) => update({ description: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Status</span>
            <select
              className="input"
              value={node.data.status}
              onChange={(event) => update({ status: event.target.value as ServiceStatus })}
            >
              <option>Healthy</option>
              <option>Degraded</option>
              <option>Down</option>
            </select>
          </label>
        </TabsContent>

        <TabsContent activeValue={activeTab} value="runtime">
          <div className="metric-card">
            <div>
              <span className="metric-label">Runtime Load</span>
              <strong>{load}%</strong>
            </div>
            <Activity size={20} aria-hidden="true" />
          </div>
          <label className="field">
            <span>Load limit</span>
            <div className="range-row">
              <input
                className="range"
                type="range"
                min={0}
                max={100}
                value={load}
                onChange={(event) => update({ load: clampLoad(event.target.valueAsNumber) })}
              />
              <Input
                className="number-input"
                type="number"
                min={0}
                max={100}
                value={load}
                onChange={(event) => update({ load: clampLoad(event.target.valueAsNumber) })}
              />
            </div>
          </label>
          <div className="runtime-note">
            <Cpu size={17} aria-hidden="true" />
            <span>Runtime changes are persisted into the selected ReactFlow node data.</span>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
