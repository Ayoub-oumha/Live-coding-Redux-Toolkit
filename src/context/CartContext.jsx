import { createContext, useContext, useState } from "react";

 const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [items , setItems] = useState([]);
    const [count , setCount] = useState(0);

    const deleteCart = (product) => {
        
        const newItems =  items.filter((item) => item.id != product.id);
        setItems(newItems);
        setCount(count - product.quantity);

    }

    const decrement = (product) => {

        if(product.quantity == 1){
            deleteCart(product);
            return
        }
        const currentProduct = items.find((item)=> product.id == item.id);
        currentProduct.total -= currentProduct.price
        currentProduct.quantity -= 1

        setCount(count - 1)

        

    }

    const addToCart = (product) => {
        
        const currentProduct = items.find((item)=> product.id == item.id);

        if(currentProduct){
            currentProduct.quantity +=1 
            currentProduct.total += currentProduct.price 
        }else {
             const {title , price, id} = product;    
            setItems([...items , {
                id ,
                title,
                price,
                quantity : 1,
                total : price
            }]);
        }
        setCount(count + 1);

    }

    
       return (
        <CartContext.Provider value={{items , count, addToCart, deleteCart,decrement}  }   >
                {children}
        </CartContext.Provider>
    
       )
    }

export const useCart = () => {
    return useContext(CartContext);
}




