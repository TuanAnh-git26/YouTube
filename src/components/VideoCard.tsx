import React from 'react';
import type { YouTubeVideo } from '../types';
import { useAuth } from '../context/AuthContext';
import { isFavorited } from '../utils/storage';

interface Props {
    video: YouTubeVideo;
    onClick: () => void;
    onToggleFav: (video: YouTubeVideo) => void;
    favVersion?: number;
}

const VideoCard: React.FC<Props> = ({ video, onClick, onToggleFav }) => {
    const { user } = useAuth();
    const vid = video.id.videoId;
    const { title, channelTitle, thumbnails } = video.snippet;
    const thumb = thumbnails.medium.url;
    const fav = user ? isFavorited(user.email, vid) : false;

    return (
        <div className="video-card" onClick={onClick}>
            <div className="thumb-wrap">
                <img src={thumb} alt={title} loading="lazy" />
                <div className="play-overlay">
                    <div className="play-btn-icon">▶</div>
                </div>
            </div>

            {user && (
                <button
                    className={`fav-btn ${fav ? 'active' : ''}`}
                    title={fav ? 'Bỏ yêu thích' : 'Thêm yêu thích'}
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleFav(video);
                    }}
                >
                    {fav ? '♥' : '♡'}
                </button>
            )}

            <div className="card-info">
                <div className="card-title">{title}</div>
                <div className="card-channel">{channelTitle}</div>
            </div>
        </div>
    );
};

export default VideoCard;