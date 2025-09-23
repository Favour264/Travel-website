import React from 'react'
import curtain from '../assets/picture.png'
import frame from '../assets/frame.png'
import camera from '../assets/camera.png'
import locate from '../assets/locate.png'
import bottle from '../assets/bottle.png'

const Herobg = () => {
  return (
    <div className="">
    <div className='p-5  mt-15 flex justify-center gap-60'>
     <div className=" ">
        <h1 className='font-bold text-5xl text-[#152C5B]'>Forget Busy Work, <br />
            Start Next Vacation</h1>
            <p className='text-[#B0B0B0] mt-5'> We provide what you need to enjoy your <br />
                holiday with family. Time to make another <br />
                memorable moments.</p>
                <button className='bg-[#3252DF] p-2 w-[120px] mt-6 rounded-sm text-white'>Show More</button>
                <div className="flex gap-10 mt-20">
                <div className="cam ">
                  <img src={bottle} alt="" />
                  <p className='text-[#3252DF] '>2500 
                    <span className='text-[#B0B0B0] ml-1'>users</span></p>
                </div>
                <div className="loca">
                  <img src={camera} alt="" />
                  <p className='text-[#3252DF]'>2500 
                    <span className='text-[#B0B0B0] ml-1'>users</span></p>
                </div>
                <div className="bot">
                <img src={locate} alt="" />
                <p className='text-[#3252DF]'>2500 
                    <span className='text-[#B0B0B0] ml'>users</span></p>
                </div>
                </div>
     </div>
     <div className="mt-5">
        <img className='relative z-0' src={frame} alt="" />
        <img className='absolute z-10 mt-20 bottom-30 left-[45rem]'  src={curtain} alt="" />
     </div>
    </div>
    </div>
  )
}

export default Herobg