import React from 'react'
import biryani_img from '../assets/chicken-biryani_img-removebg-preview.png'
import tandoori_img from '../assets/tandoori-chicken-served-cilantro-onion-260nw-2277989337-removebg-preview.png'
import noodels_img from '../assets/chinese-noodles-top-view-600w-2639348567-removebg-preview.png' 

function Hero() {
  return (
    <div className='flex justify-center-safe mt-[200px] h-[450px] w-full'>
        
        <div className='leftBox w-[50%]'>
            <div className='flex flex-col gap-3 w-[400px]'>

                <h1 className='text-4xl font-bold'>Be The Fastest In  </h1>
                <div className='flex items-center text-4xl font-bold gap-2'>
                  <h1 className=''>Delivary In Your </h1>
                  <h1 className='text-[#FECC46]'> FOOD</h1>
                </div>

                <p className='text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut laudantium totam vitae distinctio temporibus accusantium.</p>

                <button className='bg-[#FFCC46] w-[100px] rounded-2xl p-1 font-semibold'>Get Started</button>
            </div>

        </div>

        

        <div className='rightBox relative bottom-30'>
           <div className='flex justify-center items-center'>
             <img src={biryani_img} alt="biryaniimage" className='w-60 h-60'/>
             </div>
          
          <div className='flex justify-center items-center'>
              <img src={tandoori_img} alt="tandooriimage" className='w-70 h-50 absolute top-50 right-[55%]' />
              <img src={noodels_img} alt="noodelsimage" className='w-50 h-50 absolute left-25 top-65' />

               <div className='bg-[#FFAD49] rounded-full w-9 h-9 absolute top-10 right-70'></div>
               <div className='bg-[#FFAD49] rounded-full w-4 h-4 absolute top-40 right-65'></div>
              <div className='bg-[#FFAD49] rounded-full w-12 h-12 absolute top-45 left-60'></div>
              <div className='bg-[#FFAD49] rounded-full w-6 h-6 absolute top-80 right-90'></div>
            </div>
        </div>
    </div>
  )
}

export default Hero