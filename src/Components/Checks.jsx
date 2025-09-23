import React from 'react'
import calendar from '../assets/calender.png'
import vector from '../assets/camera.png'
import location from '../assets/locate.png'

const Checks = () => {
  return (
    <div>
        <div className="bg-[#EAF1FF] w-5/6 h-20 mb-10 mt-20 rounded-2xl
         flex justify-center gap-30 m-auto"> 
             <div className="bg-white drop-shadow-md rounded-2xl flex w-1/6 h-15 mt-2 p-2 ">
                <img src={calendar} alt="" /> 
                <p className='mt-3 ml-3'>Check Availabe</p>
             </div>
             <div className="bg-white drop-shadow-md rounded-2xl flex w-1/6 h-15 mt-3 p-2">
                <img src={vector} alt="" />
                <p className='mt-3 ml-3'>Check Availabe</p>
             </div>
             <div className="bg-white drop-shadow-md rounded-2xl flex w-1/6 h-15 mt-3 p-2">
                <img src={location} alt="" />
                <p className='mt-3 ml-3'>Check Availabe</p>
             </div>
             <button className='bg-[#3252DF] rounded-[5px] text-white p-2 h-10 w-[90px] mt-5'>Search</button>
        </div>
    </div> 
  )
}

export default Checks