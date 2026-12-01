import VideoItem from '../VideoItem/VideoItem.tsx';

const VideoList = ({
  videos,
  onVideoSelect,
}: {
  videos: any[];
  onVideoSelect: (video: any) => void;
}) => {
  const renderedList = videos.map((video) => {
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
