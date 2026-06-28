import React from 'react'
import './Navbar.css'
import finalLogo from '../assets/finalLogo.png'
import { Link, useNavigate } from 'react-router-dom'
// import logo from '../../assets/logo.png'


function Navbar({cartLength}) {

  const navigate = useNavigate()

  return (
    <div id='nav'>
        
      <div className='logo'>
        <img src={finalLogo} alt="Logo Image" />
      </div>

      <div className='search'>
        <input type="text" placeholder='Search' />
      </div>

      <div className='cart'>
        <button onClick={()=>navigate('/cart')}>
            Cart {cartLength}
        </button>
      </div>

    </div>
  )
}

export default Navbar
