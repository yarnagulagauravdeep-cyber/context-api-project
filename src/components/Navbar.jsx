import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full bg-black h-20 flex justify-center items-center text-white text-3xl font-bold'>
        <ul className='flex gap-30'>
            <li>Home</li>
            <li>Profile</li>
            <li>Contact</li>
            <li>About</li>
        </ul>
    </div>
  )
}

export default Navbar