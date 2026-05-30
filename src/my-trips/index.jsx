import React, { useEffect, useState } from "react";
import { db } from "@/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

function MyTrips() {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const navigate = useNavigate();

  // ---------------- FETCH USER TRIPS ----------------
  useEffect(() => {
    if (user) {
      getUserTrips();
    }
  }, [user]);

  const getUserTrips = async () => {
    try {
      const q = query(
        collection(db, "AITrips"),
        where("userEmail", "==", user.email)
      );

      const querySnapshot = await getDocs(q);

      const tripList = [];
      querySnapshot.forEach((doc) => {
        tripList.push(doc.data());
      });

      setTrips(tripList);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load trips");
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="p-10 md:px-20 lg:px-40">
      <h2 className="text-3xl font-bold mb-6">My Trips ✈️</h2>

      {trips.length === 0 ? (
        <p className="text-gray-500">No trips found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {trips.map((trip, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 cursor-pointer hover:shadow-md"
              onClick={() => navigate(`/view-trip/${trip.id}`)}
            >
              <h2 className="font-bold text-lg">
                {trip.userSelection?.location}
              </h2>

              <p className="text-sm text-gray-500">
                {trip.userSelection?.noOfDays} Days
              </p>

              <p className="text-sm">{trip.userSelection?.budget}</p>

              <p className="text-xs text-gray-400 mt-2">
                {trip.userEmail}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyTrips;