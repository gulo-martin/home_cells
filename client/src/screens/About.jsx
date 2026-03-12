import React from 'react'
import { 
  FaAddressBook,
  FaAddressCard,
  FaArrowLeft,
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
import image  from "../assets/seven.jpg";
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className=' w-full bg-slate-950 h-screen'>
          
          <div className="div w-full relative  contain-content">
            <img src={image} 
              className=' w-full h-[40vh] object-cover ' 
              alt="church cells image" />
    
              <div className="div uppercase text-amber-50 font-bold text-6xl absolute top-0 h-full flex flex-col justify-start items-center bg-slate-900/70 w-full z-20">
                <Link to='/' className=' font-light text-gray-300 mt-6 mb-10 tracking-widest flex items-center text-sm gap-3 text-left w-[90%]'><FaArrowLeft/> back</Link>
                <h1> Home Cells</h1>
                <h2 className=' text-2xl mt-2 font-light'>...milanga...</h2>
              </div>
          </div>
    
        </div>
  )
}

export default About
