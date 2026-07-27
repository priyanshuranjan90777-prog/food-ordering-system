import { useEffect, useState } from "react";
import api from "../services/api";

function Menu() {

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
        <div>

            <h2>Menu</h2>

            {menuItems.map((item) => (

                <div key={item.id}>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                    <h4>₹ {item.price}</h4>

                    <hr />

                </div>

            ))}

        </div>
    );
}

export default Menu;