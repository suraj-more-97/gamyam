import React, { useState, useEffect } from "react";

export default function AddEditProduct({ product = null, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    isActive: true,
    tags: []
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name || "",
        price: product.price ?? "",
        category: product.category || "",
        stock: product.stock ?? "",
        description: product.description || "",
        isActive: product.isActive ?? true,
        tags: product.tags || [],
        id: product.id
      });
    } else {
      setForm(f => ({ ...f, name: "", price: "", category: "", stock: "", description: "", isActive: true, tags: [] }));
    }
  }, [product]);

  function validate() {
    const e = {};
    if (!form.name || form.name.trim() === "") e.name = "Name is required";
    if (form.price === "" || Number.isNaN(Number(form.price))) e.price = "Price is required and must be a number";
    if (!form.category || form.category.trim() === "") e.category = "Category is required";
    // stock optional but if provided must be number
    if (form.stock !== "" && Number.isNaN(Number(form.stock))) e.stock = "Stock must be a number";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...form,
      price: Number(form.price),
      stock: form.stock === "" ? 0 : Number(form.stock),
      tags: Array.isArray(form.tags) ? form.tags : (form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : [])
    };
    onSave(payload);
  }

  function update(field, value) {
    setForm(f => ({ ...f, [field]: value }));
  }

  return (
    <div
      className="ae-overlay"
      onMouseDown={(e) => {
        // If the user clicked directly on the overlay (outside modal), cancel
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="ae-modal">
        <div className="ae-header">
          <h3>{product ? "Edit Product" : "Add Product"}</h3>
        </div>
        <form className="ae-form" onSubmit={handleSubmit} noValidate>
          <label>
            Name *
            <input value={form.name} onChange={e => update("name", e.target.value)} />
            {errors.name && <div className="ae-error">{errors.name}</div>}
          </label>

          <label>
            Price (INR) *
            <input value={form.price} onChange={e => update("price", e.target.value)} />
            {errors.price && <div className="ae-error">{errors.price}</div>}
          </label>

          <label>
            Category *
            <input value={form.category} onChange={e => update("category", e.target.value)} />
            {errors.category && <div className="ae-error">{errors.category}</div>}
          </label>

          <label>
            Stock
            <input value={form.stock} onChange={e => update("stock", e.target.value)} />
            {errors.stock && <div className="ae-error">{errors.stock}</div>}
          </label>

          <label>
            Description
            <textarea value={form.description} onChange={e => update("description", e.target.value)} />
          </label>

          <label>
            Tags (comma separated)
            <input value={Array.isArray(form.tags) ? form.tags.join(", ") : form.tags} onChange={e => update("tags", e.target.value)} />
          </label>

          <div className="ae-actions">
            <button type="button" className="pl-btn" onClick={onCancel}>Cancel</button>
            <button type="submit" className="pl-btn primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}
