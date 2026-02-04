import React, { useEffect } from 'react'
import {  useSelector , useDispatch } from 'react-redux'
import { fetchProduct } from '../store/slices/features/products/productsSlice';
import { addToCart } from '../store/slices/features/cart/cartSlice';

const Product = () => {
    const {products , loading , error} = useSelector(state => state.products) ;
    console.log(products)
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(fetchProduct()) ;
    } , [dispatch])


  return (
     <div>
      {products.map((product) => ( 
        <>
        <p>{product.title}</p>
        <button onClick={()=> dispatch(addToCart(product))}>Add To Cart</button>
        </>
        
      ))}
    </div>)
}

export default Product