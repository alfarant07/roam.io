'use client'
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import { SiCodeberg } from "react-icons/si";


const Navbar = () => {
  return (
    <nav className= "bg-[#FFF9F3] justify-between flex items-center py-4 px-6 shadow-md">
        <span className="flex items-center m-1">

            <SiCodeberg width={20} height={20} className="ml-2" />
            <h2 className="text-xl ml-2">Travel!!</h2>


        </span>
        <ul className="flex space-x-4 text-xl">
            <li><Link className='no-underline hover:underline' href="/">How it works</Link></li>
            <li><Link className='no-underline hover:underline' href="/about">Sample trip</Link></li>
            <li><Link className='no-underline hover:underline' href="/contact">FAQ</Link></li>
        </ul>

        <span>
            <button className="bg-[#FB9D8D] border border-black hover:bg-[#ffd8d1] text-black font-bold py-2 px-4 rounded-md mr-3">
                Start a Trip
            </button>
        </span>
    </nav>
  )
}

export default Navbar