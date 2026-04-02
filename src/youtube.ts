const API_KEY = "https://www.youtube.com/iframe_api";

export const searchYoutubeVideos = async (query: string) => {
    const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=10&q=${encodeURIComponent(
            query
        )}&key=${API_KEY}`
    );

    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error?.message || "Lỗi gọi API");
    }

    return data.items;
};