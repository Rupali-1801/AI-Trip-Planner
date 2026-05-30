import React from "react";

function Footer() {
  return (
    <div className="mt-10 border-t pt-5 text-center">
      <h2 className="text-sm text-gray-500">
        © {new Date().getFullYear()} AI Trip Planner 🌍
      </h2>

      <p className="text-xs text-gray-400 mt-1">
        Enjoy your journey ✈️ | Safe Travels ❤️
      </p>
    </div>
  );
}

export default Footer;