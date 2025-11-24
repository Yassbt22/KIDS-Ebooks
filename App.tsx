import React, { useState } from 'react';
import { BookReader } from './components/BookReader';
import { PageData } from './types';
import { STORY_PAGES } from './constants';

const App: React.FC = () => {
  // We store generated images in a map: pageIndex -> base64 string
  const [pageImages, setPageImages] = useState<Record<number, string>>({});

  const handleImageUpdate = (pageIndex: number, imageData: string) => {
    setPageImages((prev) => ({
      ...prev,
      [pageIndex]: imageData,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-green-100 to-blue-100 flex flex-col items-center py-8 px-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-2 drop-shadow-sm">
          Lila's Jungle Adventure
        </h1>
        <p className="text-lg text-green-800 opacity-80 max-w-xl mx-auto">
          An interactive AI-illustrated story. Generate scenes and use the <span className="inline-block bg-purple-200 text-purple-800 px-2 py-0.5 rounded text-sm font-bold">Magic Wand</span> to edit them!
        </p>
      </header>

      <main className="w-full max-w-5xl flex-grow">
        <BookReader 
          pages={STORY_PAGES} 
          pageImages={pageImages}
          onImageUpdate={handleImageUpdate}
        />
      </main>

      <footer className="mt-12 text-center text-sm text-gray-500">
        <p>Powered by Gemini 2.5 Flash Image</p>
      </footer>
    </div>
  );
};

export default App;