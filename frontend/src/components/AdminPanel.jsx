import React from "react";
import { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import ProductForm from "./ProductForm.jsx";

export default function AdminPanel({ products, onCreate, onUpdate, onDelete, busy, notice, onClose }) {
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  async function save(data) {
    const ok = editing ? await onUpdate(editing._id, data) : await onCreate(data);
    if (ok) { setEditing(null); setShowForm(false); }
  }
  function edit(product) { setEditing(product); setShowForm(true); }
  function add() { setEditing(null); setShowForm(true); }
  return <section id="manage" className="admin-section">
    <div className="section-top"><div><span className="eyebrow">STORE ADMINISTRATION</span><h2>Product management</h2><p>Keep your seafood catalogue fresh and up to date.</p></div>
      <div className="admin-tools"><button className="button button-primary" onClick={add}><Plus size={17}/> Add product</button><button className="icon-button" onClick={onClose} aria-label="Close management"><X/></button></div>
    </div>
    {notice && <div className={`notice ${notice.type}`}>{notice.text}</div>}
    {showForm && <div className="form-card"><ProductForm editing={editing} onSave={save} onCancel={() => {setShowForm(false);setEditing(null);}} busy={busy}/></div>}
    <div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
      <tbody>{products.map((p) => <tr key={p._id}>
        <td><div className="table-product"><img src={p.imageUrl} alt="" onError={(e) => {e.currentTarget.src="https://placehold.co/80x80?text=Fish";}}/><span>{p.name}<small>{p.description}</small></span></div></td>
        <td>{p.category}</td><td>₹{Number(p.price).toLocaleString("en-IN")}</td>
        <td><span className={`stock-pill ${p.stockQuantity > 0 ? "available" : "sold-out"}`}>{p.stockQuantity > 0 ? `${p.stockQuantity} in stock` : "Out of stock"}</span></td>
        <td><div className="row-actions"><button className="icon-button edit" onClick={() => edit(p)} aria-label={`Edit ${p.name}`}><Pencil size={16}/></button><button className="icon-button delete" onClick={() => {if (window.confirm(`Delete "${p.name}"? This cannot be undone.`)) onDelete(p._id);}} aria-label={`Delete ${p.name}`}><Trash2 size={16}/></button></div></td>
      </tr>)}
      {!products.length && <tr><td colSpan="5" className="empty-cell">No products yet. Add your first product.</td></tr>}
      </tbody></table></div>
  </section>;
}
