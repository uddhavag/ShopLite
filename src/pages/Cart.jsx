import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";

import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
} from "../store/cartSlice";
import { formatPrice } from "../utils/formatPrice";

import "../App.css";

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };

  const handleIncrease = (item) => {
    const next = item.quantity + 1;
    if (next <= 10) {
      dispatch(updateQuantity({ id: item.id, quantity: next }));
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="page">
        <header className="page-header">
          <h1 className="page-title">Cart</h1>
        </header>
        <section className="card empty-cart">
          <p className="text-muted">Your cart is empty.</p>
          <Link to="/" className="btn btn-primary mt-md">
          Continue shopping
          </Link>
          </section>

      </div>
    );
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Cart</h1>
        <Link to="/" className="btn btn-outline">
          Continue shopping
        </Link>
      </header>

      <section className="card cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-left">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-item-info">
                  <h3 className="cart-item-title">{item.title}</h3>
                  <p className="cart-item-price">
                    Unit price: {formatPrice(item.price)}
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

              <div className="cart-item-right">
                <div className="cart-item-subtotal">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="cart-summary-row">
            <span>Items ({items.length})</span>
            <span>{formatPrice(total)}</span>
          </div>

          <div className="cart-summary-row cart-summary-total">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>

          <button
            className="btn btn-primary cart-summary-btn"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </section>
    </div>
  );
}

export default Cart;
