import React, { useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/firebase";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { signInWithGoogle } from "@/auth/googleAuth";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
} from "@/components/ui/dialog";
import {
  AI_PROMPT,
  SelectBudgetOptions,
  SelectTravelesList,
} from "@/constants/options";

import { generateTripAI } from "@/utils/generateTripAI";

export default function CreateTrip() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [formData, setFormData] = useState({
    location: "",
    noOfDays: "",
    budget: "",
    traveler: "",
  });
  const [loading, setLoading] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🌍 Location search
  const searchLocation = async (value) => {
    setQuery(value);
    if (value.length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${value}`,
        { headers: { "User-Agent": "trip-planner-app" } }
      );
      const data = await res.json();
      setSuggestions(data);
    } catch (err) {
      console.error("Location Error:", err);
    }
  };

  // 🔐 Login
  const loginWithGoogle = async () => {
    try {
      setLoading(true);
      const loggedUser = await signInWithGoogle();
      toast.success(`Welcome ${loggedUser.displayName}`);
      setOpenDialog(false);
    } catch (error) {
      toast.error("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  // 🚀 Generate Trip
  const onGenerateTrip = async () => {
    if (
      !formData.location ||
      !formData.noOfDays ||
      !formData.budget ||
      !formData.traveler
    ) {
      toast.error("Please fill all details");
      return;
    }

    if (Number(formData.noOfDays) > 5) {
      toast.warning("Trip duration cannot exceed 5 days");
      return;
    }

    if (!user) {
      setOpenDialog(true);
      return;
    }

    try {
      setLoading(true);

      const FINAL_PROMPT = AI_PROMPT
        .replace("{location}", formData.location)
        .replace("{totalDays}", formData.noOfDays)
        .replace("{traveler}", formData.traveler)
        .replace("{budget}", formData.budget);

      const tripData = await generateTripAI(FINAL_PROMPT);

      if (tripData) {
        await saveAiTrip(tripData);
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 💾 Save Trip
  const saveAiTrip = async (tripData) => {
    try {
      const docId = Date.now().toString();

      await setDoc(doc(db, "AITrips", docId), {
        userSelection: formData,
        tripData,
        userEmail: user.email,
        id: docId,
        createdAt: serverTimestamp(),
      });

      navigate("/view-trip/" + docId);
      toast.success("Trip saved successfully 🚀");
    } catch (error) {
      toast.error("Failed to save trip");
    }
  };

  return (
    <div className="px-5 sm:px-10 lg:px-40 mt-10 text-white">

      <h2 className="font-bold text-3xl">
        Tell us your travel preferences 🌍
      </h2>

      <p className="mt-3 text-gray-300 text-xl">
        Just provide some basic information, and AI will generate itinerary.
      </p>

      <div className="mt-16 flex flex-col gap-10">

        {/* Destination */}
        <div className="relative">
          <h2 className="text-xl font-medium mb-3">Destination</h2>

          <input
            value={query}
            onChange={(e) => searchLocation(e.target.value)}
            placeholder="Ex. Goa, India"
            className="w-full bg-white/10 text-white border border-white/20 p-3 rounded-lg outline-none focus:border-blue-400"
          />

          {suggestions.length > 0 && (
            <div className="border border-white/20 rounded-lg mt-1 bg-black/80 text-white shadow-lg absolute w-full z-50 max-h-60 overflow-y-auto">
              {suggestions.map((item, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setQuery(item.display_name);
                    handleInputChange("location", item.display_name);
                    setSuggestions([]);
                  }}
                  className="p-3 cursor-pointer hover:bg-gray-700 border-b last:border-0 text-sm"
                >
                  {item.display_name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Days */}
        <div>
          <h2 className="text-xl font-medium mb-3">How many days?</h2>
          <input
            type="number"
            value={formData.noOfDays}
            placeholder="Ex. 3"
            className="w-full bg-white/10 text-white border border-white/20 p-3 rounded-lg"
            onChange={(e) =>
              handleInputChange("noOfDays", e.target.value)
            }
          />
        </div>

        {/* Budget */}
        <div>
          <h2 className="text-xl font-medium mb-3">Budget</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SelectBudgetOptions.map((item, index) => (
              <div
                key={index}
                onClick={() =>
                  handleInputChange("budget", item.title)
                }
                className={`p-4 rounded-xl cursor-pointer transition-all backdrop-blur-lg bg-white/10 border border-white/20 hover:scale-105 ${
                  formData.budget === item.title
                    ? "border-white bg-white/20"
                    : ""
                }`}
              >
                <h2 className="text-3xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Travelers */}
        <div>
          <h2 className="text-xl font-medium mb-3">
            Who are you traveling with?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SelectTravelesList.map((item, index) => (
              <div
                key={index}
                onClick={() =>
                  handleInputChange("traveler", item.people)
                }
                className={`p-4 rounded-xl cursor-pointer transition-all backdrop-blur-lg bg-white/10 border border-white/20 hover:scale-105 ${
                  formData.traveler === item.people
                    ? "border-white bg-white/20"
                    : ""
                }`}
              >
                <h2 className="text-3xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Button */}
        <div className="my-10 flex justify-end">
          <Button
            onClick={onGenerateTrip}
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 rounded-xl hover:scale-105 transition-all"
          >
            {loading ? (
              <AiOutlineLoading3Quarters className="animate-spin h-6 w-6" />
            ) : (
              "Generate Trip"
            )}
          </Button>
        </div>

      </div>

      {/* Dialog */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="bg-black/90 text-white border border-white/20">
          <DialogHeader>
            <DialogDescription className="flex flex-col items-center">
              <img src="/logo.svg" className="w-[60px]" alt="logo" />
              <h2 className="font-bold text-lg mt-7">
                Sign in with Google
              </h2>
              <p>Secure authentication</p>

              <Button
                onClick={loginWithGoogle}
                className="w-full mt-5 flex gap-4 justify-center"
              >
                <FcGoogle className="h-7 w-7" />
                Sign in with Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

    </div>
  );
}
