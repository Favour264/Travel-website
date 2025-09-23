import React from 'react'
import house1 from '../assets/Group.png'
import house2 from '../assets/featured.png'
import house3 from '../assets/green.png'
import house4 from '../assets/colored.png'
import house5 from '../assets/sri.png'
import home1 from '../assets/gold.png'
import home2 from '../assets/pic.png'
import home3 from '../assets/Rectangle.png'
import home4 from '../assets/stairs.png'
import home5 from '../assets/silver.png'
import home6 from '../assets/erosh.png'
import home7 from '../assets/cash.png'
import home8 from '../assets/modern.png'

const Picked = () => {
  return (
    <div className='mt-20'>
        <h1 className='ml-30 font-bold text-[#152C5B]'>Most Picked</h1>
        <div className="flex gap-5 justify-center">
            <div className="mt-2 mb-5">
                <img className='' src={house1} alt="" />
            </div>
            <div className="">
              <div className="flex gap-5 mt-10">
                <img src={house2} alt="" />
                <img src={house3} alt="" />
              </div>
              <div className="flex mt-5 gap-5">
                <img src={house4} alt="" />
                <img src={house5} alt="" />
              </div>
            </div>
        </div>

        <div className="mt-20">
          <div className="flex justify-center gap-4.5">
            <div className="">
            <img src={home1} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Shangri-La </h1>
            <p className='text-[#B0B0B0]'>Colombo, Sri Lanka</p>
            </div>
            <div className="">
            <img src={home2} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Boutiqe</h1>
            <p className='text-[#B0B0B0]'>Kandy, Sri Lanka</p>
            </div> 
            <div className="">
            <img src={home3} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Green Villa </h1>
            <p className='text-[#B0B0B0]'>Kandy, Sri Lanka</p>
            </div>
             <div className="">
            <img src={home5} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Wodden Pit </h1>
            <p className='texxt-[#B0B0B0]'>Ambalangode, Sri Lanka</p>
            </div>
          </div>

          <div className="flex justify-center mt-10 gap-4.5">
            <div className="">
            <img src={home6} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Boutiqe </h1>
            <p className='text-[#B0B0B0]'>Kandy, Sri Lanka</p>
            </div>
            <div className="">
            <img src={home7} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Top View </h1>
            <p className='text-[#B0B0B0]'>Top View</p>
            </div> 
            <div className="">
            <img src={home8} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Green Villa </h1>
            <p className='text-[#B0B0B0]'>Kandy, Sri Lanka</p>
            </div>
             <div className="">
            <img src={home4} alt="" />
            <h1 className='text-[#152C5B] font-bold'>Wodden Pit </h1>
            <p className='text-[#B0B0B0]'>Ambalangode, Sri Lanka</p>
            </div>
          </div>
          

          
        </div>
    </div>
  )
}

export default Picked