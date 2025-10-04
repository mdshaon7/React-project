import React from 'react'
import { FaStar } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";




const ProducCart = ({deta}) => {
    return (
        <div>
            <div className="  border border-gray-400 w-[250px] pb-2 hover:cursor-pointer hover:shadow-[0_0_3px] hover:shadow-green-700 hover:border-green-700 duration-300">
                <img className='w-full' src={deta.img} alt="" />
                <div className='text-center'>
                    <h4 className=' text-gray-700 text-10px] mb-[10px]'>{deta.subtitle}</h4>

                    <h2 className=' font-bold mb-[10px]' >{deta.title}</h2>

                    <div className="  ">
                        <div className=" flex justify-center text-gray-700 mb-[20px] "><FaStar className=' text-amber-400' /><FaStar className=' text-amber-400' /> <FaStar className=' text-amber-400' /> <FaStar className=' text-amber-400' />4.3(4) </div>




                        <div className=""><h4> <span></span></h4></div>
                    </div>
                    <div className=" flex justify-between px-5">
                        <div className="">
                            <h3 className='font-bold'>{deta.price} <del className='text-gray-700 '>{deta.del}</del></h3>
                        </div >
                        <button className="flex items-center gap-1 text-[15px] bg-green-700 text-white px-[10px] py-[5px] rounded-[10px]"><IoAdd /> Add</button>
                                           </div>

                </div>
            </div>
        </div>
    )
}

export default ProducCart
