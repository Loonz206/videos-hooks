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

const VideoDetail = ({ video }: { video: Video | null }) => {
  if (!video) {
    return <div className="video-detail__loading">Loading...</div>;
  }
  const videoSrc = `https://www.youtube.com/embed/${video.id.videoId}`;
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
