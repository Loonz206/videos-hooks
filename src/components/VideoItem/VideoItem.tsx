import './VideoItem.css';
import type { Video } from '../../hooks/useVideos.ts';

const VideoItem = ({
  video,
  onVideoSelect,
}: {
  video: Video;
  onVideoSelect: (video: Video) => void;
}) => {
  if (!video) return null;

  const handleSelect = () => {
    onVideoSelect(video);
  };

  return (
    <button type="button" className="video-item-card" onClick={handleSelect}>
      <img
        className="video-item-card__thumbnail"
        src={video.snippet.thumbnails.medium.url}
        alt={video.snippet.description || video.snippet.title}
        loading="lazy"
        width="320"
        height="180"
      />
      <div className="video-item-card__content">
        <h3 className="video-item-card__title">{video.snippet.title}</h3>
        <p className="video-item-card__meta">Video result</p>
      </div>
    </button>
  );
};

export default VideoItem;
