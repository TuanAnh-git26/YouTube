import React, { useState, useEffect } from 'react';
import type { FavoriteVideo } from '../types';
import VideoModal from '../components/VideoModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getFavorites, removeFavorite, toggleFavorite } from '../utils/storage';
import { useNavigate } from 'react-router-dom';

const FavoritesPage: React.FC = () => {
    const { user } = useAuth();
    const { toast } = useToast();
    const navigate = useNavigate();

    const [favs, setFavs] = useState<FavoriteVideo[]>([]);
    const [selectedVideo, setSelectedVideo] = useState<FavoriteVideo | null>(null);
    const [favVersion, setFavVersion] = useState(0);

    const loadFavs = () => {
        if (user) setFavs(getFavorites(user.email));
        else setFavs([]);
    };

    useEffect(() => {
        loadFavs();
    }, [user, favVersion]);

    if (!user) {
        return (
            <div className="main">
                <div className="empty">
                    <div className="empty-icon">🔒</div>
                    <div className="empty-title">Vui lòng đăng nhập</div>
                    <div className="empty-sub">
                        <button className="nav-btn primary" style={{ marginTop: 16 }} onClick={() => navigate('/login')}>
                            Đăng nhập ngay
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const handleRemove = (videoId: string) => {
        removeFavorite(user.email, videoId);
        setFavVersion((v) => v + 1);
        toast('Đã xóa khỏi yêu thích', 'info');

        if (selectedVideo?.videoId === videoId) {
            setSelectedVideo(null);
        }
    };

    const handleToggleFav = (video: FavoriteVideo) => {
        const added = toggleFavorite(user.email, video);
        toast(added ? 'Đã thêm vào yêu thích ♥' : 'Đã xóa khỏi yêu thích', added ? 'success' : 'info');
        setFavVersion((v) => v + 1);
    };

    return (
        <div className="main">
            <div className="section-label">VIDEO YÊU THÍCH ({favs.length})</div>

            {favs.length === 0 ? (
                <div className="empty">
                    <div className="empty-icon">♡</div>
                    <div className="empty-title">Chưa có video yêu thích</div>
                    <div className="empty-sub">
                        <button className="nav-btn" style={{ marginTop: 16 }} onClick={() => navigate('/')}>
                            Tìm kiếm video ngay
                        </button>
                    </div>
                </div>
            ) : (
                <div className="video-grid">
                    {favs.map((v) => (
                        <div key={v.videoId} className="video-card" style={{ cursor: 'default' }}>
                            <div
                                className="thumb-wrap"
                                style={{ cursor: 'pointer' }}
                                onClick={() => setSelectedVideo(v)}
                            >
                                <img
                                    src={v.thumbnail || `https://img.youtube.com/vi/${v.videoId}/mqdefault.jpg`}
                                    alt={v.title}
                                />
                                <div className="play-overlay">
                                    <div className="play-btn-icon">▶</div>
                                </div>
                            </div>

                            <div className="card-info">
                                <div className="card-title">{v.title}</div>
                                <div className="card-channel">{v.channelTitle}</div>
                                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                                    <button className="watch-btn" onClick={() => setSelectedVideo(v)}>
                                        ▶ Xem
                                    </button>
                                    <button className="delete-fav-btn" onClick={() => handleRemove(v.videoId)}>
                                        ✕ Xóa
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {selectedVideo && (
                <VideoModal
                    video={selectedVideo}
                    onClose={() => setSelectedVideo(null)}
                    onToggleFav={() => handleToggleFav(selectedVideo)}
                    favVersion={favVersion}
                />
            )}
        </div>
    );
};

export default FavoritesPage;