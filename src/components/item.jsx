import React, { useContext } from "react";
import { CartContext } from "../context/Cart";

function Item(props) {
    const cart = useContext(CartContext);
     console.log("cart", cart)
    const addToCart = () => {
        cart.setItems([...cart.items, { name: props.name, price: props.price }]);
    };

    return (
        <div className="item-card">
            <h4>{props.name}</h4>
            <p>${props.price}</p>
            <button onClick={addToCart}>Add to Cart</button>
        </div>
    );
}

export default Item;
