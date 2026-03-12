import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './screens/Home'
import Cells from './screens/Cells'
import CellHouse from './screens/CellHouse'
import Fallback from './screens/Fallback'
import Search from './screens/Search'
import About from './screens/About'
import { SearchProvider } from './context/searchContext'
import CellDetails from './screens/CellDetails'


function App() {
 
  return (
    <> 
    <SearchProvider>
    <BrowserRouter>
      <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />


        <Route path="/about" element={<About/>} />
        <Route path="/celldetails/:id" element={<CellDetails />} />
        <Route path="/cellhouse" element={<CellHouse />} />
        <Route path="/cells" element={<Cells />} />
        <Route path="*" element={<Fallback />} />
      </Routes>
    </BrowserRouter>
    </SearchProvider>
    </>
  )
}

export default App

