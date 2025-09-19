import React, { useState } from 'react';
import { Plus, Copy, GitBranch, Edit2, Trash2, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';

const ScenarioManager = () => {
  const { scenarios, currentScenario, setCurrentScenario, createScenario } = useApp();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const handleSelectScenario = (scenario) => {
    setCurrentScenario(scenario);
  };

  const handleCreateBranch = (baseScenario) => {
    const branchName = `${baseScenario.scenarioName} - Branch ${scenarios.filter(s => s.isBranchOf === baseScenario.scenarioId).length + 1}`;
    createScenario(branchName, baseScenario);
    setShowCreateModal(false);
  };

  return (
    <div className="h-full flex flex-col bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-text-primary">Scenario Management</h3>
            <span className="text-sm text-text-secondary">
              {scenarios.length} scenarios
            </span>
          </div>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity"
          >
            <Plus className="h-4 w-4" />
            <span>New Scenario</span>
          </button>
        </div>
      </div>

      {/* Scenarios List */}
      <div className="flex-1 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {scenarios.map((scenario) => (
            <ScenarioCard
              key={scenario.scenarioId}
              scenario={scenario}
              isActive={currentScenario?.scenarioId === scenario.scenarioId}
              onSelect={() => handleSelectScenario(scenario)}
              onCreateBranch={() => handleCreateBranch(scenario)}
            />
          ))}
        </div>

        {scenarios.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-text-secondary">
              <GitBranch className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No Scenarios Yet</h3>
              <p className="mb-4">Create your first scenario to start building video sequences</p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity"
              >
                Create Scenario
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <CreateScenarioModal
          onClose={() => setShowCreateModal(false)}
          onCreate={(name) => {
            createScenario(name);
            setShowCreateModal(false);
          }}
        />
      )}
    </div>
  );
};

const ScenarioCard = ({ scenario, isActive, onSelect, onCreateBranch }) => {
  const nodeCount = scenario.routeMapData?.nodes?.length || 0;
  const connectionCount = scenario.routeMapData?.connections?.length || 0;

  return (
    <div
      className={`bg-surface rounded-lg p-4 cursor-pointer transition-all hover:bg-gray-700 ${
        isActive ? 'ring-2 ring-accent' : ''
      }`}
      onClick={onSelect}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <GitBranch className="h-5 w-5 text-accent" />
          {scenario.isBranchOf && (
            <span className="text-xs bg-yellow-500 text-bg px-2 py-1 rounded-md font-medium">
              BRANCH
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCreateBranch();
            }}
            className="p-1 text-text-secondary hover:text-accent transition-colors"
          >
            <Copy className="h-4 w-4" />
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              // Handle edit
            }}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors"
          >
            <Edit2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <h4 className="text-lg font-semibold text-text-primary mb-2">
        {scenario.scenarioName}
      </h4>

      <div className="space-y-2 text-sm text-text-secondary">
        <div className="flex justify-between">
          <span>Nodes:</span>
          <span>{nodeCount}</span>
        </div>
        <div className="flex justify-between">
          <span>Connections:</span>
          <span>{connectionCount}</span>
        </div>
        <div className="flex justify-between">
          <span>Updated:</span>
          <span>{new Date(scenario.updatedAt).toLocaleDateString()}</span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-700 flex items-center justify-between">
        <span className={`text-xs px-2 py-1 rounded-md font-medium ${
          isActive ? 'bg-accent text-bg' : 'bg-gray-700 text-text-secondary'
        }`}>
          {isActive ? 'ACTIVE' : 'INACTIVE'}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="flex items-center space-x-1 text-xs text-accent hover:text-green-400 transition-colors"
        >
          <Play className="h-3 w-3" />
          <span>Open</span>
        </button>
      </div>
    </div>
  );
};

const CreateScenarioModal = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onCreate(name.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-surface rounded-lg w-full max-w-md mx-4">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Create New Scenario</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Scenario Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter scenario name..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                autoFocus
              />
            </div>

            <div className="flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!name.trim()}
                className="px-4 py-2 bg-accent text-bg rounded-md font-medium hover:opacity-80 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ScenarioManager;