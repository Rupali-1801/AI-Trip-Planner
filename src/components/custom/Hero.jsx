import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <div className='flex flex-col items-center px-5 sm:px-10 md:px-32 lg:px-56 gap-9'>
        <h1 className='font-extrabold text-[35px] sm:text-[50px] text-center mt-16'>
          <span className='text-[#f56551]'>Discover Your Next Adventure with AI:</span> Personalized Itineraries at Your Fingertips
        </h1>
        <p className='text-lg sm:text-xl text-gray-500 text-center'>
          Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget
        </p>
        <Link to={'/create-trip'}>
          <Button size="lg">Get Started, It's Free</Button>
        </Link>
    </div>
  )
}

export default Hero

