export function formatPrice(value, rate = 88) {
  if (typeof value !== "number" || isNaN(value)) return "₹0";

  // Convert USD → INR
  const inrValue = Math.round(value * rate);

  // Format with Indian commas and NO decimals
  return inrValue.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}
