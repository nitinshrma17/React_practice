import React from 'react'
import './App.css'
import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Home from './Navbar/Home'
import Contact from './Navbar/Contact'
import About from './Navbar/About'

function App() {
  return (
    <>

    <div className='navbar'>
      <Link className='nav-link' to='/'>Home</Link>
      <Link className='nav-link' to='/contact'>Contact</Link>
      <Link className='nav-link' to='/about'>About</Link>
    </div>

    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/about' element={<About />} />
    </Routes>
      
    </>
  )
}

export default App
