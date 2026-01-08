import React from 'react'
import Card from '../components/card'
import biryani from '../assets/chicken-biryani_img-removebg-preview.png'
import chicken_65 from '../assets/chicken65-removebg-preview.png'
import chicken_noodels from '../assets/chicken_noodels-removebg-preview.png'
import chicken_lollipop from '../assets/chicken_lollipops-removebg-preview.png'
import Button from '../components/Button'


function Menu() {
  return (
    <div className='container flex flex-col justify-center items-center h-180 gap-10 bg-[#FFFFFF]'>

          <div className='heading flex flex-col gap-4 justify-center items-center '>
            <h3 className='text-[#F5CD64] text-xl font-bold '>Our menu</h3>
            <h1 className='text-[#1D1D1D] text-3xl font-bold '>Our Popular menu</h1>

        </div>

        <div className='discription w-130 m-7 '>
            <p className='text-[#696969] font-semibold text-center'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quasi inventore modi soluta sint amet vel!</p>
        </div>

        <div className='flex items-center gap-25 mt-5'>
            <Card image={biryani} title={"Biryani"} description={"1kg"} price={220} />
        <Card image={chicken_65} title={"Chicken 65"} description={"250 grams"} price={120} />
        <Card image={chicken_noodels} title={"Chicken Noodels"} description={"Authentic Taste"} price={220} />
        <Card image={chicken_lollipop} title={"Chicken Lollipop"} description={"6 pecies"} price={240} />
        </div>

        <Button title={"More Menu"}/>
        
    </div>
  )
}

export default Menu