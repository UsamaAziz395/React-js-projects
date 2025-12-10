import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { MdOutlineShoppingCart } from "react-icons/md";
import { dataContext } from '../../context/UserContext';
import { food_items } from '../../food';
import { useSelector } from 'react-redux';


function Navbar() {
  let {input,setInput,cate,setCate,showcart,setShowCart} =useContext(dataContext)
  useEffect(()=>{
    let newlist=food_items.filter((item)=>item.food_name.includes(input))||item.food_name.toLowerCase().includes(input)
          setCate(newlist);
  },[input])
  
let items = useSelector(state=>state.order)

  return (
    <div className='w-full h-[80px] bg-slate-200 flex justify-between items-center px-5 md:px-8'>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
        <MdFastfood  className='w-[30px] h-[30px] text-green-500'/>
        </div>
        <form className='w-[40%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-xl md:w-[70%]' onSubmit={()=>e.preventDefault()} >
        <IoSearchOutline className='text-green-500 w-[20px] h-[20px]' />
        <input type="text" placeholder='Search Here' className='w-[100%] outline-none text-[20px]' 
        onChange={(e)=>setInput(e.target.value)} value={input}/>

        </form>
        <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer' 
        onClick={()=>setShowCart(true)

        }
        >
          <span className='absolute top-0 right-2 text-green-500 font-bold'>{items.length}</span>
        <MdOutlineShoppingCart  className='w-[30px] h-[30px] text-green-500'/>

        </div>
      
    </div>
  )
}

export default Navbar
