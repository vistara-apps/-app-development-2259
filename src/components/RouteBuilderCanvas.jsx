import React, { useState, useRef, useCallback } from 'react';
import { Plus, Play, Download, Save, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import GenerateVideoButton from './GenerateVideoButton';

const NODE_TYPES = {
  start: { color: 'bg-green-500', label: 'Start' },
  video: { color: 'bg-blue-500', label: 'Video' },
  image: { color: 'bg-purple-500', label: 'Image' },
  audio: { color: 'bg-yellow-500', label: 'Audio' },
  text: { color: 'bg-pink-500', label: 'Text' },
  content: { color: 'bg-indigo-500', label: 'Content' },
  end: { color: 'bg-red-500', label: 'End' }
};

const RouteBuilderCanvas = () => {
  const { currentScenario, updateScenarioRouteMap, isGenerating } = useApp();
  const [selectedNode, setSelectedNode] = useState(null);
  const [draggedNode, setDraggedNode] = useState(null);
  const [connectionMode, setConnectionMode] = useState(false);
  const [connectionStart, setConnectionStart] = useState(null);
  const canvasRef = useRef(null);

  const nodes = currentScenario?.routeMapData?.nodes || [];
  const connections = currentScenario?.routeMapData?.connections || [];

  const handleNodeDrag = useCallback((nodeId, position) => {
    const updatedNodes = nodes.map(node =>
      node.id === nodeId ? { ...node, position } : node
    );
    updateScenarioRouteMap({
      ...currentScenario.routeMapData,
      nodes: updatedNodes
    });
  }, [nodes, currentScenario, updateScenarioRouteMap]);

  const addNode = (type) => {
    const newNode = {
      id: `${type}-${Date.now()}`,
      type,
      position: { x: 200 + nodes.length * 150, y: 150 },
      data: { label: `${NODE_TYPES[type].label} ${nodes.filter(n => n.type === type).length + 1}` }
    };

    updateScenarioRouteMap({
      ...currentScenario.routeMapData,
      nodes: [...nodes, newNode]
    });
  };

  const deleteNode = (nodeId) => {
    const updatedNodes = nodes.filter(node => node.id !== nodeId);
    const updatedConnections = connections.filter(
      conn => conn.from !== nodeId && conn.to !== nodeId
    );
    
    updateScenarioRouteMap({
      nodes: updatedNodes,
      connections: updatedConnections
    });
  };

  const startConnection = (nodeId) => {
    setConnectionMode(true);
    setConnectionStart(nodeId);
  };

  const completeConnection = (endNodeId) => {
    if (connectionStart && connectionStart !== endNodeId) {
      const newConnection = { from: connectionStart, to: endNodeId };
      const connectionExists = connections.some(
        conn => conn.from === connectionStart && conn.to === endNodeId
      );
      
      if (!connectionExists) {
        updateScenarioRouteMap({
          ...currentScenario.routeMapData,
          connections: [...connections, newConnection]
        });
      }
    }
    setConnectionMode(false);
    setConnectionStart(null);
  };

  const getNodePosition = (nodeId) => {
    const node = nodes.find(n => n.id === nodeId);
    return node ? node.position : { x: 0, y: 0 };
  };

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Toolbar */}
      <div className="bg-surface border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-text-primary">
              {currentScenario?.scenarioName || 'Untitled Scenario'}
            </h3>
            
            {/* Node Types */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">Add:</span>
              {Object.entries(NODE_TYPES).map(([type, config]) => (
                <button
                  key={type}
                  onClick={() => addNode(type)}
                  className={`px-3 py-1 rounded-md text-xs font-medium text-white ${config.color} hover:opacity-80 transition-opacity`}
                >
                  {config.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1 px-3 py-2 bg-gray-700 text-text-primary rounded-md hover:bg-gray-600 transition-colors">
              <Save className="h-4 w-4" />
              <span className="text-sm">Save</span>
            </button>
            
            <GenerateVideoButton />
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative overflow-auto canvas-grid" ref={canvasRef}>
        <div className="relative w-full h-full min-w-[1200px] min-h-[800px]">
          {/* Connections */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {connections.map((connection, index) => {
              const fromPos = getNodePosition(connection.from);
              const toPos = getNodePosition(connection.to);
              const fromX = fromPos.x + 75; // Center of node
              const fromY = fromPos.y + 25;
              const toX = toPos.x + 75;
              const toY = toPos.y + 25;

              return (
                <line
                  key={index}
                  x1={fromX}
                  y1={fromY}
                  x2={toX}
                  y2={toY}
                  stroke="hsl(140, 70%, 50%)"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              );
            })}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3.5, 0 7"
                  fill="hsl(140, 70%, 50%)"
                />
              </marker>
            </defs>
          </svg>

          {/* Nodes */}
          {nodes.map((node) => (
            <NodeComponent
              key={node.id}
              node={node}
              isSelected={selectedNode === node.id}
              isConnectionMode={connectionMode}
              isConnectionStart={connectionStart === node.id}
              onSelect={setSelectedNode}
              onDelete={deleteNode}
              onDrag={handleNodeDrag}
              onStartConnection={startConnection}
              onCompleteConnection={completeConnection}
            />
          ))}

          {/* Instructions */}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-text-secondary">
                <h3 className="text-xl font-semibold mb-2">Start Building Your Video Route</h3>
                <p className="mb-4">Add nodes from the toolbar above to create your video sequence</p>
                <button
                  onClick={() => addNode('start')}
                  className="px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity"
                >
                  Add Start Node
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const NodeComponent = ({
  node,
  isSelected,
  isConnectionMode,
  isConnectionStart,
  onSelect,
  onDelete,
  onDrag,
  onStartConnection,
  onCompleteConnection
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const nodeConfig = NODE_TYPES[node.type] || NODE_TYPES.content;

  const handleMouseDown = (e) => {
    if (isConnectionMode) {
      onCompleteConnection(node.id);
      return;
    }

    setIsDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    onSelect(node.id);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    const canvas = e.currentTarget.closest('.canvas-grid');
    const canvasRect = canvas.getBoundingClientRect();
    
    const newPosition = {
      x: e.clientX - canvasRect.left - dragOffset.x,
      y: e.clientY - canvasRect.top - dragOffset.y
    };

    onDrag(node.id, newPosition);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  return (
    <div
      className={`absolute select-none cursor-move ${isDragging ? 'dragging' : ''}`}
      style={{
        left: node.position.x,
        top: node.position.y,
        transform: isDragging ? 'scale(1.05)' : 'scale(1)',
        transition: isDragging ? 'none' : 'transform 0.2s ease',
        zIndex: isSelected ? 10 : 5
      }}
      onMouseDown={handleMouseDown}
    >
      <div
        className={`w-32 h-16 rounded-md flex items-center justify-center text-white font-medium text-sm relative ${
          nodeConfig.color
        } ${
          isSelected ? 'ring-2 ring-accent' : ''
        } ${
          isConnectionStart ? 'ring-2 ring-yellow-400' : ''
        } ${
          isConnectionMode && !isConnectionStart ? 'hover:ring-2 hover:ring-blue-400' : ''
        } shadow-lg`}
      >
        <span>{node.data.label}</span>
        
        {/* Connection point */}
        <button
          className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-accent rounded-full hover:scale-110 transition-transform"
          onClick={(e) => {
            e.stopPropagation();
            onStartConnection(node.id);
          }}
        />

        {/* Delete button */}
        {isSelected && (
          <button
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(node.id);
            }}
          >
            <Trash2 className="h-3 w-3 text-white" />
          </button>
        )}
      </div>
    </div>
  );
};

export default RouteBuilderCanvas;