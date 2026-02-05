import React, { use, useEffect, useState } from 'react'
import ProduitCard from '../components/ProduitCard'

const ProduitList = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
              const data = await  fetch("https://dummyjson.com/products");
              const resp = await  data.json();
              console.log(resp.products);
              setProducts(resp.products);
              
              // console.log(products);
              
            }
            catch (error) {
              setError(error.message);
            }
        };
        fetchProducts();
      },[])
      ;




  return (
    <div class="bg-white p-4">
        <div class="mx-auto lg:max-w-7xl md:max-w-4xl sm:max-w-xl max-sm:max-w-sm">
          <h2 class="text-2xl sm:text-3xl font-semibold text-slate-900 mb-6 sm:mb-8">Premium Sneakers</h2>

  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-xl:gap-4 gap-6">
            
            {products.map((product) => (
              <ProduitCard key={product.id} product={product} />
            ))}
       
          </div>
       
        </div>
      </div>
  )
}

export default ProduitList