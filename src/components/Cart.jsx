import React from 'react'
import { useSelector } from 'react-redux';

const Cart = () => {
    const countProduct = useSelector(state => state.cart.count) ;
  return (
    <div>{countProduct}</div>
  )
}

export default Cart