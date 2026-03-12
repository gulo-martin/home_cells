import React, { useState, useEffect } from 'react'
import image  from "../assets/three.jpg";
import { FaArrowLeft, FaSearchengin } from 'react-icons/fa6';
import { Link, useParams } from 'react-router-dom';
import { cells } from '../services/cells';
import CellCard from '../components/CellCard';
import { useSearch } from '../context/searchContext';

function Search() {

  const [ input, setInput ] = useState('')
  const [ filteredList, setFilteredList ] = useState([])
  const [ loading, setLoading ] = useState(false)
  const [ error, setError ] = useState(false)
  const [ notFound, setNotFound ] = useState(false)

  
const { search, setSearch } = useSearch();

  const handleSearch =  () => {
    setError(false);
    setNotFound(false)
   
    // if (!input) {
    //   alert("invalid input!");
    //   return;
    // }
    try {
      setFilteredList([])
      setLoading(true);
      
      const list =  cells.filter((item) => {
        return item.name.toLowerCase() === input.toLowerCase() ||
               item.name.toLowerCase() === search.toLowerCase();
      });

      console.log(list);
      if (list.length == 0) {
        return setNotFound(true);
      }

      setFilteredList(list);

      // alert(200);
      setLoading(false);

    } catch (error) {
      setLoading(false);
      return new Error(error);
    }
    finally{
      setLoading(false)
    }
   

    // const
  }

  const handleOnMountSearch = async () => {
    setError(false);
    setNotFound(false)
    // if (!input) {
    //   alert("invalid input!");
    //   return;
    // }
    try {
      setFilteredList([])
      setLoading(true);
      
      const list = await cells.filter((item) => {
        return item.name.toLowerCase() === search.toLowerCase();
      });

      console.log(list);
      if (list.length == 0) {
        return setNotFound(true);
      }

      setFilteredList(list);

      // alert(200);
      setLoading(false);

    } catch (error) {
      setLoading(false);
      return new Error(error);
    }
    finally{
      setLoading(false)
    }
   

    // const
  }

  const handleOnTyping = () => {
    setNotFound(false);
    setLoading(false);
    setError(false);
  }

  useEffect(() => {
    handleOnMountSearch();
  }, []);

  const handleKey = (e) => {
    if (e == 'enter') {
      // alert(200);
    }
  }

  return (
    <div className=' w-full bg-slate-950 h-screen  md:h-screen'>
        
      <div className="div w-full relative  contain-content">
        <img src={image} 
          className=' w-full h-[40vh] object-cover ' 
          alt="church cells image" />

          <div className="div uppercase text-amber-50 font-normal text-xl absolute top-0 h-full flex flex-col justify-start items-center bg-slate-900/70 w-full z-20">
              <Link to='/' className=' font-light text-gray-300 mt-6 mb-10 tracking-widest flex items-center text-sm gap-3 text-left w-[90%]'><FaArrowLeft/> back</Link>
              <h1 className=' font-semibold tracking-widest'>Find your Home cell</h1>
            {/* serach_filed */}
            <div className="div mx-auto w-[80%] md:w-[40%] mt-2 relative flex justify-center items-center">
              <input type="text" 
                name="cellQuery" 
                value={input || search}
                onKeyDownCapture={handleKey('enter')}
                onChange={(e)=> {
                  setInput(e.target.value);
                  setSearch(e.target.value);
                  // handleOnTyping
                }}
                onKeyUpCapture={handleOnTyping}
                className=' py-4 px-3 text-sm shadow outline-0 mt-3 border-2 border-gray-500  text-amber-50 placeholder:text-amber-50/50 w-full  rounded-2xl backdrop-blur'
                placeholder='find your cell...'
                id="cellQuery" 
              />
              <div>
                <FaSearchengin onClick={handleSearch}  className=' text-2xl active:text-xl transition delay-75 absolute right-3 z-10 cursor-pointer top-7'/>
              </div>
            </div>
            
          </div>
      </div>

      {loading ? (
        <div className=' border-amber-50 border-t-2 animate-spin transition delay-700 mx-auto mt-20 rounded-full z-30 w-20 h-20 '></div>
      ) : (

        <div className="cards grid gap-6 mb-10 mt-10 grid-cols-1 md:grid-cols-3 w-full ">
    
          {filteredList.map((item, key) => (
            <CellCard key={key} 
              name={item.name} 
              cell={item.id} 
              position={item.leader} 
              // number={item.number} 
              email={item.email} 
            />
          ))}

        </div>
     )}

    {notFound && (
      <div className=' border-amber-50 transition ease-in-out delay-100 mt-0 text-gray-200 text-sm flex-col gap-3 flex justify-center items-center  transition delay-700 mx-auto  rounded-full z-30  w-full '>
        <h1 className=' text-7xl text-red-500'>404</h1>
        <h1><span className=' font-semibold text-gray-50 text-2xl'>{input} </span> is not found</h1>
        <p className=' '>Try another cell</p>

      </div>
    ) }

    
      </div>
  )
}

export default Search
