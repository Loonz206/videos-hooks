import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './SearchBar/SearchBar.tsx';
import VideoDetail from './VideoDetail/VideoDetail.tsx';
import VideoList from './VideoList/VideoList.tsx';
import useVideos from '../hooks/useVideos.ts';
import { setDataToCache } from '../util/sessionCache.ts';

export const SearchContext = React.createContext('');

const App = () => {
  // Always call hooks at the top level
  const [selectedVideo, setSelectedVideo] = useState('');
  const [videos, search] = useVideos('bacon cheeseburgers');

  useEffect(() => {
    if (videos.length > 0) {
      setSelectedVideo(videos[0]);
    }
  }, [videos]);

  useEffect(() => {
    setDataToCache(selectedVideo, 'selectedVideo');
  }, [selectedVideo]);

  return (
    <SearchContext.Provider value={selectedVideo}>
      <div className="app-shell">
        <header className="app-topbar">
          <div className="app-logo">
            <span className="app-logo__badge" aria-hidden="true">
              ▶
            </span>
            <span className="app-logo__text">VideoHooks</span>
          </div>
          <SearchBar onFormSubmit={search} />
        </header>
        <main className="app-layout">
          <section className="app-layout__primary">
            <VideoDetail video={selectedVideo} />
          </section>
          <aside className="app-layout__secondary">
            <VideoList onVideoSelect={setSelectedVideo} videos={videos} />
          </aside>
        </main>
      </div>
    </SearchContext.Provider>
  );
};

export default App;
