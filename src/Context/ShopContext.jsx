import React ,{createContext} from "react";
import all_products from "../Components/Assets/all_products";
export const ShopContext = React.createContext(null);
 const getDefaultCart = () =>{
        let cart = {};
        for(let i=0;i<=all_products.length+1;i++){
            cart[i]=0;
        }
        return cart;
    }
const ShopContextProvider = (props)=>{
    const [cartItems,setCartItems] = React.useState(getDefaultCart());
    const addToCart = (itemId) =>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}));
        console.log(cartItems);
    }
     const removeToCart = (itemId) =>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}));
    }
    const getTotalCartAmount = () =>{
        let totalAmount = 0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                let itemInfo = all_products.find((product)=> product.id === Number(item));
                totalAmount += cartItems[item] * itemInfo.newPrice;
            }
        }
        return totalAmount;
    }
    const getTotalCartItems = () =>{
        let totalItems = 0; 
        for(const item in cartItems){
            if(cartItems[item]>0){
                totalItems += cartItems[item];
            }
        }
        return totalItems;
    }
     const ContextValue = {getTotalCartItems,getTotalCartAmount,all_products,cartItems,addToCart,removeToCart};
    return(
        <ShopContext.Provider value={ContextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider;