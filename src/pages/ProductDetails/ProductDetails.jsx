import { useParams } from "react-router-dom";

import Products from "../Products/Products";
import { useCart } from "../../context/CartContext"; 

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  return (
    <div className="details-container">
      <img
        src={product.image}
        alt={product.name}
      />

      <div>
        <h1>{product.name}</h1>

        <h2>₹{product.price}</h2>

        <p>{product.description}</p>

        <button
          onClick={() =>
            addToCart(product)
          }
        >
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;