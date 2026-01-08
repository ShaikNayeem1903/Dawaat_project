import React from 'react'

function Button({title}) {
  return (
    <div>
        <button className='bg-[#FFCC46] w-[100px] rounded-2xl p-1.5 font-semibold'>{title}</button>
    </div>
  )
}

export default Button