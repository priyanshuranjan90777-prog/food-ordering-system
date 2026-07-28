import "./FoodCard.css";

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

function FoodCard({ item, addToCart }) {
    return (
        <div className="food-card">

            <img
                src={foodImages[item.name]}
                alt={item.name}
                className="food-image"
            />

            <h2>{item.name}</h2>

            <p>{item.description}</p>

            <h3>₹ {item.price}</h3>

            <button onClick={() => addToCart(item)}>
                Add to Cart
            </button>

        </div>
    );
}

export default FoodCard;