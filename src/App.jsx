import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />

        <main className="app-main">
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/checkout/success" element={<OrderSuccess />} />

              {/* 404 fallback */}
              <Route
                path="*"
                element={
                  <div className="page">
                    <section className="card">
                      <h2>Page not found</h2>
                      <p className="text-muted">
                        The page you are looking for does not exist.
                      </p>
                    </section>
                  </div>
                }
              />
            </Routes>
          </div>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
