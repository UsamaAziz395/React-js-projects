import {createSlice } from "@reduxjs/toolkit";

const ordersSlice =createSlice({
    name:"order",
    initialState:[],
    reducers:{
        Additem: (state,action) => {
            let exititem = state.find((item)=>item.id===action.payload.id)
            if(exititem){
               return state.map((item)=>(item.id===action.payload.id?{...item,qty:item.qty+1}:item))
              }else{
                state.push(action.payload)
              }
            
        },
        Removeitem: (state,action)=>{

            return state.filter((item)=>item.id!==action.payload)
        },
        IncrementQty:(state,action)=>{ return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty+1}:item))

        },

        DecrementQty:(state,action)=>{ return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty-1}:item))

        }
    }


});
export const {Additem,Removeitem,IncrementQty,DecrementQty} = ordersSlice.actions;
export default ordersSlice.reducer;