import React from 'react'


const LandingPage = () => {
  return (
  <div className='main w-full'>
    <div className='landing w-full h-full bg-black'>
            <div className="navbar p-10 z-[100] w-full absolute">
                <div className="logo flex gap-3">
                    <div className="lines flex flex-col gap-1 jjasjustify-center">
                      <div className="line w-10 h-1 bg-white"></div>
                      <div className="line w-8 h-1 bg-white"></div>
                      <div className="line w-5 h-1 bg-white"></div>
                    </div>
                    <h3 className='text-white text-2xl'>Rockstar</h3>
                </div>
            </div>
        <div className='imagesdiv w-full h-screen relative overflow-hidden '>
            <img className="h-full w-full object-cover absolute top-0 left-0" src="./sky.png" alt="" />
            <img  className="h-full w-full object-cover absolute top-0 left-0" src="./bg.png"  />
            <img className='absolute -bottom-[65%] left-1/2 -translate-x-1/2 scale-[.7] ' src="./girlbg.png" alt="" />
        </div>
        
    </div>
  </div>
  )
}

export default LandingPage 