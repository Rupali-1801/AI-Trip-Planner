// import React from "react";
// import HotelCardItem from "./HotelCardItem";

// function Hotels({ trip }) {
//   const hotels = trip?.tripData?.hotels || [];

//   return (
//     <div>
//       <h2 className="font-bold text-xl mt-5">🏨 Hotels</h2>

//       <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-5">
//         {hotels.length > 0 ? (
//           hotels.map((hotel, index) => (
//             <HotelCardItem key={index} hotel={hotel} />
//           ))
//         ) : (
//           <p>No hotels found</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Hotels;




import React from "react";
import HotelCardItem from "./HotelCardItem";

function Hotels({ trip }) {
  const hotels = trip?.tripData?.hotels || [];

  return (
    <div className="mt-8">
      <h2 className="font-bold text-xl mb-5">🏨 Hotels</h2>

      {hotels.length === 0 ? (
        <p>No hotels found</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
  {trip?.tripData?.hotels?.map((hotel, index) => (
    <HotelCardItem key={index} hotel={hotel} />
  ))}
</div>
      )}
    </div>
  );
}

export default Hotels;