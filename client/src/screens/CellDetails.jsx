import React, { useState, useEffect } from 'react'
import { 
  FaArrowLeft,
  FaEnvelope,
  FaPhone,
  FaWhatsapp
} from 'react-icons/fa6';
import image  from "../assets/three.jpg";
import { Link, useParams } from 'react-router-dom';
import CellCard from '../components/CellCard';
import { cells } from "../services/cells";
import Image from '../assets/two.jpg'
import CellDetailsCard from '../components/CellDetailsCard';

const CellDetails = () => {
  
  const { id } = useParams();
  
  const filteredCell = cells.filter((item) => {
    return item.id == id;
  });
  const [ specificCell, setSpecificCell ] = useState([...filteredCell]);

  // const fetchCellById = () => {
  //   setSpecificCell(filteredCell);
  // };

  
  useEffect(() => {
    console.log(specificCell?.[0]);
  }, []);

   

  return (
    <div className=' w-full md:h-screen mx-3 font-sans py-10  bg-slate-950 flex flex-col justify-center items-center gap-5 mx-auto '>
      
      <Link to='/cells' className='  w-[90%] max-w-4xl font-light text-gray-300 mt-2 mx-4 mb-1 tracking-widest flex items-center text-sm gap-3 text-left w-[90%]'><FaArrowLeft/> back</Link>

     {specificCell.length > 0 && (
      <CellDetailsCard key={specificCell?.[0].id} details={specificCell?.[0]} />
     )}

     
    </div>
  )
}

export default CellDetails
