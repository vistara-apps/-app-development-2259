import React from 'react';
import { Play, Loader } from 'lucide-react';
import { useApp } from '../context/AppContext';

const GenerateVideoButton = () => {
  const { isGenerating, generateVideo, currentScenario } = useApp();

  const handleGenerate = async () => {
    if (!currentScenario || isGenerating) return;
    
    const nodeCount = currentScenario.routeMapData?.nodes?.length || 0;
    if (nodeCount === 0) {
      alert('Please add some nodes to your route before generating a video.');
      return;
    }

    await generateVideo();
  };

  return (
    <button
      onClick={handleGenerate}
      disabled={isGenerating}
      className={`flex items-center space-x-2 px-6 py-3 rounded-md font-medium transition-all ${
        isGenerating
          ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
          : 'bg-accent text-bg hover:opacity-80 shadow-lg hover:shadow-xl'
      }`}
    >
      {isGenerating ? (
        <>
          <Loader className="h-5 w-5 animate-spin" />
          <span>Generating...</span>
        </>
      ) : (
        <>
          <Play className="h-5 w-5" />
          <span>Generate Video</span>
        </>
      )}
    </button>
  );
};

export default GenerateVideoButton;