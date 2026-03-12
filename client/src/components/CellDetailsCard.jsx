import React from 'react'
import Image from '../assets/two.jpg'
import { FaEnvelope, FaPhone, FaWhatsapp } from 'react-icons/fa6'
import { cells } from '../services/cells';

function CellDetailsCard({details}) {
    const { name, description, leader, email, number, area, id, image} = details;
  return (
      <div  className="div  text-amber-50 flex flex-col justify-start items-start md:flex-row gap-4  w-[90%] rounded-2xl md:w-full max-w-4xl bg-slate-900 ">

          
            <div className="div w-[100%] md:w-[50%] h-[60vh] relative rounded-2xl shadow-2xl contain-content">
              <img 
                src={image}
                className=' object-cover skew-1 relative top-0 h-full w-full'
                alt="" />
            </div>

            <div className="div w-full md:w-[50%] px-3 mt-5 pb-5 text-gray-300 rounded-2xl shadow-2xl contain-content">
            
              <div className=' font-semibold border-b border-gray-800 pb-2 text-gray-100 flex justify-between items-center capitalize '>
                <h1 className=' font-semibold  text-gray-100 capitalize '>name / mulanga:</h1>
                <span className=' capitalize text text-gray-200 font-mono font-normal'>{name}</span>
              </div>

              <div className=' font-semibold  border-b border-gray-800 pb-2 text-gray-100 flex justify-between items-center capitalize '>
                <h1 className=' font-semibold  text-gray-100 capitalize '>Cell Leader:</h1>
                <span className=' capitalize text text-gray-200  font-mono font-normal'>{leader}</span>
              </div>

              <div className=' font-semibold  border-b border-gray-800 pb-2 text-gray-100 flex justify-between items-center capitalize '>
                <h1 className=' font-semibold  text-gray-100 capitalize '>Cell number:</h1>
                <span className=' capitalize text text-gray-200  font-mono font-normal'>{area}</span>
              </div>
              
              <h1 className=' font-semibold mt-2 text-gray-100 uppercase '>Description</h1>
              <p className=' font-mono text-sm mt-2  border-b border-gray-800 pb-2'>{description}</p>
              <p className=' font-mono text-sm mt-4 flex justify-evenly'>
                <FaEnvelope className=' cursor-pointer hover:scale-105 transition delay-75 active:scale-101 text-2xl text-blue-600'/> 
                <FaWhatsapp className=' cursor-pointer hover:scale-105 transition delay-75 active:scale-101 text-2xl text-green-600'/> 
                <FaPhone className=' cursor-pointer hover:scale-105 transition delay-75 active:scale-101 text-2xl text-green-60'/> 
              </p>

              <p className=' font-mono text-gray-400 select-none text-sm mt-4 flex justify-evenly'>&copy; 2026 codepanda . All  rights reserved</p>
            </div>
          
        </div>
  )
}

export default CellDetailsCard
