    
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout () {
    const navigate = useNavigate();

    const { items } = useSelector(
        (state) => state.cart 
    );

    const { user } = useSelector(
        (state) => state.auth
    );

    const subTotal = items.reduce(
        (total, item) => 
            total + item.price * item.quantity,
        0
    );

    const handlePlaceOrder = () => {
        alert("Order  Placedd Successfully");   
    };

    if(items.length === 0) {
        return (
            <div className="checkout-page">
                <h1>Checkout</h1>

                <p>
                    Your Cart Is Empty
                </p>

                <button 
                onClick={() => navigate("/")} >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            <div className="checkout-container">
                <div className="customer-section">
                    <h2>Customer Information</h2>

                    <div className="checkout-field">
                        <label>Name</label>

                        <input
                         type="text"
                         value={user?.name || ""}
                         readOnly
                         />
                    </div>

                    <div className="checkout-field">
                        <label>Email</label>

                        <input
                        type="email"
                        value={user?.email || ""}
                        readOnly
                        />
                    </div>

                    <h2>Delivery Adddress</h2>
                    <div className="checkout-field">
                        <label>Address</label>

                        <textarea 
                        placeholder="Enter your delivery address"
                        rows="4"
                        />
                    </div>
                    <div className="checkout-row">
                        <div className="checkout-field">
                            <label>City</label>

                            <input 
                            type="text"
                            placeholder="Enter city"
                            />
                        </div>

                        <div className="checkout-field">
                            <label>Pinocode</label>

                            <input
                            type="text"
                            placeholder="Enter Pincode"
                            />
                        </div>

                    </div>
                </div>
                <div className="checkout-summary">
                    <h2>Order Summary</h2>

                    {items.map((item) => (
                        <div 
                        className="checkout-item"
                        key={item._id}
                        >
                            <img 
                              src={item.image}
                              alt={item.name}
                              />
                            
                            <div>
                                <h3>{item.name}</h3>

                                <p>
                                    ${item.price} x {item.quantity}
                                </p>

                                <strong>
                                    ${item.price * item.quantity}
                                </strong>
                            </div>
                        </div>
                    ))}

                    <hr />

                    <div className="checkout-total">
                        <span>subtotal</span>
                        <span>${subTotal}</span>
                    </div>

                    <div className="checkout-total">
                        <span>Delivery</span>
                        <span>Free</span>
                    </div>

                    <hr />

                    <div className="checkout-grand-total">
                        <span>Grand Total</span>
                        <span>₹{subTotal}</span>
                    </div>

                    <button
                        className="place-order-button"
                        onClick={handlePlaceOrder}
                    >
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Checkout;