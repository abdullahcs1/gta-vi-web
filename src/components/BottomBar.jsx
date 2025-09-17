import React from 'react'
import 'remixicon/fonts/remixicon.css'

const BottomBar = () => {
  return (
    <div className='btmbar bottom-0 left-0 w-full px-10 py-8 bg-gradient-to-t from-black to-transparent absolute'>
        <div className="flex gap-4 items-center"> 
            <i className="ri-arrow-down-line text-white text-3xl"></i>
            <h3 className='font-[Helvetica_Now_Display] text-white text-xl'>Scroll Down</h3>
        </div>
        <img className="h-[45px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" src="./ps5.png" alt="" />
    </div>
  )
}

export default BottomBar