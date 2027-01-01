import React from 'react'
import Link from 'next/link'

const Selector = () => {
  return (
    <div className='bg-[#d1d4f9]'>
        <ul className="flex gap-6  p-3 font-bold ml-6">
            <li className='no-underline hover:underline'>
                <Link
                href="#Budget"
                >
                Budget
                </Link>
            </li>
            <li className='no-underline hover:underline'>
                <Link
                href="#Itinerary">
                Itinerary
                </Link>
            </li>
            <li className='no-underline hover:underline'>
                <Link
                href="#Group-Chat"
                >
                Group Chat
                </Link>

            </li>
        </ul>
        <hr/>
        
    </div>
  )
}

export default Selector