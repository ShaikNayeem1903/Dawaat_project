import React from 'react'
import ZKS_Logo from '../assets/zks_logo.png'
import { IoBagOutline } from "react-icons/io5";
import DAWAAT_TEXT_LOGO from '../assets/dawat_text_black.png'
import BIRYANI_TEXT_LOGO from '../assets/biryani_text_black.png'
function Navbar() {
  return (
   <>
   <div className='container flex justify-between items-center bg-[#FFF9E9]'>
     <div className='flex items-center gap-2.5'>
        <img src={ZKS_Logo} className='w-12 h-12 object-cover'/>
        <div className='flex flex-col gap-1 items-start -mt-1'>
          <img src={DAWAAT_TEXT_LOGO} className='w-auto h-6'/>
          <img src={BIRYANI_TEXT_LOGO} className='w-auto h-3'/>
        </div> 
    </div>

    <div className='flex gap-10 items-center'>
      <h4>Home</h4>
      <h4>Find food</h4>
      <h4>About us</h4>
      <h4>Contact us</h4>
    </div>

    <div className='flex gap-3 items-center'>
      <h4>Account</h4>
      <IoBagOutline />
    </div>
   </div>
   
   </>
  )
}

export default Navbar