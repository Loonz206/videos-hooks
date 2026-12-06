import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './SearchBar/SearchBar.tsx';
import VideoDetail from './VideoDetail/VideoDetail.tsx';
import VideoList from './VideoList/VideoList.tsx';
import useVideos from '../hooks/useVideos.ts';
import type { Video } from '../hooks/useVideos.ts';
import { setDataToCache } from '../util/sessionCache.ts';

export const SearchContext = React.createContext<Video | null>(null);

const App = () => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [videos, search, { isLoading, error, retry, searchTerm }] = useVideos(
    'bacon cheeseburgers',
  );

  useEffect(() => {
    const firstPlayableVideo = videos.find((video) => {
      return Boolean(video?.id?.videoId?.trim());
    });

    if (firstPlayableVideo) {
      setSelectedVideo(firstPlayableVideo);
    } else {
      setSelectedVideo(null);
    }
  }, [videos]);

  useEffect(() => {
    if (selectedVideo) {
      setDataToCache('selectedVideo', selectedVideo);
    }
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
            <VideoDetail video={selectedVideo} isLoading={isLoading} />
          </section>
          <aside className="app-layout__secondary">
            {error ? (
              <div role="alert" aria-live="assertive">
                <p>{error.message}</p>
                <button type="button" onClick={() => void retry()}>
                  Try again
                </button>
              </div>
            ) : null}
            {!isLoading && !error && videos.length === 0 ? (
              <p>No videos found for "{searchTerm}". Try another search.</p>
            ) : (
              <VideoList onVideoSelect={setSelectedVideo} videos={videos} />
            )}
          </aside>
        </main>
      </div>
    </SearchContext.Provider>
  );
};

export default App;
