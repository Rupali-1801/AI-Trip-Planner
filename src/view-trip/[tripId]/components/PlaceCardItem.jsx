import React, { useEffect, useState } from "react";

const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

function PlaceCardItem({ place }) {
  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    // 1️⃣ अगर DB में image है तो use करो
    if (place?.placeImageUrl && place.placeImageUrl.startsWith("http")) {
      setImgSrc(place.placeImageUrl);
    } else {
      fetchFromPexels();
    }
  }, [place]);

  const fetchFromPexels = async () => {
    try {
      const res = await fetch(
        `https://api.pexels.com/v1/search?query=${place.placeName}&per_page=1`,
        {
          headers: {
            Authorization: PEXELS_API_KEY,
          },
        }
      );

      const data = await res.json();
      const photo = data.photos?.[0]?.src?.medium;

      if (photo) {
        setImgSrc(photo);
      } else {
        setImgSrc("https://via.placeholder.com/400x300?text=No+Image");
      }
    } catch (err) {
      setImgSrc("https://via.placeholder.com/400x300?text=No+Image");
    }
  };

  return (
    <div className="border rounded-xl p-3 shadow-sm">
      <img
        src={imgSrc || "https://via.placeholder.com/400x300?text=Loading"}
        alt={place.placeName}
        className="w-full h-40 object-cover rounded-lg"
        onError={() => fetchFromPexels()} // ❗ अगर original fail हो तो Pexels
      />

      <h2 className="font-bold text-lg mt-2">
        {place.placeName}
      </h2>

      <p className="text-sm text-gray-600">
        {place.placeDetails}
      </p>
    </div>
  );
}

export default PlaceCardItem;