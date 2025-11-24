import React, { useState } from 'react';
import { generateSceneImage, editSceneImage } from '../services/geminiService';
import { GeneratorState } from '../types';

interface ImageDisplayProps {
  sceneDescription: string;
  currentImage?: string;
  onImageGenerated: (imageData: string) => void;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ 
  sceneDescription, 
  currentImage, 
  onImageGenerated 
}) => {
  const [state, setState] = useState<GeneratorState>(GeneratorState.IDLE);
  const [editPrompt, setEditPrompt] = useState('');
  const [showEditInput, setShowEditInput] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleGenerate = async () => {
    setState(GeneratorState.GENERATING);
    setErrorMsg('');
    try {
      const result = await generateSceneImage(sceneDescription);
      onImageGenerated(result);
      setState(GeneratorState.SUCCESS);
    } catch (err) {
      setErrorMsg("Failed to generate image. Please try again.");
      setState(GeneratorState.ERROR);
    }
  };

  const handleEdit = async () => {
    if (!currentImage || !editPrompt.trim()) return;
    
    setState(GeneratorState.EDITING);
    setErrorMsg('');
    try {
      const result = await editSceneImage(currentImage, editPrompt);
      onImageGenerated(result);
      setState(GeneratorState.SUCCESS);
      setEditPrompt('');
      setShowEditInput(false);
    } catch (err) {
      setErrorMsg("Failed to edit image. Try a simpler prompt.");
      setState(GeneratorState.ERROR);
    }
  };

  const isLoading = state === GeneratorState.GENERATING || state === GeneratorState.EDITING;

  return (
    <div className="relative w-full aspect-square bg-white border-4 border-yellow-300 rounded-xl overflow-hidden shadow-lg group">
      {/* Main Image Area */}
      {currentImage ? (
        <img 
          src={currentImage} 
          alt="Scene illustration" 
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-50 text-gray-400 p-6 text-center">
          <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="mb-4">No illustration yet.</p>
          <button 
            onClick={handleGenerate}
            disabled={isLoading}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full shadow transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Painting...' : 'Generate Picture'}
          </button>
        </div>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-purple-500 mb-3"></div>
          <p className="text-purple-700 font-bold animate-pulse">
            {state === GeneratorState.GENERATING ? 'Creating Magic...' : 'Applying Magic...'}
          </p>
        </div>
      )}

      {/* Error Message */}
      {state === GeneratorState.ERROR && (
        <div className="absolute bottom-4 left-4 right-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg text-sm border border-red-200 text-center">
          {errorMsg}
          <button onClick={() => setState(GeneratorState.IDLE)} className="ml-2 font-bold underline">Dismiss</button>
        </div>
      )}

      {/* Tools Overlay (Visible on Hover/Focus if image exists) */}
      {currentImage && !isLoading && (
        <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button
                onClick={() => setShowEditInput(!showEditInput)}
                className="bg-white/90 hover:bg-white text-purple-600 p-2 rounded-full shadow-md hover:shadow-lg transition-all border border-purple-100 group-hover:opacity-100 opacity-80"
                title="Edit this image with magic"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
            </button>
             <button
                onClick={handleGenerate}
                className="bg-white/90 hover:bg-white text-green-600 p-2 rounded-full shadow-md hover:shadow-lg transition-all border border-green-100 group-hover:opacity-100 opacity-80"
                title="Regenerate completely"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
            </button>
        </div>
      )}

      {/* Edit Input Panel */}
      {showEditInput && currentImage && !isLoading && (
        <div className="absolute inset-x-0 bottom-0 bg-white/95 p-4 border-t border-purple-100 backdrop-blur animate-slide-up">
          <label className="block text-sm font-bold text-purple-800 mb-1">
            Magic Wand Editor
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              placeholder='e.g., "Make it raining", "Add a hat"'
              className="flex-grow border border-purple-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
              onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
            />
            <button
              onClick={handleEdit}
              disabled={!editPrompt.trim()}
              className="bg-purple-500 hover:bg-purple-600 text-white text-sm font-bold py-2 px-4 rounded-lg shadow disabled:opacity-50"
            >
              Go
            </button>
          </div>
          <button 
            onClick={() => setShowEditInput(false)}
            className="text-xs text-gray-500 mt-2 hover:text-gray-700 underline w-full text-center"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};