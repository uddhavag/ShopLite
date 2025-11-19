const BASE_URL = "https://fakestoreapi.com";

/**
 * Simple GET helper for the Fake Store API.
 * Usage: apiGet("/products"), apiGet("/products/1")
 */
export async function apiGet(path) {
  const url = `${BASE_URL}${path}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }

  const data = await res.json();
  return data;
}
