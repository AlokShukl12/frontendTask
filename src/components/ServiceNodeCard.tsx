import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Database, Server } from 'lucide-react';
import { Badge } from './ui/badge';
import type { ServiceNode } from '../types';

function statusTone(status: ServiceNode['data']['status']) {
  if (status === 'Healthy') return 'success';
  if (status === 'Degraded') return 'warning';
  return 'danger';
}

function ServiceNodeCard({ data, selected }: NodeProps<ServiceNode>) {
  const Icon = data.kind === 'database' ? Database : Server;

  return (
    <div className={`flow-node ${selected ? 'flow-node-selected' : ''}`}>
      <Handle type="target" position={Position.Left} />
      <div className="flow-node-header">
        <span className="flow-node-icon">
          <Icon size={15} aria-hidden="true" />
        </span>
        <Badge tone={statusTone(data.status)}>{data.status}</Badge>
      </div>
      <div className="flow-node-title">{data.label}</div>
      <div className="flow-node-meta">{data.kind === 'database' ? 'Database' : 'Service'}</div>
      <div className="flow-node-load">
        <span style={{ width: `${data.load}%` }} />
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(ServiceNodeCard);
