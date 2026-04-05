import React from 'react'
import {assets} from '../../assets/assets'
import './Navbar.css'
const Navbar = () => {
  return ( 
    <div className='navbar'>
      <img src={assets.apple} alt='' className='image1'/>
      <ul className='navbar-menu'>
        <a >Home</a>
        <a >Products</a>
        <a >About Us</a>
        <a >FAQ</a>
      </ul>
      <div className='navbar-right'>
         <img src={assets.bag} alt=""/>
         <img src={assets.search} alt=""/>
      </div>
      
    </div>
)
}

export default Navbar