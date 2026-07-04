import React, { useState } from "react";
import { Pencil, Trash2, Plus, X, Search, PackageX, ChevronDown } from "lucide-react";
import {
  products as initialProducts,
  categories,
} from "../../client/data/products";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  image: "",
  description: "",
  inStock: true,
};

const AdminProducts = () => {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  // ── Filtered Products ──
  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      filterCategory === "all" || p.category === filterCategory;
    return matchSearch && matchCategory;
  });

  // ── Open Add Modal ──
  const openAdd = () => {
    setEditProduct(null);
    setForm(emptyForm);
    setErrors({});
    setModalOpen(true);
  };

  // ── Open Edit Modal ──
  const openEdit = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description,
      inStock: product.inStock,
    });
    setErrors({});
    setModalOpen(true);
  };

  // ── Close Modal ──
  const closeModal = () => {
    setModalOpen(false);
    setEditProduct(null);
    setForm(emptyForm);
    setErrors({});
  };

  // ── Validate ──
  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Product name is required";
    if (!form.category) newErrors.category = "Category is required";
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0)
      newErrors.price = "Valid price is required";
    if (!form.image.trim()) newErrors.image = "Image URL is required";
    if (!form.description.trim())
      newErrors.description = "Description is required";
    return newErrors;
  };

  // ── Save (Add or Edit) ──
  const handleSave = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editProduct) {
      setProducts(
        products.map((p) =>
          p.id === editProduct.id
            ? { ...p, ...form, price: Number(form.price) }
            : p,
        ),
      );
    } else {
      const newProduct = {
        ...form,
        price: Number(form.price),
        id: Date.now(),
      };
      setProducts([...products, newProduct]);
    }
    closeModal();
  };

  // ── Delete ──
  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    setErrors({ ...errors, [name]: "" });
  };

  return (
    // ── KEY FIX: w-0 min-w-full prevents this column from blowing past the viewport ──
    <div className="flex flex-col gap-6 w-0 min-w-full">
      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-dark">
            Products
          </h1>
          <p className="text-muted text-sm mt-1">
            {products.length} total products
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {/* ── Filters ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors bg-white"
          />
        </div>
        {/* Category Filter */}
        {/* <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="w-full sm:w-auto border border-border rounded-xl px-4 py-2.5 text-sm text-dark outline-none focus:border-gold transition-colors bg-white"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.label}
            </option>
          ))}
        </select> */}

        {/* Category Filter */}
<div className="relative w-full sm:w-auto">
  <button
    type="button"
    onClick={() => setFilterOpen((prev) => !prev)}
    className="w-full sm:w-auto min-w-[160px] flex items-center justify-between gap-3 border border-border rounded-xl px-4 py-2.5 text-sm text-dark bg-white hover:border-gold transition-colors outline-none"
  >
    <span>
      {filterCategory === "all"
        ? "All Categories"
        : categories.find((c) => c.id === filterCategory)?.label}
    </span>
    <ChevronDown
      size={15}
      className={`text-muted transition-transform duration-200 shrink-0 ${filterOpen ? "rotate-180" : ""}`}
    />
  </button>

  {filterOpen && (
    <div className="absolute right-0 top-full mt-1.5 w-full sm:w-48 bg-white border border-border rounded-xl shadow-lg z-20 overflow-hidden">
      {[{ id: "all", label: "All Categories" }, ...categories].map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => {
            setFilterCategory(cat.id);
            setFilterOpen(false);
          }}
          className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-surface ${
            filterCategory === cat.id
              ? "text-gold font-semibold bg-surface"
              : "text-dark"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )}
</div>
      </div>

      {/* ── Products Table ── */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-border rounded-2xl flex flex-col items-center justify-center py-20 gap-3 text-center">
          <PackageX size={40} className="text-border" />
          <p className="text-muted text-sm">No products found.</p>
        </div>
      ) : (
        <div className="bg-white border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto w-full">
            <table className="w-full min-w-[650px]">
              <thead>
                <tr className="border-b border-border bg-surface">
                    <th className="text-left text-xs font-semibold text-muted px-6 py-4 sticky left-0 bg-surface z-10">
                    Image
                  </th>
                  <th className="text-left text-xs font-semibold text-muted px-6 py-4">
                    Product
                  </th>
                  <th className="text-left text-xs font-semibold text-muted px-6 py-4">
                    Category
                  </th>
                  <th className="text-left text-xs font-semibold text-muted px-6 py-4">
                    Price
                  </th>
                  <th className="text-left text-xs font-semibold text-muted px-6 py-4">
                    Status
                  </th>
                  <th className="text-left text-xs font-semibold text-muted px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-surface/50 transition-colors"
                  >
                    {/* product image */}
                    <td className="px-6 py-4 sticky left-0 bg-white z-10">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover border border-border shrink-0"
                      />
                    </td>

                    {/* Product */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-dark truncate max-w-[180px]">
                            {product.name}
                          </p>
                          <p className="text-xs text-muted mt-0.5 truncate max-w-[180px]">
                            {product.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    {/* Category */}
                    <td className="px-6 py-4">
                      <span className="text-xs font-semibold bg-surface border border-border text-muted px-3 py-1 rounded-lg whitespace-nowrap">
                        {
                          categories.find((c) => c.id === product.category)
                            ?.label
                        }
                      </span>
                    </td>
                    {/* Price */}
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-gold">
                        ₦{Number(product.price).toLocaleString()}
                      </span>
                    </td>
                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-lg whitespace-nowrap ${
                          product.inStock
                            ? "bg-green-50 text-green-600"
                            : "bg-red-50 text-red-500"
                        }`}
                      >
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>
                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEdit(product)}
                          className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted hover:border-gold hover:text-gold transition-colors"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(product.id)}
                          className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted hover:border-red-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Add/Edit Modal ── */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-border sticky top-0 bg-white z-10">
              <h2 className="text-base font-bold font-heading text-dark">
                {editProduct ? "Edit Product" : "Add Product"}
              </h2>
              <button
                onClick={closeModal}
                className="text-muted hover:text-dark transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-5 flex flex-col gap-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-dark">
                  Product Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. FC Barcelona Jersey"
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors ${
                    errors.name ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-500">{errors.name}</p>
                )}
              </div>

              {/* Category */}
              {/* <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-dark">
                  Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-dark outline-none focus:border-gold transition-colors ${
                    errors.category ? "border-red-400" : "border-border"
                  }`}
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-xs text-red-500">{errors.category}</p>
                )}
              </div> */}


              {/* Category */}
<div className="flex flex-col gap-1.5">
  <label className="text-xs font-semibold text-dark">Category</label>
  <div className="relative">
    <button
      type="button"
      onClick={() => setCategoryOpen((prev) => !prev)}
      className={`w-full flex items-center justify-between gap-3 border rounded-xl px-4 py-3 text-sm bg-white outline-none transition-colors ${
        errors.category
          ? "border-red-400"
          : categoryOpen
          ? "border-gold"
          : "border-border"
      }`}
    >
      <span className={form.category ? "text-dark" : "text-muted"}>
        {form.category
          ? categories.find((c) => c.id === form.category)?.label
          : "Select category"}
      </span>
      <ChevronDown
        size={15}
        className={`text-muted transition-transform duration-200 shrink-0 ${categoryOpen ? "rotate-180" : ""}`}
      />
    </button>

    {categoryOpen && (
      <div className="absolute left-0 top-full mt-1.5 w-full bg-white border border-border rounded-xl shadow-lg z-20 overflow-hidden">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setForm({ ...form, category: cat.id });
              setErrors({ ...errors, category: "" });
              setCategoryOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-surface ${
              form.category === cat.id
                ? "text-gold font-semibold bg-surface"
                : "text-dark"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    )}
  </div>
  {errors.category && (
    <p className="text-xs text-red-500">{errors.category}</p>
  )}
</div>

              {/* Price */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-dark">
                  Price (₦)
                </label>
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="e.g. 15000"
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors ${
                    errors.price ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.price && (
                  <p className="text-xs text-red-500">{errors.price}</p>
                )}
              </div>

              {/* Image URL */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-dark">
                  Image URL
                </label>
                <input
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://..."
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors ${
                    errors.image ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.image && (
                  <p className="text-xs text-red-500">{errors.image}</p>
                )}
                {/* Image Preview */}
                {form.image && (
                  <img
                    src={form.image}
                    alt="preview"
                    className="mt-2 w-full h-40 object-cover rounded-xl border border-border"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                )}
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-dark">
                  Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Short product description..."
                  rows={3}
                  className={`w-full border rounded-xl px-4 py-3 text-sm text-dark placeholder:text-muted outline-none focus:border-gold transition-colors resize-none ${
                    errors.description ? "border-red-400" : "border-border"
                  }`}
                />
                {errors.description && (
                  <p className="text-xs text-red-500">{errors.description}</p>
                )}
              </div>

              {/* In Stock Toggle */}
              <div className="flex items-center justify-between bg-surface rounded-xl px-4 py-3">
                <label className="text-sm font-semibold text-dark">
                  In Stock
                </label>
                <input
                  type="checkbox"
                  name="inStock"
                  checked={form.inStock}
                  onChange={handleChange}
                  className="w-4 h-4 accent-[#C9A84C]"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-5 border-t border-border flex items-center gap-3">
              <button
                onClick={closeModal}
                className="flex-1 border border-border text-sm font-semibold text-muted hover:border-gold hover:text-gold py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 bg-gold hover:bg-gold-dark text-white text-sm font-semibold py-3 rounded-lg transition-colors"
              >
                {editProduct ? "Save Changes" : "Add Product"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ── */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 flex flex-col gap-5 shadow-xl">
            <div className="flex flex-col gap-1">
              <h2 className="text-base font-bold font-heading text-dark">
                Delete Product
              </h2>
              <p className="text-sm text-muted">
                Are you sure you want to delete this product? This action cannot
                be undone.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 border border-border text-sm font-semibold text-muted hover:border-gold hover:text-gold py-3 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-3 rounded-lg transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
