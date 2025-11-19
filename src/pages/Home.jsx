import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

import {
  fetchProducts,
  fetchCategories,
  selectAllProducts,
  selectProductsStatus,
  selectProductsError,
  selectCategories,
} from "../store/productSlice";

import "../App.css";

function Home() {
  const dispatch = useDispatch();

  // Global state from Redux
  const products = useSelector(selectAllProducts);
  const productsStatus = useSelector(selectProductsStatus); // "idle" | "loading" | "succeeded" | "failed"
  const productsError = useSelector(selectProductsError);
  const categories = useSelector(selectCategories); // ["electronics", "jewelery", ...]

  // Local UI state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Fetch products + categories once (with simple "idle" caching)
  useEffect(() => {
    if (productsStatus === "idle") {
      dispatch(fetchProducts());
      dispatch(fetchCategories());
    }
  }, [dispatch, productsStatus]);

  // Filtered products based on search + category
  const filteredProducts = useMemo(() => {
    let list = products || [];

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(term));
    }

    return list;
  }, [products, searchTerm, selectedCategory]);

  const showLoading = productsStatus === "loading";
  const showError = productsStatus === "failed";

  return (
    <div className="page">
      {/* Header + filters */}
      <header className="page-header">
        <h1 className="page-title">Products</h1>

        <div className="home-filters">
          <input
            type="text"
            className="home-search"
            placeholder="Search by title…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="home-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Content */}
      <section className="card">
        {showLoading && (
          <div className="home-center">
            <Loader />
          </div>
        )}

        {showError && (
          <div className="home-center">
            <p className="text-muted">
              Something went wrong while loading products.
              <br />
              {productsError && <small>{productsError}</small>}
            </p>
          </div>
        )}

        {!showLoading && !showError && filteredProducts.length === 0 && (
          <div className="home-center">
            <p className="text-muted">
              No products found. Try a different search or category.
            </p>
          </div>
        )}

        {!showLoading && !showError && filteredProducts.length > 0 && (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
