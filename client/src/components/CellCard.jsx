import React from 'react'
import { FaArrowRight, FaHeart, FaHeartCircleBolt, FaHeartCircleCheck } from 'react-icons/fa6'
import { useState } from 'react'
import { Link } from 'react-router-dom';


const CellCard = ({id,name, cell, position, description, number, email}) => {

  return (
    <Link to={`/celldetails/${id}`} className="card flex shadow  gap-3 justify-start items-center mx-auto py-6 px-2 rounded-2xl text-gray-400 from-slate-900 to-slate-900 bg-linear-to-r hover:to-slate-800/80 transition delay-75 w-[90%]">
          
          <p className='  bg-slate-950 rounded-full flex items-center justify-center font-bold text-2xl w-14 h-12'>{cell}</p>

          <div className="div w-full">
              <p className=' text-sm'>cell {cell}</p>
              <p className=' text-2xl text-gray-50 font-bold'>{name}</p>
              <div className=' text-sm mt-2  flex wrap-break-word flex-wrap w-full gap-2'>
                <p>{position}</p>
                <p>{number}</p>
                <p>{email}</p>
              </div>
          </div>

          {/* <Link> <FaArrowRight className=' hover:text-amber-50 transition delay-75 text-4xl'/> </Link> */}
    </Link>
  )
}

export default CellCard
