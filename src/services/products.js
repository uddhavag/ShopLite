import { apiGet } from "./api";

/**
 * Get all products.
 * GET /products
 */
export function getProducts() {
  return apiGet("/products");
}

/**
 * Get a single product by id.
 * GET /products/:id
 */
export function getProductById(id) {
  return apiGet(`/products/${id}`);
}

/**
 * Get all product categories.
 * GET /products/categories
 */
export function getCategories() {
  return apiGet("/products/categories");
}
