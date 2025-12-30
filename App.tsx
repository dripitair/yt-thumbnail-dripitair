
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import Controls from './components/Controls';
import Feed from './components/Feed';
import ComparisonModes from './components/ComparisonModes';
import { Theme, ViewMode, VideoItem } from './types';
import { generateDummyData } from './constants';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [userThumbnails, setUserThumbnails] = useState<VideoItem[]>([]);
  const [globalTitle, setGlobalTitle] = useState<string>("My Awesome Video Title");
  const [highlightUser, setHighlightUser] = useState<boolean>(false);
  const [zoomOut, setZoomOut] = useState<boolean>(false);
  const [mixedFeed, setMixedFeed] = useState<VideoItem[]>([]);

  // Initial dummy data
  const dummyData = useMemo(() => generateDummyData(40), []);

  const mixFeed = useCallback((uploaded: VideoItem[]) => {
    if (uploaded.length === 0) {
      setMixedFeed(dummyData);
      return;
    }

    const combined = [...dummyData];
    // Randomly inject user thumbnails at intervals
    const step = Math.floor(combined.length / (uploaded.length + 1));
    
    // To make it look natural, we insert user items at "randomish" spots
    const result = [...combined];
    uploaded.forEach((item, idx) => {
      const position = Math.min(
        result.length, 
        (idx + 1) * step + Math.floor(Math.random() * 3)
      );
      result.splice(position, 0, item);
    });

    setMixedFeed(result);
  }, [dummyData]);

  useEffect(() => {
    mixFeed(userThumbnails);
  }, [userThumbnails, mixFeed]);

  const handleShuffle = () => {
    // Re-mix with current user thumbnails
    const shuffledDummies = [...dummyData].sort(() => Math.random() - 0.5);
    const combined = [...shuffledDummies];
    const step = Math.floor(combined.length / (userThumbnails.length + 1));
    const result = [...combined];
    
    userThumbnails.forEach((item, idx) => {
      const position = Math.min(result.length, (idx + 1) * step + Math.floor(Math.random() * 5));
      result.splice(position, 0, item);
    });
    setMixedFeed(result);
  };

  const handleUpload = (files: File[]) => {
    const newItems: VideoItem[] = files.map((file, idx) => ({
      id: `user-${Date.now()}-${idx}`,
      thumbnail: URL.createObjectURL(file),
      title: globalTitle,
      channelName: "Your Channel",
      views: "0 views",
      postedTime: "Just now",
      avatar: "https://picsum.photos/seed/user-avatar/100/100",
      isUserUploaded: true
    }));

    setUserThumbnails(prev => {
      // Increased limit to 20
      const updated = [...prev, ...newItems].slice(0, 20);
      return updated;
    });
  };

  const clearThumbnails = () => {
    userThumbnails.forEach(item => URL.revokeObjectURL(item.thumbnail));
    setUserThumbnails([]);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0f0f0f] text-white dark-mode' : 'bg-white text-black'}`}>
      <Header 
        theme={theme} 
        toggleTheme={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')} 
      />

      <main className="max-w-[1400px] mx-auto px-4 py-6">
        <UploadSection 
          onUpload={handleUpload} 
          currentCount={userThumbnails.length} 
          onClear={clearThumbnails}
          theme={theme}
        />

        <div className="mt-8">
          <Controls 
            viewMode={viewMode}
            setViewMode={setViewMode}
            globalTitle={globalTitle}
            setGlobalTitle={setGlobalTitle}
            onShuffle={handleShuffle}
            highlightUser={highlightUser}
            setHighlightUser={setHighlightUser}
            zoomOut={zoomOut}
            setZoomOut={setZoomOut}
            theme={theme}
          />
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
          {viewMode === 'home' && (
            <Feed 
              items={mixedFeed} 
              theme={theme} 
              highlight={highlightUser} 
              zoomOut={zoomOut}
              userTitle={globalTitle}
            />
          )}

          {viewMode === 'ab' && (
            <ComparisonModes 
              type="ab" 
              userItems={userThumbnails} 
              theme={theme} 
              userTitle={globalTitle}
            />
          )}

          {viewMode === 'grid' && (
            <ComparisonModes 
              type="grid" 
              userItems={userThumbnails} 
              theme={theme} 
              userTitle={globalTitle}
            />
          )}
        </div>
      </main>

      <footer className={`py-12 mt-20 border-t ${theme === 'dark' ? 'bg-[#0f0f0f] border-gray-800' : 'bg-gray-50 border-gray-100'}`}>
        <div className="max-w-[1400px] mx-auto px-4 flex flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-6">
            <a 
              href="https://www.linkedin.com/in/numaan-mohd-13185a296/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all hover:scale-105 ${theme === 'dark' ? 'text-gray-300 hover:text-white bg-gray-900' : 'text-gray-600 hover:text-black bg-white shadow-sm'}`}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              LinkedIn
            </a>

            <a 
              href="https://dripitair.github.io/portfolio/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all hover:scale-105 ${theme === 'dark' ? 'text-gray-300 hover:text-white bg-gray-900' : 'text-gray-600 hover:text-black bg-white shadow-sm'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9h18" /></svg>
              Portfolio
            </a>

            <a 
              href="https://wa.me/917670970854" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white transition-all hover:bg-green-700 hover:scale-105 shadow-md"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Contact Me
            </a>
          </div>

          <div className="text-center">
            <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>
              © 2025 <span className="text-red-600 font-bold">dripitair</span> - The Ultimate Thumbnail Creator Tool
            </p>
            <p className={`text-[11px] mt-2 uppercase tracking-widest font-bold ${theme === 'dark' ? 'text-gray-700' : 'text-gray-300'}`}>
              Built for Creators by Numaan Mohd
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
