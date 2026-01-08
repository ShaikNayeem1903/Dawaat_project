import React from 'react'
import order_image from '../assets/order_image.png'
import delivary_image from '../assets/delivary_scooty.png'
import human_icon from '../assets/human_icon.png'

function Submain() {
  return (
    <div className='container flex flex-col justify-center items-center w-full h-150 bg-[#FFFFFF]'>
        <div className='heading flex flex-col gap-4 justify-center items-center '>
            <h3 className='text-[#F5CD64] text-xl font-bold '>How it works</h3>
            <h1 className='text-[#1D1D1D] text-3xl font-bold '>What We Serve</h1>

        </div>

        <div className='discription w-130 m-7'>
            <p className='text-[#696969] text-center font-semibold'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi inventore modi soluta sint amet vel!</p>
        </div>

        <div className='imagesAndTextBoxes flex gap-90 items-center'>

            <div className='firstBox w-50 h-50 flex flex-col items-center gap-3'>
                <img src={order_image} alt="" className='object-cover'/>
                <h1 className='text-2xl font-semibold text-[#484848]'>Easy To Order</h1>
                <p className='text-[#D7D7D7] font-bold text-center'>You can easily order through the app</p>
            </div>


            <div className='secondBox w-50 h-50 flex flex-col items-center gap-3'>
                <img src={delivary_image} alt=""  className='object-cover' />
                <h1  className='text-2xl font-semibold text-[#484848]'>Fastest Delivary</h1>
                <p className='text-[#D7D7D7] font-bold text-center'>Delivary will be on time</p>
            </div>


            <div className='thirdBox w-50 h-50 flex flex-col items-center gap-3'>
                <img src={human_icon} alt=""  className='object-cover' />
                <h1 className='text-2xl font-semibold text-[#484848]'>Best Quality</h1>
                <p className='text-[#D7D7D7] font-bold text-center'>The best quality of food for you</p>
            </div>
        </div>
    </div>
  )
}

export default Submain