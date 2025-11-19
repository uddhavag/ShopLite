import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import QuantitySelector from "../components/QuantitySelector";
import { formatPrice } from "../utils/formatPrice";

import {
  fetchProducts,
  selectAllProducts,
  selectProductsStatus,
  selectProductsError,
} from "../store/productSlice";
import { addToCart } from "../store/cartSlice";

import "../App.css";

function ProductDetail() {
  const { id } = useParams();
  const productId = Number(id);

  const dispatch = useDispatch();

  const products = useSelector(selectAllProducts);
  const productsStatus = useSelector(selectProductsStatus);
  const productsError = useSelector(selectProductsError);

  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState("");

  // Ensure products are loaded (handles direct access via URL)
  useEffect(() => {
    if (productsStatus === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, productsStatus]);

  const product = products.find((p) => p.id === productId);

  const isLoading = productsStatus === "loading";
  const isError = productsStatus === "failed";

  const handleAddToCart = () => {
    if (!product) return;

    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price, // keep USD in state, convert only when displaying
        image: product.image,
        quantity,
      })
    );

    setAddedMessage("Added to cart");
    setTimeout(() => setAddedMessage(""), 2000);
  };

  if (isLoading && !product) {
    return (
      <div className="page">
        <section className="card">
          <Loader message="Loading product..." />
        </section>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="page">
        <section className="card">
          <p className="text-muted">
            Failed to load product details.
            <br />
            {productsError && <small>{productsError}</small>}
          </p>
        </section>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page">
        <section className="card">
          <p>Product not found.</p>
          <Link to="/" className="btn btn-outline mt-md">
            Back to products
          </Link>
        </section>
      </div>
    );
  }

  const { image, title, description, price, rating, category } = product;

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Product Detail</h1>
        <Link to="/" className="btn btn-outline">
          Back to products
        </Link>
      </header>

      <section className="card product-detail">
        <div className="product-detail-image">
          <img src={image} alt={title} />
        </div>

        <div className="product-detail-info">
          <h2 className="product-detail-title">{title}</h2>

          {category && (
            <p className="product-detail-category">
              Category: <span>{category}</span>
            </p>
          )}

          <div className="product-detail-rating">
            <span>
              Rating: {rating?.rate ?? "N/A"} / 5
              {rating?.count ? ` (${rating.count} reviews)` : ""}
            </span>
          </div>

          {/* ✅ Same Rupee conversion + formatting as everywhere else */}
          <p className="product-detail-price">{formatPrice(price)}</p>

          <p className="product-detail-description">{description}</p>

          <div className="product-detail-actions">
            <QuantitySelector
              value={quantity}
              onChange={setQuantity}
              min={1}
              max={5}
              label="Quantity"
            />

            <button className="btn btn-primary" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>

          {addedMessage && (
            <p className="product-detail-added text-muted mt-sm">
              {addedMessage}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;
