import type { User, Session, FavoriteVideo } from '../types';

const USERS_KEY = 'youtube_app_users';
const SESSION_KEY = 'current_user';

export const getUsers = (): User[] =>
    JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

export const saveUsers = (users: User[]): void =>
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

export const findUser = (email: string): User | undefined =>
    getUsers().find((u) => u.email === email);

export const registerUser = (email: string, password: string): boolean => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) return false;
    users.push({ email, password, favorites: [] });
    saveUsers(users);
    return true;
};

export const loginUser = (email: string, password: string): User | null => {
    const users = getUsers();
    return users.find((u) => u.email === email && u.password === password) ?? null;
};

export const getSession = (): Session | null =>
    JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');

export const saveSession = (session: Session): void =>
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));

export const clearSession = (): void =>
    localStorage.removeItem(SESSION_KEY);

export const getFavorites = (email: string): FavoriteVideo[] => {
    const user = findUser(email);
    return user?.favorites || [];
};

export const isFavorited = (email: string, videoId: string): boolean =>
    getFavorites(email).some((f) => f.videoId === videoId);

export const addFavorite = (email: string, video: FavoriteVideo): void => {
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === email);
    if (idx === -1) return;
    if (users[idx].favorites.some((f) => f.videoId === video.videoId)) return;
    users[idx].favorites.push(video);
    saveUsers(users);
};

export const removeFavorite = (email: string, videoId: string): void => {
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === email);
    if (idx === -1) return;
    users[idx].favorites = users[idx].favorites.filter((f) => f.videoId !== videoId);
    saveUsers(users);
};

export const toggleFavorite = (email: string, video: FavoriteVideo): boolean => {
    if (isFavorited(email, video.videoId)) {
        removeFavorite(email, video.videoId);
        return false;
    }

    addFavorite(email, video);
    return true;
};