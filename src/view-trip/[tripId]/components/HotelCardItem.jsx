// import { Button } from "@/components/ui/button";
// import React, { useEffect, useState } from "react";
// import { getPlacePhoto } from "@/service/GlobalApi";

// function HotelCardItem({ hotel }) {
//   const [image, setImage] = useState("");

//   useEffect(() => {
//     if (hotel?.hotelName) {
//       loadImage();
//     }
//   }, [hotel]);

//   const loadImage = async () => {
//     try {
//       const img = await getPlacePhoto(`${hotel.hotelName} hotel exterior`);
//       setImage(img);
//     } catch (err) {
//       console.log("Image load error", err);
//       setImage("/placeholder.jpg");
//     }
//   };

//   // ✅ Booking link
//   const getBookingLink = (name) => {
//     return `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(name)}`;
//   };

//   // ✅ NEW: SMS + Booking both
//   const handleBooking = async () => {
//     try {
//       // 🔹 Backend call
//       await fetch("http://localhost:5000/send-booking", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: "Rupali",
//           phone: "9876543210", // ⚠️ apna real number daalo
//           hotel: hotel.hotelName,
//         }),
//       });

//       // 🔹 Booking page open
//       window.open(getBookingLink(hotel.hotelName), "_blank");

//       alert("Booking started! SMS sent 📩");
//     } catch (error) {
//       console.error(error);
//       alert("Something went wrong");
//     }
//   };

//   return (
//     <div className="border rounded-xl p-3 hover:shadow-md transition">
      
//       <img
//         src={image || "/placeholder.jpg"}
//         alt={hotel.hotelName}
//         className="rounded-lg h-40 w-full object-cover"
//       />

//       <h2 className="font-bold mt-2">{hotel.hotelName}</h2>

//       <p className="text-sm text-gray-500">
//         💰 {hotel.price || "₹1000 - ₹3000"}
//       </p>

//       <p className="text-sm text-yellow-500">
//         ⭐ {hotel.rating || "4.0"}
//       </p>

//       {/* ✅ UPDATED BUTTON */}
//       <Button className="w-full mt-3" onClick={handleBooking}>
//         Book Now
//       </Button>

//     </div>
//   );
// }

// export default HotelCardItem;




import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import { getPlacePhoto } from "@/service/GlobalApi";
import { auth } from "@/firebase";
import { getUserPhone } from "@/utils/userService";

function HotelCardItem({ hotel }) {
  const [image, setImage] = useState("");

  useEffect(() => {
    if (hotel?.hotelName) {
      loadImage();
    }
  }, [hotel]);

  const loadImage = async () => {
    const img = await getPlacePhoto(`${hotel.hotelName} hotel exterior`);
    setImage(img);
  };

  // 🔥 BOOKING FUNCTION
  const handleBooking = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login first");
      return;
    }

    const phone = await getUserPhone(user.uid);

    if (!phone) {
      const userPhone = prompt("Enter your phone number:");

      if (!userPhone) return;

      // save phone
      await fetch("http://localhost:5000/save-phone", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uid: user.uid,
          phone: userPhone,
        }),
      });
    }

    // 📩 Send booking SMS
    try {
      await fetch("http://localhost:5000/send-booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: phone,
          hotelName: hotel.hotelName,
        }),
      });

      alert("Booking SMS sent ✅");
    } catch (err) {
      console.log(err);
      alert("Failed to send SMS ❌");
    }
  };

  return (
    <div className="border rounded-xl p-3 hover:shadow-md transition">
      <img
        src={image || "/placeholder.jpg"}
        className="rounded-lg h-40 w-full object-cover"
      />

      <h2 className="font-bold mt-2">{hotel.hotelName}</h2>

      <p className="text-sm text-gray-500">💰 {hotel.price}</p>
      <p className="text-sm text-yellow-500">⭐ {hotel.rating}</p>

      <Button className="w-full mt-3" onClick={handleBooking}>
        Book Now
      </Button>
    </div>
  );
}

export default HotelCardItem;