import { Link, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { formatPrice } from "../utils/formatPrice";
import "../App.css";

function OrderSuccess() {
  const location = useLocation();
  const name = location.state?.name || "Customer";
  const total = location.state?.total || 0;

  return (
    <div className="page">
      <section className="card success-box">

        {/* Professional Tick Icon */}
        <FaCheckCircle 
          size={60} 
          color="#22c55e" 
          style={{ marginBottom: "1rem" }} 
        />

        <h1 className="success-title">Order Confirmed</h1>

        <p className="success-message">
          Thank you, <strong>{name}</strong>.<br />
          Your order of <strong>{formatPrice(total)}</strong> has been successfully placed.
        </p>

        <Link to="/" className="btn btn-primary mt-md">
          Continue Shopping
        </Link>
      </section>
    </div>
  );
}

export default OrderSuccess;
