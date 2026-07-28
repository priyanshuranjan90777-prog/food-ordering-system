import "./Cart.css";

import pizza from "../assets/images/pizza.jpg";
import burger from "../assets/images/burger.jpg";
import fries from "../assets/images/fries.jpg";
import coke from "../assets/images/coke.jpg";
import wrap from "../assets/images/wrap.jpg";

const foodImages = {
    "Margherita Pizza": pizza,
    "Veg Burger": burger,
    "French Fries": fries,
    "Coke": coke,
    "Paneer Wrap": wrap,
};

function Cart({
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    subtotal,
    deliveryFee,
    grandTotal,
    checkout
}) {

    return (

        <section className="cart-section">

            <h1>Your Cart</h1>

            {cartItems.length === 0 ? (

                <p className="empty-cart">
                    Your cart is empty.
                </p>

            ) : (

                <>
                    {cartItems.map((item) => (

                        <div className="cart-item" key={item.id}>

                            <img
                                src={foodImages[item.name]}
                                alt={item.name}
                                className="cart-image"
                            />

                            <div className="cart-details">

                                <h2>{item.name}</h2>

                                <p>{item.description}</p>

                                <h3>₹ {Number(item.price).toFixed(2)}</h3>

                                <div className="quantity-controls">

                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                    >
                                        +
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                    <hr />

                    <div className="cart-summary">

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹ {subtotal.toFixed(2)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery Fee</span>
                            <span>₹ {deliveryFee.toFixed(2)}</span>
                        </div>

                        <div className="summary-total">
                            <span>Grand Total</span>
                            <span>₹ {grandTotal.toFixed(2)}</span>
                        </div>

                        <button
                            className="checkout-btn"
                            onClick={checkout}
                        >
                            Place Order
                        </button>

                    </div>

                </>

            )}

        </section>

    );

}

export default Cart;