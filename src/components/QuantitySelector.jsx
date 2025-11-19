import "./QuantitySelector.css";
import { FaPlus, FaMinus } from "react-icons/fa";

function QuantitySelector({ value, onChange, min = 1, max = 10 }) {
  const handleDecrease = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrease = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className="qty-container">
      <button className="qty-btn" onClick={handleDecrease}>
        <FaMinus size={12} />
      </button>

      <span className="qty-value">{value}</span>

      <button className="qty-btn" onClick={handleIncrease}>
        <FaPlus size={12} />
      </button>
    </div>
  );
}

export default QuantitySelector;
