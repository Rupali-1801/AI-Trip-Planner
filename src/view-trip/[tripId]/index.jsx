"use client";

import { db } from "@/firebase";
import { doc, getDoc } from "firebase/firestore";
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

import InfoSection from "./components/infoSection";
import Hotels from "./components/Hotels";
import PlacesToVisit from "./components/PlacesToVisit";
import Footer from "./components/Footer";

import { getPlacePhoto } from "@/service/GlobalApi";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import WeatherCard from "@/components/WeatherCard";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Viewtrip() {
  const { tripId } = useParams();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  // ---------------- FETCH TRIP DATA ----------------
  useEffect(() => {
    if (tripId) GetTripData();
  }, [tripId]);

  // ---------------- IMAGE ENRICH ----------------
  const enrichTripWithImages = async (tripData) => {
    if (!tripData?.itinerary) return tripData;

    for (const day of tripData.itinerary) {
      for (const place of day.plan) {
        if (
          place.placeImageUrl &&
          place.placeImageUrl.startsWith("http")
        ) {
          continue;
        }

        try {
          const image = await getPlacePhoto(place.placeName);
          place.placeImageUrl = image;
        } catch (err) {
          console.error(err);

          place.placeImageUrl =
            "https://via.placeholder.com/400x300?text=No+Image";
        }
      }
    }

    return tripData;
  };

  // ---------------- GET FIREBASE DATA ----------------
  const GetTripData = async () => {
    setLoading(true);

    try {
      const docRef = doc(db, "AITrips", tripId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        if (!data.tripData) {
          toast.error("Trip data missing!");
          return;
        }

        let parsedTripData = data.tripData;

        // JSON FIX
        if (typeof parsedTripData === "string") {
          try {
            parsedTripData = JSON.parse(parsedTripData);
          } catch (e) {
            console.error("Parse error:", e);
            toast.error("Trip data corrupted");
          }
        }

        // IMAGE FIX
        const finalTripData =
          await enrichTripWithImages(parsedTripData);

        setTrip({
          ...data,
          tripData: finalTripData,
        });
      } else {
        toast.error("No Trip Found!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load trip");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- MAP ----------------
  useEffect(() => {
    if (!trip?.userSelection?.location) return;

    let map;

    const loadMap = async () => {
      const location = trip.userSelection.location;

      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${location}`
        );

        const data = await res.json();

        if (!data.length) return;

        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);

        if (map) map.remove();

        map = L.map("map").setView([lat, lon], 13);

        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: "© OpenStreetMap",
          }
        ).addTo(map);

        // Nearby tourist places
        const query = `
          [out:json];
          node["tourism"="attraction"](${lat - 0.02},${
          lon - 0.02
        },${lat + 0.02},${lon + 0.02});
          out;
        `;

        const result = await fetch(
          "https://overpass-api.de/api/interpreter",
          {
            method: "POST",
            body: query,
          }
        );

        const places = await result.json();

        places.elements.forEach((place) => {
          L.marker([place.lat, place.lon])
            .addTo(map)
            .bindPopup(place.tags?.name || "Place");
        });
      } catch (err) {
        console.error("Map error:", err);
      }
    };

    loadMap();

    return () => {
      if (map) map.remove();
    };
  }, [trip]);

  // ---------------- PDF DOWNLOAD ----------------
  const DownloadPDF = async () => {
    const input = document.getElementById("trip-content");

    if (!input) return;

    const canvas = await html2canvas(input);

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save("AI-Trip-Plan.pdf");
  };

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-xl font-medium">
          Loading Trip Details...
        </h2>
      </div>
    );
  }

  // ---------------- UI ----------------
  return (
    <div
      id="trip-content"
      className="p-10 md:px-20 lg:px-44 xl:px-56 text-white"
    >
      {/* TOP BUTTON */}
      <div className="flex justify-end mb-5">
        <button
          onClick={DownloadPDF}
          className="bg-black text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition-all"
        >
          Download PDF 📄
        </button>
      </div>

      {/* INFO */}
      <InfoSection trip={trip} />

      {/* WEATHER */}
      <WeatherCard
        location={trip?.userSelection?.location}
      />

      {/* HOTELS */}
      <Hotels trip={trip} />

      {/* PLACES */}
      <PlacesToVisit trip={trip} />

      {/* MAP */}
      <div className="mt-10 no-print">
        <h2 className="text-xl font-bold mb-3">
          Map 🗺️
        </h2>

        <div
          id="map"
          style={{
            height: "500px",
            width: "100%",
            borderRadius: "10px",
          }}
        ></div>
      </div>

      {/* FOOTER */}
      <Footer trip={trip} />
    </div>
  );
}

export default Viewtrip;