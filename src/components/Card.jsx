import React from 'react'
// import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa"; 
import { LiaRupeeSignSolid } from "react-icons/lia";

function Card({image,title,description,price}) {
  return (
    <div className='imagesBox '>
            
            <div className='firstImageBox flex flex-col items-center   text-center h-[320px] w-[250px] bg-[#F1F1F1] shadow-2xl rounded-3xl'>
               
            <div className='firtsimagebox_1 w-full h-200  bg-[#F1F1F1] flex justify-center items-center'>
                 <img src={image} alt="" className='object-cover w-48 h-48' />
            </div>

            <div className='firstimagebox_2 bg-[#FFFFFF] w-full h-130 flex flex-col justify-center items-center rounded-t-2xl'>
                
            <div className='itemName'>
                
                <h1 className='font-semibold text-black text-xl'>{title}</h1>
                <p className='font-semibold text-[#696969]'>{description}</p>
            </div>

            <div className='priceAndCart flex gap-30 items-center mt-8'>
                <div className='flex justify-center items-center'>
                        <h1 className='font-bold'>{price} </h1>
                        <span className=' flex items-center'><LiaRupeeSignSolid /></span>
               
                </div>
                
                {/* <FaRegHeart color='yellow' /> */}
                <FaHeart color='#FFCD47' size={20} /> 

            </div>
            </div>

            </div>
            </div>
  )
}

export default Card