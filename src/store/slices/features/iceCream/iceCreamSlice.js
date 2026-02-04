import { createSlice } from "@reduxjs/toolkit";

const iceCreamSlice = createSlice({
    name : "iceCreame",
    initialState : {
        numberOfIceCream : 1
    },
    reducers : {
        addIceCream:(state)=>{
            state.numberOfIceCream +=1 ;
        },
        removeIceCream:(state, action)=>{
            state.numberOfIceCream -= action.payload;
        }
    }
})
export default iceCreamSlice.reducer ;
export const  {addIceCream , removeIceCream} = iceCreamSlice.actions ;