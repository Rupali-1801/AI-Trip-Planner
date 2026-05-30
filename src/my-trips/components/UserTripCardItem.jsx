import React from "react";
import { useNavigate } from "react-router-dom";

function UserTripCardItem({ trip }) {
  const navigate = useNavigate();

  return (
    <div
      className="border rounded-xl p-3 hover:scale-105 transition-all cursor-pointer shadow-sm bg-white"
      onClick={() => navigate(`/view-trip/${trip?.id}`)}
    >

      {/* Trip Image */}
      <img
        src={trip?.placeImageUrl || "/placeholder.jpg"}
        alt={trip?.userSelection?.location}
        className="rounded-lg h-40 w-full object-cover"
      />

      {/* Trip Info */}
      <div className="mt-3 space-y-1">

        <h2 className="font-bold text-lg">
          {trip?.userSelection?.location}
        </h2>

        <p className="text-sm text-gray-500">
          {trip?.userSelection?.days} Days trip with {trip?.userSelection?.budget} budget
        </p>

        <p className="text-xs text-gray-400">
          Created: {trip?.createdAt ? new Date(trip.createdAt).toLocaleDateString() : "N/A"}
        </p>

      </div>
    </div>
  );
}

export default UserTripCardItem;