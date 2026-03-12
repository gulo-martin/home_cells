import React from 'react'


const NewsCard = ({ image}) => {
  return (
    <div>
       <div  className="div flex text-[#f7f7f7] outline-0 hover:outline-3 outline-indigo-500 hover:outline-blue-500  transition delay-100 flex-col p-2 mx-auto  min-w-[20%] bg-slate-900 w-[300px]  rounded-xl shadow  ">
            <img src={image} className='  w-full  object-cover aspect-[9/6] rounded-xl ' alt="" />
            <h1 className=' text-sm  px-2 py-2 font-bold '>Heading</h1>
            <p className=' px-2 text-sm '>Lorem ip aliquam ex deserunt dolorum.</p>
            <div className="div flex justify-between">
              <a href="" className=' px-2 py-2 text-sm  text-blue-400'>see more</a>
              <a href="" className=' px-2 py-2 text-sm  text-amber-50/60'>{new Date().toLocaleDateString()}</a>
            </div>
        </div>
    </div>
  )
}

export default NewsCard
