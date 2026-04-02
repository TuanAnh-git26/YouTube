export interface FavoriteVideo {
    videoId: string;
    title: string;
    thumbnail: string;
    channelTitle: string;
}

export interface User {
    email: string;
    password: string;
    favorites: FavoriteVideo[];
}

export interface Session {
    email: string;
}

export interface YouTubeVideo {
    id: { videoId: string };
    snippet: {
        title: string;
        channelTitle: string;
        thumbnails: {
            medium: { url: string };
            high: { url: string };
        };
        description: string;
    };
}

export interface ToastItem {
    id: number;
    msg: string;
    type: 'success' | 'error' | 'info';
}