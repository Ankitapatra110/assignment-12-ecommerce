
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  selectProductById
} from "../features/products/productSlice";

import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();

  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  const status = useSelector(
    (state) => state.products.status
  );

  if (status === "loading") {
    return <h2>Loading product details...</h2>;
  }

  if (!product) {
    return (
      <div className="product-details">
        <h2>Product not found</h2>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <Link to="/">← Back to Products</Link>

      <div className="details-container">
        <img src={product.image} alt={product.title} />

        <div className="details-info">
          <span>{product.category}</span>

          <h1>{product.title}</h1>

          <p>
            ⭐ {product.rating?.rate || "N/A"}
            {product.rating?.count
              ? ` · ${product.rating.count} reviews`
              : ""}
          </p>

          <h2>₹{(product.price * 85).toFixed(2)}</h2>

          <p>{product.description}</p>
          <p>Product ID: {product.id}</p>

          <button
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
