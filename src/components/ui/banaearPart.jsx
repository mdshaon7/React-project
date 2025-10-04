import React from 'react'
import Containear from './Containear'
import { IoArrowForwardOutline } from "react-icons/io5";


function BanaearPart() {
  return (
    <>
    <Containear>

<div className='mt-10 z-[-88] relative overflow-hidden  ' >
      <img className=' scale-[1.1]' src="public/slide-1.jpg" alt="" />
      <div className=" absolute top-25 left-15">
        <span className='bg-amber-400  px-2 rounded-2xl'>Opening Sale Discount 50%</span>
        <h1 className=' text-[55px] max-w-[500px] font-bold leading-15 mt-2'>SuperMarket For Fresh Grocery</h1>
        <p className=' text-[15px] text-gray-700 max-w-[400px] my-5'> Introduced a new model for online grocery shopping and convenient home delivery.</p>
        <button className=' hover:bg-gray-700 duration-300 bg-gray-800 text-[white] py-[10px] px-[20px] rounded-[15px] flex items-center '>Show Now <IoArrowForwardOutline />
</button>
      </div>
    </div>
    
    </Containear>
    

    </>
  )
}

export default BanaearPart
