import React, { useState, useEffect } from "react";
import productsData from "../data/products.json";
import "../styles/Productlist.css";
import AddEditProduct from "./AddEditProduct";
import "../styles/AddEditProduct.css";
import Header from "./Header";
import Footer from "./Footer";
import mouseImg from "../assets/mouse.jpg";
import headphonesImg from "../assets/headphones.jpg";
import chairImg from "../assets/chair.jpg";
import coffeeMugImg from "../assets/coffee mug.jpg";
import matImg from "../assets/mat.avif";
import lapstandImg from "../assets/lapstand.jpg";
import bottleImg from "../assets/bottle.avif";
import smartwatchImg from "../assets/Smartwatch.png";
import ProductDetails from "./ProductDetails";

export default function Productlist() {
  const [view, setView] = useState("grid"); // "grid" or "list"
  const [products, setProducts] = useState(() => {
    try {
      const raw = localStorage.getItem("products");
      return raw ? JSON.parse(raw) : productsData;
    } catch (e) {
      return productsData;
    }
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

  // search + debounce
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 500); // 500ms debounce
    return () => clearTimeout(t);
  }, [query]);

  const filtered = products.filter(p =>
    debouncedQuery === "" ? true : p.name.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  // pagination
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paged = filtered.slice(startIdx, startIdx + itemsPerPage);

  // reset to page 1 when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedQuery]);

  // persist products to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("products", JSON.stringify(products));
    } catch (e) {
      // ignore write errors
    }
  }, [products]);

  function openAdd() {
    setEditing(null);
    setIsFormOpen(true);
  }

  function openEdit(p) {
    setEditing(p);
    setIsFormOpen(true);
  }

  function closeForm() {
    setEditing(null);
    setIsFormOpen(false);
  }

  function handleSave(payload) {
    // payload: product object. If has id -> update, else create new id
    if (payload.id) {
      setProducts(prev => prev.map(x => (x.id === payload.id ? { ...x, ...payload } : x)));
    } else {
      const nextId = Math.max(0, ...products.map(p => p.id)) + 1;
      setProducts(prev => [{ ...payload, id: nextId }, ...prev]);
    }
    closeForm();
  }

  function getProductImage(p) {
    if (!p || !p.name) return null;
    const name = p.name.toLowerCase();
    if (name.includes("mouse")) return mouseImg;
    if (name.includes("headphone") || name.includes("headphones")) return headphonesImg;
    if (name.includes("chair")) return chairImg;
    if (name.includes("coffee") || name.includes("mug")) return coffeeMugImg;
    if (name.includes("yoga") || name.includes("mat")) return matImg;
    if (name.includes("laptop") || name.includes("lap") || name.includes("stand")) return lapstandImg;
    if (name.includes("bottle") || name.includes("water")) return bottleImg;
    if (name.includes("smartwatch") || name.includes("smart watch") || name.includes("watch")) return smartwatchImg;
    return null;
  }

  // view dialog state
  const [viewingProduct, setViewingProduct] = useState(null);

  function openView(p) {
    setViewingProduct(p);
  }

  function closeView() {
    setViewingProduct(null);
  }

  return (
    <>
      <Header view={view} setView={setView} onAddProduct={openAdd} />
      <div className="product-list">
        <div className="pl-search-wrap">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products by name..."
            className="pl-search-input"
            aria-label="Search products"
          />
          <div className="pl-count">{filtered.length} products • Page {currentPage} of {totalPages || 1}</div>
        </div>

      {view === "list" ? (
        <div className="pl-table-wrap">
          <table className="pl-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Description</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {paged.map(p => (
                <tr key={p.id} className={!p.isActive ? "inactive" : ""}>
                  <td className="pl-product-cell">
                    <img
                      src={getProductImage(p) || `https://via.placeholder.com/64x64.png?text=${encodeURIComponent(p.name)}`}
                      alt={p.name}
                      className="pl-thumb"
                    />
                    <div className="pl-product-info">
                      <div className="pl-name">{p.name}</div>
                      <div className="pl-tags">{p.tags?.slice(0,3).join(", ")}</div>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td>{currency.format(p.price)}</td>
                  <td className="pl-desc">{p.description}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button className="pl-btn" onClick={() => openEdit(p)}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="pl-grid">
          {paged.map(p => (
            <div key={p.id} className={`pl-card ${!p.isActive ? "inactive" : ""}`}>
                <div className="pl-card-image">
                <img
                  src={getProductImage(p) || `https://via.placeholder.com/300x140.png?text=${encodeURIComponent(p.name)}`}
                  alt={p.name}
                />
              </div>
              <div className="pl-card-body">
                <div className="pl-card-name">{p.name}</div>
                <div className="pl-card-meta">{p.category} • Stock: {p.stock}</div>
                <div className="pl-price">{currency.format(p.price)}</div>
              </div>
              <div className="pl-card-actions">
                <button className="pl-btn" onClick={() => openEdit(p)}>Edit</button>
                <button className="pl-btn primary" onClick={() => openView(p)}>View</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pl-pagination">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="pl-btn"
          >
            ← 
          </button>
          <span className="pl-page-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="pl-btn"
          >
             →
          </button>
        </div>
      )}

      {isFormOpen && (
        <AddEditProduct
          product={editing}
          onCancel={closeForm}
          onSave={handleSave}
        />
      )}
      {viewingProduct && (
        <ProductDetails product={viewingProduct} onClose={closeView} getImage={getProductImage} />
      )}
      </div>
      <Footer />
    </>
  );
}