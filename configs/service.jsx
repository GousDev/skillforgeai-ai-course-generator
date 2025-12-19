import axios from "axios";

const YOUTUBE_BASE_URL = "https://www.googleapis.com/youtube/v3";

const getVideos = async (query) => {
  const params = {
    part: "snippet",
    q: query,
    maxResults: 1,
    key: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
  };

  console.log(params);

  try {
    const result = await axios.get(`${YOUTUBE_BASE_URL}/search`, { params });
    return result.data.items;
  } catch (error) {
    console.log("YouTube API Error:", error.message);
    throw error; // or return a fallback
  }
};

export default { getVideos };
