import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className="nav p-3 pl-20 flex justify-between ">
        <div className="logo">
        <h1 className='text-[#3252DF] text-2xl'>Lanka<span className='text-[black]'>Stay</span></h1>
        </div>
        <div className="menu gap-3.5 flex ml-70 text-small mt-2">
          <span className='text-[#3252DF]'>Home</span>
          <span>Hotels</span>
          <span>Rooms</span>
          <span>Abouts</span>
          <span>Contacts</span>
        </div>
        <div className="">
          <button className='p-1 w-[80px] text-white bg-[#3252DF] rounded-[5px] mr-10'>Login</button>
        </div>
      </div>
      <hr className='text-[#E5E5E5]' />
    </div>
  )
}

export default Navbar