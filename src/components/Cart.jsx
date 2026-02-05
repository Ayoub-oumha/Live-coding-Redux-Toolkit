import React from 'react'
import {  useCart } from '../context/CartContext';

const Cart = () => {
  const {items, count , deleteCart, decrement} = useCart();

  return (
    <div>
      <h3>
        {count}
      </h3>
        <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-100 whitespace-nowrap">
          <tr>
            <th class="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
              title
            </th>
            <th class="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
              price
            </th>
            <th class="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
              quantity
            </th>
            <th class="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
              total
            </th>
            <th class="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>

        <tbody class="bg-white divide-y divide-gray-200 whitespace-nowrap">
          {items.map((item) => (
            
         <tr key= {item.id}>
            <td class="px-4 py-4 text-sm text-slate-900 font-medium">
              {item.title}
            </td>
            <td class="px-4 py-4 text-sm text-slate-600 font-medium">
              {item.price}
            </td>
            <td class="px-4 py-4 text-sm text-slate-600 font-medium">
              {item.quantity}
            </td>
            <td class="px-4 py-4 text-sm text-slate-600 font-medium">
              {item.total}
            </td>
            <td class="px-4 py-4 text-sm">
              <button class="cursor-pointer text-blue-600 font-medium mr-4" >Increment</button>
              <button class="cursor-pointer text-green-600 font-medium"onClick={() => decrement(item)} >Decrement</button>
              <button class="cursor-pointer text-red-600 font-medium" onClick={() => deleteCart(item)} >Delete</button>
            </td>
          </tr>
          )) }

        </tbody>
      </table>
    </div>
    </div>
  )
}

export default Cart