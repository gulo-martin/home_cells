import React from 'react'
import { 
  FaAddressBook,
  FaAddressCard,
  FaChurch,
  FaComment,
  FaCommentSms,
  FaEnvelope,
  FaHandsBound,
  FaHouseChimneyUser,
  FaHouseMedical,
  FaPhone,
  FaPlaneArrival,
  FaUserGroup,
  FaWhatsapp
} from 'react-icons/fa6';

const CellHouse = () => {
  return (
    <div>
  
      {/* footer */}
      <footer className="bg-linear-to-l from-slate-800 to-slate-900 flex-1 w-full text-[#fff]">
        <div className="max-w-8xl flex flex-col md:flex-col justify-between flex-1 mx-auto px-6 py-5  gap-8">
          <div>
            <div className="flex items-center gap-2 text-[#f8f8f8] text-xl font-bold mb-4">
              <FaChurch className="text-indigo-400" /> 
              <p className="text-sm">Church sermon</p>
            </div>

            <p className="text-sm text-[#e7e7e7] w-full px-2 md:w-1/2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum neque debitis incidunt aliquid enim temporibus modi aut repudiandae laborum pariatur aperiam eaque, voluptate exercitationem molestias labore quibusdam necessitatibus minus asperiores.</p>
          </div>

        
        <div className=" text-[#f8f8f8] px-1 flex w-full flex-col md:flex-row justify-between mx-auto  gap-3">
           
           <div className=' flex-5'>
              <h1 className=' font-bold'>Send us your email</h1>
              <p className=' text-sm font-light text-[#cfcfcf]'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ab quos eligendi modi, tempore incidunt quod </p>
              <div className="div flex flex-col mt-3 w-full">
                <input type="email" name="email"
                  className=' w-full shadow py-3 px-3 border-0 outline-blue-500 bg-slate-700 rounded-xl placeholder:text-[#cfcaca]' 
                  placeholder='Your email' id="" />
                <button
                  type="submit"
                  className='w-full shadow py-3 px-3 border-0 outline-blue-500 bg-blue-800 font-semibold hover:bg-blue-700 active:bg-blue-800   mt-3 cursor-pointer rounded-xl placeholder:text-[#cfcaca]'
                  >Subscribe</button>

              </div>
          </div>

          <div className='flex-5 '>
            <h4 className="font-medium text-xl  mb-4">Quick links</h4>
            <ul className="space-y-2 text-sm flex  gap-3 flex-col md:flex-row ">
              <li><a href="/" className="hover:text-indigo-300 flex gap-2 items-center"> 
              <FaHouseChimneyUser  className=' w-8 h-8 text-green-500'/>Home</a></li>
              
              <li><a href="/" className="hover:text-indigo-300 flex gap-2 items-center">  
                <FaUserGroup className=' w-8 h-8 text-[#f8f8f8]' /> about</a></li>
            </ul>
          </div>

          <div className='flex-5 '>
            <h4 className="font-medium text-xl  mb-4">About</h4>
            <ul className="space-y-2 text-sm flex  gap-3 flex-col md:flex-row ">
              <li><a href="#sermons" 
                className="hover:text-indigo-300 flex gap-2 items-center"> <FaChurch  className=' w-8 h-8 text-[#fff]'/>Sermons</a></li>
              
              <li><a href="tel:+265882271450" className="hover:text-indigo-300 flex gap-2 items-center"> <FaAddressCard className=' w-8 h-8 text-[#fff]' /> Security & privacy</a></li>
              <li><a href="tel:+265882271450" className="hover:text-indigo-300 flex gap-2 items-center"> <FaAddressBook className=' w-8 h-8 text-[#fff]' /> about</a></li>
            </ul>
          </div>

          
        </div>

        <div className=" py-2  -mt-5 px-3  text-center text-left text-[#cfcfcf] text-sm">
           &copy; All Rights Reserved_ {new Date().toLocaleDateString() } 
        </div>

        </div>

        <div className="border-t border-slate-8 py-4 text-[#cfcfcf] mt-1  text-center text-[10px]">
            &copy; {new Date().getFullYear() } X-hub | crafted by Martin
        </div>
      </footer>

    </div>
  )
}

export default CellHouse
