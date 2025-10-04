import React from 'react'
import Containear from './Containear'

function ItemCategories() {
  return (
    <>
    <Containear>
    <div>
        <h3 className=' text-[25px] font-bold my-5'>Featured Categories</h3>
        <div className=' mb-[50px] flex justify-around'>
            <div className='   text-center p-5  w-[200px] border-[1px] border-gray-300 hover:border-green-800 duration-500 hover:border-[1.5px] ease-in-out'>
                <img src="public/category-dairy-bread-eggs.jpg" alt="" />
            <h2 className='mt-[20px]'>Dairy, Bread & Eggs</h2>
           </div>
<div className='   text-center p-5  w-[200px] border-[1px] border-gray-300 hover:border-green-800 duration-500 hover:border-[1.5px] ease-in-out'>
                <img src="public/category-snack-munchies.jpg" alt="" />
            <h2 className='mt-[20px]'>Dairy, Bread & Eggs</h2>
           </div>
  <div className='   text-center p-5  w-[200px] border-[1px] border-gray-300 hover:border-green-800 duration-500 hover:border-[1.5px] ease-in-out'>
                <img src="public/category-dairy-bread-eggs.jpg" alt="" />
            <h2 className='mt-[20px]'>Dairy, Bread & Eggs</h2>
           </div>
    <div className='   text-center p-5  w-[200px] border-[1px] border-gray-300 hover:border-green-800 duration-500 hover:border-[1.5px] ease-in-out'>
                <img src="public/category-dairy-bread-eggs.jpg" alt="" />
            <h2 className='mt-[20px]'>Dairy, Bread & Eggs</h2>
           </div>
    <div className='   text-center p-5  w-[200px] border-[1px] border-gray-300 hover:border-green-800 duration-500 hover:border-[1.5px] ease-in-out'>
                <img src="public/category-dairy-bread-eggs.jpg" alt="" />
            <h2 className='mt-[20px]'>Dairy, Bread & Eggs</h2>
           </div>
    <div className='   text-center p-5  w-[200px] border-[1px] border-gray-300 hover:border-green-800 duration-500 hover:border-[1.5px] ease-in-out'>
                <img src="public/category-dairy-bread-eggs.jpg" alt="" />
            <h2 className='mt-[20px]'>Dairy, Bread & Eggs</h2>
           </div>
        </div>

    </div>
    <div className=" flex gap-[30px] mb-[20px] ">
        <div className="left w-[100%] h-[200px]  ">
            <div className=" mt-6 ml-9">
                <h3 className=' text-[25px] font-bold'>Fruits & Vegetables</h3>
            <h6 className='text-gray-600'>Get Upto 30% Off</h6>
            <button className='py-[10px] px-[15px] bg-[black] text-[white] rounded-[10px] mt-[15px] hover:bg-gray-700'>Shop Now</button>
            </div>
        </div>
        <div className="right w-[100%] h-[200px] ">
         <div className=" mt-8 ml-9 ">
                <h3 className='text-[25px] font-bold'>Fruits & Vegetables</h3>
            <h6 className='text-gray-600'>Get Upto 30% Off</h6>
            <button className='py-[10px] px-[15px] bg-[black] text-[white] rounded-[10px] mt-[15px] hover:bg-gray-700'>Shop Now</button>
         </div>
        </div>
    </div>
    </Containear>
    </>
  )
}

export default ItemCategories
