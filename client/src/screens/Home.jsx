import { useState, useEffect } from 'react'
import '../App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import { 
  FaArrowUp,
  FaChurch,
  FaEnvelope,
  FaNode,
  FaPaperPlane,
  FaPowerOff,
  FaSearchengin,
  FaTableCells,
  FaWaterLadder
} from 'react-icons/fa6';

import axios from 'axios'
import Top from './Header';
import Image from '../assets/two.jpg'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useSearch } from '../context/searchContext';

// import { }from 'frae'

const Home = () => {

  const { search, setSearch } = useSearch();
  const [ error, setError ] = useState(false);
  const [ input, setInput ] = useState();
  const navigate = useNavigate();


    
    
  return (

    <div className=' w-full bg-linear-to-r from-slate-700 to-slate-900 '>

      {/* header / navigation */}
      <header className=" py-3 flex justify-between backdrop-blur fixed w-full shadow top-0 z-50 ">
        
        <nav className="  px-6 py-2 flex items-center justify-between flex-wrap gap-4">
          <Link to='/' className="flex items-center justify-center align-middle space-x-2">
            <FaChurch className="text-2xl text-[#fff]" />
            <span className="text font-bold capitalize text-[#fff]">RFF cells</span>
          </Link>       
        </nav>

        <nav className="  px-6 py-2 flex items-center text-gray-300 justify-between flex-wrap gap-4">
            <Link to='/cells' className="text font-light capitalize ">cells</Link>
            <Link to='/about' className="text font-light capitalize ">About</Link>
        </nav>

      </header>

      {/* home section */}
      <div className=' flex flex-col  overflow-x-hidden '>
        
        {/* bg cover */}
        <div className="div   inset-0 w-full  object-cover contain-content   absolute -z-0">
            <img src={Image} className='h-[140vh] md:h-[200vh] relative top-0 w-full mt-0  object-cover' alt="" />
        </div>

        {/* bg shadow */}
        <div className=' absolute  w-full h-screen top-0 bg-linear-to-t from-slate-900/50 to-slate-900/50 '></div>
        
        {/* home banner */}
        <section className=" max-w-full   z-40 py-15  md:py-30 h-screen mx-auto w-full  flex flex-col text-center justify-end items-center md:items-start  text-[#e7e7e7]">
            
            <div className="box w-[90%] md:w-[500px] md:ml-10 backdrop-blur-xl py-4 rounded-2xl shadow-2xl px-4 ">
              <h1 className='  font-bold text-3xl md:text-3xl text-left capitalize text-[#ffffff] drop-shadow '>Home cells</h1>
              {/* serach_filed */}
              <div className="div mx-auto relative flex justify-center items-center">
                <input type="text" 
                  name="cellQuery" 
                  value={search}
                  onChange={(e)=>{
                    setSearch(e.target.value);
                  }}
                  className=' py-3 px-3 shadow outline-0 mt-3 border-2 border-gray-500  text-amber-50 placeholder:text-amber-50/50 w-full  rounded-2xl backdrop-blur'
                  placeholder='find your cell...'
                  id="cellQuery" />
                 
                    <Link to={"/search"}>
                      <FaSearchengin  className=' text-2xl active:text-xl transition delay-75 absolute right-3 z-10 cursor-pointer top-7'/>
                    </Link>
              </div>

              {/* cells buttons */}
              <div className="div flex mt-6 w-full justify-center gap-4 items-center mb-3 z-20">
                  <Link to='/cells' className=' bg-slate-800 hover:bg-slate-950 transition cursor-pointer delay-75 active:bg-slate-900 py-3 rounded w-full shadow text-gray-300 hover:text-gray-200 capitalize text-center flex gap-2 justify-center items-center'><FaTableCells/> cells</Link>
                  <Link to='/cellhouse' className=' bg-slate-800 hover:bg-slate-950 transition cursor-pointer delay-75 active:bg-slate-900 py-3 rounded w-full shadow text-gray-300 hover:text-gray-200 capitalize text-center flex gap-2 justify-center items-center'><FaWaterLadder/>Cell readers</Link>
              </div> 

              <p className=' text-sm w-[100%]  text-gray-300 border-b pb-2 drop-shadow drop-shadow-slate-900/20'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit illum nemo laudantium enim cumque, cum dignissimos dolores quia vel labore facere ab dolorem quasi fugiat at cupiditate animi eaque incidunt.</p>
              <p className=' text-sm w-[100%] mt-5 text-gray-300  drop-shadow drop-shadow-slate-900/20'>&copy; 2026 codepanda.</p>
            </div>
        </section>

      </div>

    </div>
    
  )
}

export default Home
