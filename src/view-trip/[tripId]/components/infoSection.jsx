import { Button } from '@/components/ui/button'
import React, { useEffect, useState } from 'react'
import { IoIosSend } from "react-icons/io"
import { getPlacePhoto } from '@/service/GlobalApi';

function InfoSection({ trip }) {

  const [image, setImage] = useState("");

  useEffect(() => {
    if (trip?.userSelection?.location) {
      fetchImage();
    }
  }, [trip]);

  const fetchImage = async () => {
    const imgUrl = await getPlacePhoto(trip.userSelection.location);
    setImage(imgUrl);
  };

  return (
    <div>

      {/* ✅ Dynamic Image */}
      <img 
        src={image || "/placeholder.jpg"} 
        className='h-[340px] w-full object-cover rounded-xl' 
        alt="Trip Banner" 
      />

      <div className='flex justify-between items-center'>
        <div className='my-5 flex flex-col gap-2'>
          <h2 className='font-bold text-2xl'>
            {trip?.userSelection?.location}
          </h2>

          <div className='flex flex-wrap gap-2 sm:gap-5'>
            <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500'>
              📅 {trip?.userSelection?.noOfDays} Day
            </h2>

            <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500'>
              💰 {trip?.userSelection?.budget}
            </h2>

            <h2 className='p-1 px-3 bg-gray-200 rounded-full text-gray-500'>
              ✈️ {trip?.userSelection?.traveler}
            </h2>
          </div>
        </div>

        <Button size="icon">
          <IoIosSend />
        </Button>
      </div>
    </div>
  )
}

export default InfoSection;