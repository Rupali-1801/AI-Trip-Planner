import React, { useMemo } from "react";
import PlaceCardItem from "./PlaceCardItem";

function PlacesToVisit({ trip }) {

  // ✅ itinerary safely
  const itinerary = trip?.tripData?.itinerary || [];

  // ✅ MEMO FIX (main solution)
  const places = useMemo(() => {
    return itinerary.flatMap((day) => day.plan || []);
  }, [itinerary]);

  console.log("FULL TRIP DATA:", trip?.tripData);
  console.log("FINAL PLACES:", places);

  return (
    <div className="mt-8">
      <h2 className="font-bold text-xl mb-5">📍 Places to Visit</h2>

      {places.length === 0 ? (
        <p className="text-gray-500">No places found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {places.map((place, index) => (
            <PlaceCardItem 
              key={place.placeName || index}   // ✅ better key
              place={place} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default PlacesToVisit;