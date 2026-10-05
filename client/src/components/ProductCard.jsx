import react from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function ProductCard({ product }) {

    const dispatch = useDispatch();

    const handleAddToCart = () => {
        console.log("Adding product:", product);
        dispatch(addToCart(product));
    };  
    return (
        <div className="product-card">

            <img 
               src={product.image}
               alt={product.name}
               />
            
            <div className="product-info">

                <h3>{product.name}</h3>

                <p>
                    {product.description}
                </p>

                <p>
                    <strong>${product.price}</strong>
                </p>

                <p>
                    category : {product.category}
                </p>

                <p>
                    stock: {product.stock}
                </p>

                <button onClick={handleAddToCart}>
                  Add to Cart    
                </button>
            </div>
        </div>
    );
} 

export default ProductCard;