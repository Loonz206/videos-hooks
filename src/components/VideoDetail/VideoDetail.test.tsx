import { render, screen } from '@testing-library/react';
import VideoDetail from './VideoDetail.tsx';

describe('VideoDetail', () => {
  test('renders loading if no video', () => {
    render(<VideoDetail video={null} isLoading />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  test('renders empty state if no video and not loading', () => {
    render(<VideoDetail video={null} />);
    expect(
      screen.getByText(/search for a video to get started/i),
    ).toBeInTheDocument();
  });

  test('renders unavailable message when video id is missing', () => {
    const video = {
      id: { videoId: '   ' },
      snippet: { title: 'Broken', description: 'Broken Desc' },
    };

    render(<VideoDetail video={video} />);
    expect(
      screen.getByText(
        /this video is unavailable\. try selecting another result\./i,
      ),
    ).toBeInTheDocument();
    expect(screen.queryByTitle('video player')).not.toBeInTheDocument();
  });

  test('renders video details if video is provided', () => {
    const video = {
      id: { videoId: 'abc123' },
      snippet: { title: 'Test Title', description: 'Test Desc' },
    };
    render(<VideoDetail video={video} />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Desc')).toBeInTheDocument();
    expect(screen.getByTitle('video player')).toBeInTheDocument();
  });
});
