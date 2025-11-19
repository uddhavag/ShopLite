import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { formatPrice } from "../utils/formatPrice";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { id, image, title, price, rating } = product;

  return (
    <Link to={`/product/${id}`} className="product-card-link">
      <div className="product-card">
        <div className="product-img-wrapper">
          <img src={image} alt={title} className="product-img" />
        </div>

        <div className="product-info">
          <h3 className="product-title">{title}</h3>

          <div className="product-row">
            <span className="product-price">{formatPrice(price)}</span>

            <span className="product-rating">
              <FaStar size={13} color="#facc15" />
              {rating?.rate ?? "N/A"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;
