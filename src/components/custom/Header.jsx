import React from "react";
import { Button } from "../ui/button";
import { signInWithGoogle, logout } from "../../auth/googleAuth";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.jpeg";

function Header() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/10 border-b border-white/20 px-5 py-3 flex justify-between items-center">

      {/* Logo */}
      <div
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => navigate("/")}
      >
        <img
  src={logo}
  alt="AI Trip Planner Logo"
  className="h-10 w-auto cursor-pointer"
  onClick={() => navigate("/")}
/>
        <h1 className="text-white font-bold text-lg tracking-wide group-hover:text-blue-400 transition">
          AI Trip Planner
        </h1>
      </div>

      {/* Right Section */}
      {!user ? (
        <Button
          onClick={async () => {
            try {
              await signInWithGoogle();
              toast.success("Signed in successfully!");
            } catch (err) {
              toast.error("Sign-in failed");
            }
          }}
          className="bg-gradient-to-r from-blue-500 to-purple-600 px-5 py-2 rounded-xl hover:scale-105 transition-all"
        >
          Sign In
        </Button>
      ) : (
        <div className="flex items-center gap-3">

          {/* Create Trip */}
          <Button
            variant="outline"
            size="sm"
            className="border-white/30 text-white hover:bg-white/20"
            onClick={() => navigate("/create-trip")}
          >
            Create Trip
          </Button>

          {/* My Trips */}
          <Button
            variant="outline"
            size="sm"
            className="border-white/30 text-white hover:bg-white/20"
            onClick={() => navigate("/my-trips")}
          >
            My Trips
          </Button>

          {/* Profile */}
          <div className="relative group cursor-pointer">

            <img
              src={
                user?.photoURL ||
                `https://ui-avatars.com/api/?name=${user?.displayName}`
              }
              alt="user"
              className="h-10 w-10 rounded-full border-2 border-white/40 hover:scale-110 transition-all"
            />

            {/* Dropdown */}
            <div className="absolute right-0 mt-3 hidden group-hover:block bg-black/80 backdrop-blur-lg border border-white/20 shadow-lg rounded-xl p-3 z-50">

              <p className="text-sm text-gray-300 mb-2">
                {user?.email}
              </p>

              <button
                className="text-sm text-red-400 hover:text-red-600"
                onClick={async () => {
                  try {
                    await logout();
                    toast.success("Logged out!");
                    navigate("/");
                  } catch (err) {
                    toast.error("Logout failed");
                  }
                }}
              >
                Logout
              </button>

            </div>
          </div>

        </div>
      )}
    </header>
  );
}

export default Header;