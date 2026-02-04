import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const fetchProduct = createAsyncThunk(
    "productsSlice/fetchProduct",
    async(_ , {rejectedWithValue})=>{
        try {
            const response = await fetch("https://fakestoreapi.com/products") ;
            if(!response.ok){
                throw new Error("Failed to fetch products") ;
            }
            const data = await response.json() ;
            return data
    }
    catch(error){
        return rejectedWithValue(error.message) ;
    }}
)
export const products = createSlice({
    name: "product",
    initialState: {
        products: [],
        loading: false,
        error : null
    },
    extraReducers : (builder)=>{
        builder.
        addCase(fetchProduct.pending  , (state)=>{
            state.loading = true,
            state.error = null
        })
        .addCase(fetchProduct.fulfilled , (state , action)=> {
            state.loading = false,
            state.products = action.payload,
            state.error = null
        })
        .addCase(fetchProduct.rejected , (state , action)=>{
            state.loading = false,
            state.error = action.payload 
            })

    }})

export default products.reducer ;


