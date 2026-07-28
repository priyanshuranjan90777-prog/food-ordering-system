import { useEffect, useState } from "react";
import api from "../services/api";
import FoodCard from "../components/FoodCard";
import "./Menu.css";

function Menu({ addToCart }) {

    const [menuItems, setMenuItems] = useState([]);

    useEffect(() => {

        api.get("/menu")
            .then((response) => {
                setMenuItems(response.data);
            })
            .catch((error) => {
                console.error(error);
            });

    }, []);

    return (

        <section className="menu-section">

            <h1>Our Menu</h1>

            <div className="menu-grid">

                {menuItems.map((item) => (

                    <FoodCard
                        key={item.id}
                        item={item}
                        addToCart={addToCart}
                    />

                ))}

            </div>

        </section>

    );

}

export default Menu;