const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

// 🔥 helper: clean query
const formatQuery = (query) => {
  if (!query) return "travel";
  return query
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
};

// 🔥 MAIN FUNCTION
export const getPlacePhoto = async (query) => {
  try {
    const cleanQuery = formatQuery(query);

    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${cleanQuery}&per_page=3`,
      {
        headers: {
          Authorization: PEXELS_API_KEY,
        },
      }
    );

    const data = await res.json();

    // ✅ random image choose (repeat avoid)
    if (data.photos && data.photos.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.photos.length);
      return data.photos[randomIndex].src.medium;
    }

    // fallback
    return "https://via.placeholder.com/400x300?text=No+Image";
  } catch (error) {
    console.error("Pexels API Error:", error);

    return "https://via.placeholder.com/400x300?text=Error";
  }
};