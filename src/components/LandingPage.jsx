import React, { useRef } from 'react'
import BottomBar from './BottomBar'
import HeroText from './HeroText'
import useMouseParallax from '../Hooks/useMouseParallax'
import gsap from "gsap";
import { useGSAP } from '@gsap/react';
import ChracterSection from './ChracterSection';

const LandingPage = () => {
  const mainRef = useRef();
  useMouseParallax(mainRef);

useGSAP(() => {
    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-1",
      ease: "Expo.easeInOut",
    });

    gsap.to(".sky", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".bg", {
      scale: 1.1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".character", {
      scale: 1.4,
      x: "-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: "-.8",
      ease: "Expo.easeInOut",
    });
  }, []);





  return (
  <div className='main w-full rotate-[-10deg] scale-[1.7]' ref={mainRef}>
    <div className='landing overflow-hidden relative w-full h-full bg-black'>
            <div className="navbar p-10 z-[100] w-full absolute">
                <div className="logo flex gap-3">
                    <div className="lines flex flex-col gap-1 jjasjustify-center">
                      <div className="line w-10 h-1 bg-white"></div>
                      <div className="line w-8 h-1 bg-white"></div>
                      <div className="line w-5 h-1 bg-white"></div>
                    </div>
                    <h3 className='text-white text-2xl -mt-2'>Rockstar</h3>
                </div>
            </div>
        <div className='imagesdiv w-full h-screen relative overflow-hidden '>
            <img className=" sky h-full w-full object-cover absolute top-0 left-0 scale-[1.5] roate-[-20deg] " src="./sky.png" alt="" />
            <img  className=" bg h-full w-full object-cover absolute top-0 left-0 scale-[1.7] rotate-[-3deg]" src="./bg.png"  />
            <HeroText />
            <img className='absolute character -bottom-[150%] left-1/2 -translate-x-1/2 scale-[3] rotation-[-20deg]' src="./girlbg.png" alt="" />
        </div>
        <BottomBar />
    </div>
    <ChracterSection />
  </div>
  )
}

export default LandingPage 