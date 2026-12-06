import './VideoDetail.css';

interface Video {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
  };
}

const VideoDetail = ({
  video,
  isLoading = false,
}: {
  video: Video | null;
  isLoading?: boolean;
}) => {
  if (isLoading) {
    return <div className="video-detail__loading">Loading...</div>;
  }

  if (!video) {
    return (
      <div className="video-detail__loading">
        Search for a video to get started.
      </div>
    );
  }

  const videoId = video.id?.videoId?.trim();

  if (!videoId) {
    return (
      <div className="video-detail__loading">
        This video is unavailable. Try selecting another result.
      </div>
    );
  }

  const videoSrc = `https://www.youtube.com/embed/${videoId}`;
  return (
    <article className="video-detail">
      <div className="video-detail__embed">
        <iframe
          title="video player"
          src={videoSrc}
          width="560"
          height="315"
          allowFullScreen
          style={{ border: 0 }}
        />
      </div>
      <div className="video-detail__card">
        <h1 className="video-detail__title">{video.snippet.title}</h1>
        <p className="video-detail__description">{video.snippet.description}</p>
      </div>
    </article>
  );
};

export default VideoDetail;
