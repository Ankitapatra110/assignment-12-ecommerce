
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  selectFilteredProducts,
  selectAllProducts
} from "../features/products/productSlice";

import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";

const getDefaultFilters = () => ({
  search: "",
  category: "All",
  sort: "default"
});

function Home() {
  const dispatch = useDispatch();

  const status = useSelector((state) => state.products.status);
  const error = useSelector((state) => state.products.error);
  const allProducts = useSelector(selectAllProducts);
  const filtersChangedByUser = useRef(false);

  const [filters, setFilters] = useState(() => {
    try {
      const savedFilters = JSON.parse(
        localStorage.getItem("productFilters")
      );

      if (
        !savedFilters ||
        typeof savedFilters !== "object" ||
        Array.isArray(savedFilters)
      ) {
        return getDefaultFilters();
      }

      const defaultFilters = getDefaultFilters();
      return {
        search: typeof savedFilters.search === "string"
          ? savedFilters.search
          : defaultFilters.search,
        category: typeof savedFilters.category === "string"
          ? savedFilters.category
          : defaultFilters.category,
        sort: typeof savedFilters.sort === "string"
          ? savedFilters.sort
          : defaultFilters.sort
      };
    } catch {
      return getDefaultFilters();
    }
  });

  const products = useSelector((state) =>
    selectFilteredProducts(state, filters)
  );

  const handleFiltersChange = (nextFilters) => {
    filtersChangedByUser.current = true;
    setFilters(nextFilters);
  };

  const categories = [
    ...new Set(allProducts.map((product) => product.category))
  ];

  useEffect(() => {
    if (
      status === "succeeded" &&
      allProducts.length > 0 &&
      products.length === 0 &&
      !filtersChangedByUser.current
    ) {
      setFilters((currentFilters) => ({
        ...currentFilters,
        search: "",
        category: "All"
      }));
    }
  }, [status, allProducts.length, products.length]);

  useEffect(() => {
    localStorage.setItem(
      "productFilters",
      JSON.stringify(filters)
    );
  }, [filters]);

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="home-eyebrow">THE EVERYDAY EDIT</span>
          <h1>Good finds.<br />Better everyday.</h1>
          <p>Explore thoughtful picks in clothing, jewelry, and tech—at prices worth smiling about.</p>
          <a href="#collection" className="hero-link">
            Explore the collection <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit">
            <span>SE</span>
          </div>
          <span className="hero-art-caption">DISCOVER · CHOOSE · ENJOY</span>
        </div>
      </section>

      <section className="collection-section" id="collection">
        <div className="collection-heading">
          <div>
            <span className="section-eyebrow">A LITTLE SOMETHING FOR EVERYONE</span>
            <h2>Shop the collection</h2>
          </div>
          <span className="product-count">
            {products.length} {products.length === 1 ? "item" : "items"}
          </span>
        </div>

        <ProductFilters
          filters={filters}
          setFilters={handleFiltersChange}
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
      </section>
    </div>
  );
}

export default Home;
