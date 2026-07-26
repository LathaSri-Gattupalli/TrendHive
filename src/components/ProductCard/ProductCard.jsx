import {
    FaHeart,
    FaStar
} from "react-icons/fa";

import "./ProductCard.css";

function ProductCard({ product }) {

    return (

        <div className="product-card">

            <FaHeart className="wishlist"/>

            <img
                src={product.image}
                alt={product.name}
            />

            <h3>
                {product.name}
            </h3>

            <div className="rating">

                <FaStar />

                <span>
                    {product.rating}
                </span>

            </div>

            <div className="price">

                <span className="new-price">
                    ₹{product.price}
                </span>

                <span className="old-price">
                    ₹{product.oldPrice}
                </span>

            </div>

            <p className="discount">
                {product.discount} OFF
            </p>

            <button className="cart-btn">
    Add to Cart
</button>

        </div>

    );
}

export default ProductCard;