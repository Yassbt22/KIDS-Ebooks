import React, { useState } from 'react';
import { PageData } from '../types';
import { ImageDisplay } from './ImageDisplay';

interface BookReaderProps {
  pages: PageData[];
  pageImages: Record<number, string>;
  onImageUpdate: (pageIndex: number, imageData: string) => void;
}

export const BookReader: React.FC<BookReaderProps> = ({ pages, pageImages, onImageUpdate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentPage = pages[currentIndex];
  const isFirstPage = currentIndex === 0;
  const isLastPage = currentIndex === pages.length - 1;

  const goToNext = () => {
    if (!isLastPage) setCurrentIndex(curr => curr + 1);
  };

  const goToPrev = () => {
    if (!isFirstPage) setCurrentIndex(curr => curr - 1);
  };

  return (
    <div className="flex flex-col gap-6">
      
      {/* Navigation Controls (Top) */}
      <div className="flex justify-between items-center px-2">
        <button
          onClick={goToPrev}
          disabled={isFirstPage}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full font-bold text-lg transition-all
            ${isFirstPage 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
              : 'bg-white text-orange-500 shadow-md hover:bg-orange-50 hover:shadow-lg hover:-translate-y-0.5'}
          `}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <span className="text-xl font-bold text-green-800 bg-white/60 px-4 py-1 rounded-lg">
          Page {currentIndex + 1} of {pages.length}
        </span>

        <button
          onClick={goToNext}
          disabled={isLastPage}
          className={`
            flex items-center gap-2 px-4 py-2 rounded-full font-bold text-lg transition-all
            ${isLastPage 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
              : 'bg-white text-orange-500 shadow-md hover:bg-orange-50 hover:shadow-lg hover:-translate-y-0.5'}
          `}
        >
          Next
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Book Content Container */}
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-yellow-100 flex flex-col md:flex-row min-h-[500px]">
        
        {/* Left Page: Illustration */}
        <div className="w-full md:w-1/2 p-6 md:p-8 bg-orange-50 border-b md:border-b-0 md:border-r border-orange-100 flex flex-col justify-center">
            <ImageDisplay 
                sceneDescription={currentPage.sceneDescription}
                currentImage={pageImages[currentPage.id]}
                onImageGenerated={(img) => onImageUpdate(currentPage.id, img)}
            />
            <p className="mt-4 text-xs text-gray-400 text-center uppercase tracking-widest font-bold">
                Illustration
            </p>
        </div>

        {/* Right Page: Text */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center items-center text-center bg-white relative">
            {/* Page Decoration */}
            <div className="absolute top-4 right-4 text-6xl opacity-10 select-none">🌿</div>
            <div className="absolute bottom-4 left-4 text-6xl opacity-10 select-none">🦋</div>

            <h2 className="text-2xl font-bold text-green-700 mb-8 font-serif italic">
                {currentPage.title}
            </h2>

            {currentPage.textOnly ? (
                <div className="text-xl md:text-2xl leading-relaxed text-gray-700 font-medium font-serif italic max-w-md">
                    {currentPage.textOnly}
                </div>
            ) : (
                <div className="space-y-6 w-full max-w-md">
                    {currentPage.dialogue.map((line, idx) => (
                        <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'items-start' : 'items-end'}`}>
                            <div className="bg-blue-50 px-3 py-1 rounded-t-lg text-xs font-bold text-blue-600 uppercase tracking-wider mb-[-4px] z-10 border border-blue-100">
                                {line.speaker}
                            </div>
                            <div className={`
                                relative p-4 rounded-2xl shadow-sm text-lg md:text-xl border-2
                                ${idx % 2 === 0 
                                    ? 'bg-white border-blue-100 rounded-tl-none text-left' 
                                    : 'bg-yellow-50 border-yellow-100 rounded-tr-none text-right'}
                            `}>
                                "{line.text}"
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            <div className="mt-auto pt-8 text-gray-400 text-sm font-light italic">
                Scene: {currentPage.sceneDescription}
            </div>
        </div>
      </div>
    </div>
  );
};