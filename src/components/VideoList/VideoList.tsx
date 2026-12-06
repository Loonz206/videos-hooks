import VideoItem from '../VideoItem/VideoItem.tsx';
import type { Video } from '../../hooks/useVideos.ts';

const VideoList = ({
  videos,
  onVideoSelect,
}: {
  videos: Video[];
  onVideoSelect: (video: Video) => void;
}) => {
  const renderedList = videos
    .filter((video) => {
      return Boolean(video?.id?.videoId?.trim());
    })
    .map((video) => {
      return (
        <VideoItem
          key={video.id.videoId}
          video={video}
          onVideoSelect={onVideoSelect}
        />
      );
    });
  return <div className="video-list">{renderedList}</div>;
};

export default VideoList;
