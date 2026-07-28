import { useState } from "react";
import api from "./services/api";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";

function App() {

    const [cartItems, setCartItems] = useState([]);

    const addToCart = (item) => {

        setCartItems((previousCart) => {

            const existingItem = previousCart.find(
                (cartItem) => cartItem.id === item.id
            );

            if (existingItem) {

                return previousCart.map((cartItem) =>
                    cartItem.id === item.id
                        ? {
                              ...cartItem,
                              quantity: cartItem.quantity + 1
                          }
                        : cartItem
                );

            }

            return [
                ...previousCart,
                {
                    ...item,
                    quantity: 1
                }
            ];

        });

    };

    const increaseQuantity = (id) => {

        setCartItems((previousCart) =>
            previousCart.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          quantity: item.quantity + 1
                      }
                    : item
            )
        );

    };

    const decreaseQuantity = (id) => {

        setCartItems((previousCart) =>
            previousCart
                .map((item) =>
                    item.id === id
                        ? {
                              ...item,
                              quantity: item.quantity - 1
                          }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );

    };

    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Convert MySQL DECIMAL string to Number
    const subtotal = cartItems.reduce(
        (total, item) => total + Number(item.price) * item.quantity,
        0
    );

    const deliveryFee = cartItems.length > 0 ? 50 : 0;

    const grandTotal = subtotal + deliveryFee;

    const checkout = async () => {

        if (cartItems.length === 0) {

            alert("Your cart is empty.");
            return;

        }

        try {

            await api.post("/orders", {

                totalAmount: grandTotal,

                cartItems: cartItems.map(item => ({
                    ...item,
                    price: Number(item.price)
                }))

            });

            alert("🎉 Order Placed Successfully!");

            setCartItems([]);

        } catch (error) {

            console.error(error);

            alert("Failed to place order.");

        }

    };

    return (
        <>
            <Navbar cartCount={totalItems} />

            <Hero />

            <Menu addToCart={addToCart} />

            <Cart
                cartItems={cartItems}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                subtotal={subtotal}
                deliveryFee={deliveryFee}
                grandTotal={grandTotal}
                checkout={checkout}
            />
        </>
    );

}

export default App;