
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  selectFilteredProducts,
  selectAllProducts
} from "../features/products/productSlice";

import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";

function Home() {
  const dispatch = useDispatch();

  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);
  const allProducts = useSelector(selectAllProducts);

  const [filters, setFilters] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("productFilters")) || {
      search: "",
      category: "All",
      sort: "default"
    };
  } catch {
    return {
      search: "",
      category: "All",
      sort: "default"
    };
  }
});

  const products = useSelector((state) =>
    selectFilteredProducts(state, filters)
  );

  const categories = [
    ...new Set(allProducts.map((product) => product.category))
  ];

  useEffect(() => {
  localStorage.setItem(
    "productFilters",
    JSON.stringify(filters)
  );
}, [filters]);
  return (
    <div className="home-page">
      <h1>Discover Our Products</h1>
      <p>Find your favourite products at great prices.</p>

      <ProductFilters
        filters={filters}
        setFilters={setFilters}
        categories={categories}
      />

      {status === "loading" && <h3>Loading products...</h3>}

      {status === "failed" && (
        <div>
          <p>Error: {String(error)}</p>
          <button onClick={() => dispatch(fetchProducts())}>
            Try Again
          </button>
        </div>
      )}

      {status === "succeeded" && products.length === 0 && (
        <h3>No products found.</h3>
      )}

      {status === "succeeded" && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
