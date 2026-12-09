import { createContext, useState, useEffect } from "react";

//create the context
export const CartContext = createContext();

//create the provider
export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        try {
            const savedCart = localStorage.getItem('shopsphere_cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.log('Error loading cart: ', error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('shopsphere_cart', JSON.stringify(cart));
    }, [cart]);

    //Add a product to the cart
    const addToCart = (product) => {
        const existingProduct = cart.find(
            (item) => item._id === product._id
        );

        if(existingProduct) {
            if (existingProduct.quantity >= product.stock) {
                alert("Sorry! No more stock available.");
                return;
            }

            setCart(
                cart.map((item) => 
                   item._id === product._id
                     ? {...item, quantity: item.quantity+1}
                     : item
                )
            );
        } else {
            if(product.stock <= 0) {
                alert("Sorry! This product is out of stock.");
                return;
            }
            setCart([...cart, {...product, quantity:1 }]);
        }
    };

    return (
        <CartContext.Provider value={{cart, setCart, addToCart}}>
            {children}
        </CartContext.Provider>
    );
}