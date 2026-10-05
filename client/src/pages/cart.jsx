import react from "react";
import "./Cart.css";

import { useDispatch,useSelector } from "react-redux";

import { useNavigate } from "react-router-dom";

import { 
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity
 } from "../redux/cartSlice";

function Cart() {
    const dispatch = useDispatch();

    const { items } = useSelector(
        (state) => state.cart
    );

    const subTotal = items.reduce(
        (total, item) => 
            total + item.price * item.quantity,
        0
    ); 
    
    const navigate = useNavigate();

    return (
        <div className="cart-page">
            <h1>Shopping Cart</h1>

            {items.length === 0 ? (
                <p>Your Cart is Empty</p>
            ) : (
                <div>
                    {items.map((item) => (
                        <div 
                        className="cart-item"
                        key={item._id}>

                            <img
                            src={item.image}
                            alt={item.name}
                            />

                            <div>
                                <h2>{item.name}</h2>

                                <p>
                                    price: ${item.price}
                                </p>

                                <div className="quantity-control">

    <button
        onClick={() =>
            dispatch(decreaseQuantity(item._id))
        }
    >
        −
    </button>

    <span>{item.quantity}</span>

    <button
        onClick={() =>
            dispatch(increaseQuantity(item._id))
        }
    >
        +
    </button>

</div>

                                <p>
                                    Total: ${item.price * item.quantity}
                                </p>

                                <button onClick = {()=> 
                                    dispatch(
                                        removeFromCart(
                                            item._id
                                        )
                                    )
                                } > Remove </button>
                                </div>

                                </div>

                    )) }

                    <div className="cart-summary">
                        <h2>Cart Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>${subTotal}</span>
                        </div>  

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span>Free</span>
                        </div>

                        <hr />

                        <div className="summary-total">
                            <span>Grand TOtal</span>
                            <span>${subTotal}</span>
                        </div>

                        <button className="checkout-button" 
                            onClick={() => navigate("/checkout")} >
                                Proceed to Checkout 
                                </button>
                    </div>

                    <button onClick={() => dispatch(clearCart())} 
                    className="clear-cart-button" >
                    </button>
                </div>
            ) }
        </div>
    );
}

export default Cart;