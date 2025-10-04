import React, { useState } from 'react'
import Containear from './ui/Containear'
import { MdLocationOn } from "react-icons/md";
import { CiUser } from "react-icons/ci";
import { FiShoppingBag } from "react-icons/fi";
import { CiGrid41 } from "react-icons/ci";
import { FaAngleDown } from "react-icons/fa";






const Header = () => {
  let [show,setShow] = useState(false)
  let heandear=()=>{
    setShow(!show)
  }
  return (
    <header className=' border-b pb-3 border-gray-400/80'>
      <Containear>
        <nav className=' flex justify-between ' >
          <div className=' py-3 flex gap-[20px]' >
            <img src="public/freshcart-logo.svg" alt="logo" />
            <div className=' flex gap-1' >
              <input type="text" className=' rounded-[5px] text-[18px] pl-2 py-2 border-[1px] outline- focus:border-2 focus:border-blue-400 border-solid border-gray-400 w-[400px]' placeholder='searching....' />
              <button className='flex focus:border-2 focus:border-blue-400 items-center px-[20px]   hover:bg-gray-400  rounded-[10px] border-[1px] border-solid border-gray-400'><MdLocationOn /> Loction</button>

            </div>
          </div>
          <div className=" flex gap-[8px] items-center text-[25px]">
            <div className=" relative">
                <i class="fa-solid fa-heart"></i>
                <span className=' bg-green-700 px-1 text-[15px] rounded-full text-white absolute top-[-10px] right-0'  >3</span>
                </div>          
                 <CiUser />
            <div className=' relative' >
              <FiShoppingBag />
              <span className=' bg-green-700 px-1 text-[15px] rounded-full text-white absolute top-[-12px] right-0'  >4</span>
            </div>


          </div>
        </nav>
        <nav>
          <ul  className=' flex items-center gap-[15px]'>
            <li className='greenbox relative bg-[green] px-[20px] py-[8px] rounded-[8px] text-white flex items-center gap-1  '><CiGrid41 className='text-[20px] '/>All deparments
            <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>dairy,bread & eggs</li>
                <li>dairy,bread & eggs</li>
                <li>dairy,bread & eggs</li>
                <li>dairy,bread & eggs</li>
              </ul>
            </div>
            </li>
            

            <li className='greenbox relative flex items-center gap-1'>home <FaAngleDown />
                    <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className='greenbox relative greenbox  relative flex items-center gap-1'>shop  <FaAngleDown />
                         <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className='  relative greenbox flex items-center gap-1'>stores  <FaAngleDown />
                          <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className='  relative greenbox flex items-center gap-1'>mega menu  <FaAngleDown />
                          <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className=' relative greenbox  flex items-center gap-1'>pages  <FaAngleDown />
                          <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className='  relative greenbox flex items-center gap-1'>Account  <FaAngleDown />
                          <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className='  relative greenbox flex items-center gap-1'>Dasboard  <FaAngleDown />
                          <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
            <li className='  relative greenbox flex items-center gap-1'>Docs  <FaAngleDown />
                          <div className=' absolute left-0 top-[100%] grouo- hover:block'>
              <ul className='drovdown bg-white p-5 w-[200px] text-black shadow shadow-gray-700/50 mt[20px]'>
                <li className=' '>Home Modern</li>
                <li>Home Creative</li>
                <li>Home Local Store</li>
                <li>Home Default</li>
                <li>Home Minimalist</li>
              </ul>
            </div>
            </li>
          </ul>
        </nav>

      </Containear>
    </header>
  )
}

export default Header
