import { createSlice } from "@reduxjs/toolkit";

const cart = createSlice({
    name : "cart",
    initialState : {
        items : [],
        count : 0
    },
    reducers : {
        addToCart:(state, action)=>{
            state.items.push(action.payload) ;
            state.count +=1 ;
        },
        resetCart:(state)=>{
            state.items = [],
            state.count = 0
        }
    }
}
)
export default cart.reducer ;
export const { addToCart , resetCart} = cart.actions ;