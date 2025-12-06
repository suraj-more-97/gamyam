import React from "react";
import "../styles/ProductDetails.css";

export default function ProductDetails({ product, onClose, getImage }) {
  if (!product) return null;

  const img = (getImage && getImage(product)) || `https://via.placeholder.com/400x200.png?text=${encodeURIComponent(product.name)}`;

  return (
    <div
      className="pd-overlay"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        // Close when clicking outside the modal content (on overlay)
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="pd-modal">
        <header className="pd-header">
          <h3>{product.name}</h3>
          <button className="pd-close" onClick={onClose} aria-label="Close">×</button>
        </header>

        <div className="pd-body">
          <div className="pd-image-wrap">
            <img src={img} alt={product.name} />
          </div>
          <div className="pd-info">
            <p><strong>Price:</strong> {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(product.price)}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Active:</strong> {product.isActive ? "Yes" : "No"}</p>
            <p className="pd-desc"><strong>Description:</strong> {product.description}</p>
            {product.tags && product.tags.length > 0 && (
              <p><strong>Tags:</strong> {product.tags.join(", ")}</p>
            )}
            {product.createdAt && (
              <p><strong>Created:</strong> {new Date(product.createdAt).toLocaleString()}</p>
            )}
          </div>
        </div>

        <footer className="pd-footer">
          <button className="pl-btn" onClick={onClose}>Close</button>
        </footer>
      </div>
    </div>
  );
}
