import React, { useEffect } from 'react';
import type { YouTubeVideo, FavoriteVideo } from '../types';
import { useAuth } from '../context/AuthContext';
import { isFavorited } from '../utils/storage';

interface Props {
    video: YouTubeVideo | FavoriteVideo;
    onClose: () => void;
    onToggleFav: (video: YouTubeVideo | FavoriteVideo) => void;
    favVersion?: number;
}

const getVideoFields = (video: YouTubeVideo | FavoriteVideo) => {
    if ('snippet' in video) {
        return {
            videoId: video.id.videoId,
            title: video.snippet.title,
            channelTitle: video.snippet.channelTitle,
        };
    }

    return {
        videoId: video.videoId,
        title: video.title,
        channelTitle: video.channelTitle,
    };
};

const VideoModal: React.FC<Props> = ({ video, onClose, onToggleFav }) => {
    const { user } = useAuth();
    const { videoId, title, channelTitle } = getVideoFields(video);
    const fav = user ? isFavorited(user.email, videoId) : false;

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    return (
        <div
            className="modal-backdrop"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="modal modal-wrap">
                <button className="modal-close" onClick={onClose}>
                    ✕
                </button>

                <div className="modal-video">
                    <iframe
                        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                        title={title}
                    />
                </div>

                <div className="modal-info">
                    <div className="modal-title">{title}</div>
                    <div className="modal-channel">📺 {channelTitle}</div>

                    <div className="modal-actions">
                        {user ? (
                            <button
                                className={`nav-btn ${fav ? 'primary' : ''}`}
                                style={fav ? {} : { borderColor: 'var(--accent)', color: 'var(--accent2)' }}
                                onClick={() => onToggleFav(video)}
                            >
                                {fav ? '♥ Đã yêu thích' : '♡ Thêm vào yêu thích'}
                            </button>
                        ) : (
                            <div className="chip">🔒 Đăng nhập để lưu yêu thích</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoModal;