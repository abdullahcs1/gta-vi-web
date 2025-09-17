import React from 'react'

const ChracterSection = () => {
  return (
    <div className='h-screen w-full bg-black flex items-center justify-center px-10' >
        <div className="cntnr w-full h-[50%] flex">
        <div className='limg w-1/2 h-full relative'>
            <img className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.3]' src="./imag.png" alt="" />
        </div>
        <div className='rg text-white w-[30%] py-20'>
            <h1 className='text-8xl'>Still Running</h1>
            <h1 className='text-8xl'>Not Hunting</h1>
            <p className='mt-10 font-[Helvetica_Now_Display] text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, aut vero tempora cupiditate ut, dolor magni tempore repellat veniam doloribus qui nostrum iusto!</p>
            <p className='mt-3 font-[Helvetica_Now_Display] text-xl'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eligendi sequi dolore praesentium aspernatur molestias, rem quibusdam enim cum!</p>
            <p className='mt-5 font-[Helvetica_Now_Display] text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, aut vero tempora cupiditate ut, dolor magni tempore repellat veniam doloribus qui nostrum iusto!</p>
            <button className='bg-yellow-500 px-10 py-10 text-black text-2xl mt-10'>Download Now</button>
        </div>
        </div>
    </div>
  )
}

export default ChracterSection