import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

import {
  selectCartItems,
  selectCartTotal,
  clearCart,
  updateQuantity,
  removeFromCart,
} from "../store/cartSlice";
import { formatPrice } from "../utils/formatPrice";

import "../App.css";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal); // still stored in USD

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="page">
        <header className="page-header">
          <h1 className="page-title">Checkout</h1>
        </header>

        <section className="card empty-cart">
          <p className="text-muted">Your cart is empty.</p>
          <Link to="/" className="btn btn-primary mt-md">
          Back to products
          </Link>
          </section>

      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required.";
    } else if (form.address.trim().length < 10) {
      newErrors.address = "Address should be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      dispatch(clearCart());
      setSubmitting(false);
      navigate("/checkout/success", {
        state: {
          name: form.name,
          total, // still USD, will be formatted in success page
        },
      });
    }, 500);
  };

  // quantity handlers for the Nike-style pill
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      // when quantity is 1, show bin icon and remove item
      dispatch(removeFromCart(item.id));
    }
  };

  const handleIncrease = (item) => {
    const next = item.quantity + 1;
    if (next <= 10) {
      dispatch(updateQuantity({ id: item.id, quantity: next }));
    }
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Checkout</h1>
        <Link to="/cart" className="btn btn-outline">
          Back to cart
        </Link>
      </header>

      <section className="card checkout-layout">
        {/* Order summary */}
        <aside className="checkout-summary">
          <h2>Order Summary</h2>

          <div className="checkout-items">
            {items.map((item) => (
              <div key={item.id} className="checkout-item">
                <div className="checkout-item-main">
                  {/* Item image */}
                  <div className="checkout-item-thumb">
                    <img src={item.image} alt={item.title} />
                  </div>

                  {/* Details + quantity pill */}
                  <div className="checkout-item-info">
                    <p className="checkout-item-title">{item.title}</p>
                    <p className="text-muted">
                      Qty: {item.quantity} × {formatPrice(item.price)}
                    </p>

                    <div className="checkout-qty">
                      <button
                        type="button"
                        className="checkout-qty-btn"
                        onClick={() => handleDecrease(item)}
                      >
                        {item.quantity === 1 ? (
                          <FaTrash size={14} />
                        ) : (
                          <FaMinus size={12} />
                        )}
                      </button>

                      <span className="checkout-qty-value">{item.quantity}</span>

                      <button
                        type="button"
                        className="checkout-qty-btn"
                        onClick={() => handleIncrease(item)}
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Subtotal on the right */}
                <div className="checkout-item-subtotal">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>

        {/* Checkout form */}
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <h2>Shipping Details</h2>

          <div className="form-group">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="form-error">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="address">Shipping address</label>
            <textarea
              id="address"
              name="address"
              rows={4}
              value={form.address}
              onChange={handleChange}
              className={errors.address ? "input-error" : ""}
            />
            {errors.address && <p className="form-error">{errors.address}</p>}
          </div>

          <button
            type="submit"
            className="btn btn-primary checkout-submit"
            disabled={submitting}
          >
            {submitting ? "Placing order..." : "Place Order"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Checkout;
