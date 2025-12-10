import React from 'react'
import image1 from '../../assets/image1.avif'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi"
import { useDispatch } from 'react-redux';
import { Additem } from '../../Redux/orderSlice';
function Card({name,image,id,price,type}) {
  let dispatch = useDispatch()
  return (
    <div className='w-[300px] h-[400px] bg-white p-2 rounded-lg flex  flex-col gap-3 shadow-lg hover:border-2 border-green-400 '>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg '>
<img src={image} alt=""  className='object-cover'/>
      </div>
      <div className='text-2xl font-semibold'>{name}</div>
      <div className='text-green-500 w-full flex justify-between items-center'>
      <div className='font-bold'>RS {price}</div>
      <div className='flex justify-center items-center gap-2 font-semibold'> {type==="Veg"?<LuLeafyGreen/>: <GiChickenOven /> }
      <span>{type}</span></div>
      </div>
      <button className='w-full bg-green-300  p-3 rounded-lg hover:bg-green-500 transition-all' 
      onClick={()=>dispatch(Additem({id:id,name:name,price:price,image:image,qty:1}))}>Add to Dish</button>
    </div>
  )
}

export default Card
