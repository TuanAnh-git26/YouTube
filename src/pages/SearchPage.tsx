import React, { useState } from 'react';
import type { YouTubeVideo, FavoriteVideo } from '../types';
import VideoCard from '../components/VideoCard';
import VideoModal from '../components/VideoModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { toggleFavorite } from '../utils/storage';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY as string;

const SearchPage: React.FC = () => {
    const { user } = useAuth();
    const { toast } = useToast();

    const [query, setQuery] = useState('');
    const [results, setResults] = useState<YouTubeVideo[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);
    const [favVersion, setFavVersion] = useState(0);

    const search = async () => {
        if (!query.trim()) return;

        if (!API_KEY) {
            toast('Chưa cấu hình VITE_YOUTUBE_API_KEY trong file .env!', 'error');
            return;
        }

        setLoading(true);
        setSearched(true);

        try {
            const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(
                query
            )}&maxResults=16&key=${API_KEY}`;

            const res = await fetch(url);
            const data = await res.json();

            if (data.error) throw new Error(data.error.message);

            setResults(data.items || []);
            if (!data.items?.length) toast('Không tìm thấy kết quả nào', 'info');
        } catch (e: unknown) {
            const message = e instanceof Error ? e.message : 'Unknown error';
            toast('Lỗi: ' + message, 'error');
            setResults([]);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleFav = (video: YouTubeVideo | FavoriteVideo) => {
        if (!user) {
            toast('Vui lòng đăng nhập để lưu yêu thích!', 'error');
            return;
        }

        let fav: FavoriteVideo;

        if ('snippet' in video) {
            fav = {
                videoId: video.id.videoId,
                title: video.snippet.title,
                thumbnail: video.snippet.thumbnails.medium.url,
                channelTitle: video.snippet.channelTitle,
            };
        } else {
            fav = video;
        }

        const added = toggleFavorite(user.email, fav);
        toast(added ? 'Đã thêm vào yêu thích ♥' : 'Đã xóa khỏi yêu thích', added ? 'success' : 'info');
        setFavVersion((v) => v + 1);
    };

    return (
        <div>
            <div className="search-section">
                <div className="search-title">TÌM KIẾM VIDEO</div>
                <div className="search-sub">Khám phá hàng triệu video từ YouTube</div>

                <div className="search-bar">
                    <input
                        placeholder="Nhập từ khóa tìm kiếm..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && search()}
                    />
                    <button onClick={search}>🔍</button>
                </div>
            </div>

            <div className="main">
                {loading && (
                    <div className="loading">
                        <div className="dot" />
                        <div className="dot" />
                        <div className="dot" />
                    </div>
                )}

                {!loading && searched && results.length === 0 && (
                    <div className="empty">
                        <div className="empty-icon">🔍</div>
                        <div className="empty-title">Không tìm thấy kết quả</div>
                        <div className="empty-sub">Thử từ khóa khác nhé</div>
                    </div>
                )}

                {!loading && !searched && (
                    <div className="empty">
                        <div className="empty-icon">▶</div>
                        <div className="empty-title">Tìm kiếm video yêu thích của bạn</div>
                        <div className="empty-sub">Nhập từ khóa và nhấn Enter hoặc nút 🔍</div>
                    </div>
                )}

                {!loading && results.length > 0 && (
                    <>
                        <div className="section-label">KẾT QUẢ ({results.length})</div>
                        <div className="video-grid">
                            {results.map((v) => (
                                <VideoCard
                                    key={v.id.videoId}
                                    video={v}
                                    onClick={() => setSelectedVideo(v)}
                                    onToggleFav={handleToggleFav}
                                    favVersion={favVersion}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>

            {selectedVideo && (
                <VideoModal
                    video={selectedVideo}
                    onClose={() => setSelectedVideo(null)}
                    onToggleFav={handleToggleFav}
                    favVersion={favVersion}
                />
            )}
        </div>
    );
};

export default SearchPage;