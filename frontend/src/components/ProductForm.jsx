import React from "react";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const empty = { name: "", description: "", category: "Sea Fish", price: "", imageUrl: "", stockQuantity: "0" };

export default function ProductForm({ editing, onSave, onCancel, busy }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  useEffect(() => {
    setForm(editing ? {
      name: editing.name, description: editing.description, category: editing.category,
      price: String(editing.price), imageUrl: editing.imageUrl, stockQuantity: String(editing.stockQuantity)
    } : empty);
    setErrors({});
  }, [editing]);

  function change(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function submit(event) {
    event.preventDefault();
    const next = {};
    ["name", "description", "category", "imageUrl"].forEach((key) => {
      if (!form[key].trim()) next[key] = "This field is required";
    });
    if (!form.price || !Number.isFinite(Number(form.price)) || Number(form.price) <= 0) next.price = "Enter a price greater than zero";
    if (form.stockQuantity === "" || !Number.isInteger(Number(form.stockQuantity)) || Number(form.stockQuantity) < 0) next.stockQuantity = "Enter a whole number (0 or more)";
    if (form.imageUrl && !/^https?:\/\/.+/i.test(form.imageUrl)) next.imageUrl = "Enter a valid http/https URL";
    setErrors(next);
    if (!Object.keys(next).length) onSave({ ...form, price: Number(form.price), stockQuantity: Number(form.stockQuantity) });
  }

  return <form className="product-form" onSubmit={submit} noValidate>
    <div className="form-heading"><div><span className="eyebrow">PRODUCT DETAILS</span><h3>{editing ? "Edit product" : "Add a product"}</h3></div>
      <button type="button" className="icon-button" onClick={onCancel} aria-label="Close form"><X size={19}/></button>
    </div>
    <label>Product name<input name="name" value={form.name} onChange={change} placeholder="e.g. Fresh Seer Fish"/>{errors.name && <small className="field-error">{errors.name}</small>}</label>
    <label>Description<textarea name="description" value={form.description} onChange={change} rows="3" placeholder="Describe the product"/>{errors.description && <small className="field-error">{errors.description}</small>}</label>
    <div className="form-grid">
      <label>Category<select name="category" value={form.category} onChange={change}>
        {["Sea Fish", "Freshwater Fish", "Prawns", "Shellfish", "Premium"].map((item) => <option key={item}>{item}</option>)}
      </select>{errors.category && <small className="field-error">{errors.category}</small>}</label>
      <label>Price (₹ / kg)<input name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={change} placeholder="450"/>{errors.price && <small className="field-error">{errors.price}</small>}</label>
    </div>
    <label>Image URL<input name="imageUrl" value={form.imageUrl} onChange={change} placeholder="https://example.com/fish.jpg"/>{errors.imageUrl && <small className="field-error">{errors.imageUrl}</small>}</label>
    <label>Stock quantity<input name="stockQuantity" type="number" min="0" step="1" value={form.stockQuantity} onChange={change} placeholder="10"/>{errors.stockQuantity && <small className="field-error">{errors.stockQuantity}</small>}</label>
    <div className="form-actions"><button type="button" className="button button-light" onClick={onCancel}>Cancel</button><button className="button button-primary" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Add product"}</button></div>
  </form>;
}
