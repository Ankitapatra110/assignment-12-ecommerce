
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-link"
      >
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-info">
          <span>{product.category}</span>

          <h3>{product.title}</h3>

          <p>
            ⭐ {product.rating?.rate || "N/A"}
            {product.rating?.count ? ` (${product.rating.count})` : ""}
          </p>

          <h2>₹{(product.price * 85).toFixed(2)}</h2>
        </div>
      </Link>

      <button
        onClick={() => dispatch(addToCart(product))}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
