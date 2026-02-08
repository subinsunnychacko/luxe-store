"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useStore } from "@/context/StoreContext";
import { Product, getCategories } from "@/lib/storage";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiLogOut,
  FiPackage,
  FiImage,
  FiX,
  FiSave,
  FiGrid,
} from "react-icons/fi";

interface ProductForm {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
}

export default function AdminPage() {
  const router = useRouter();
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [imageInput, setImageInput] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const categories = getCategories();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ProductForm>();

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files) return;

      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImageUrls((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    },
    []
  );

  const addImageUrl = () => {
    if (imageInput.trim()) {
      setImageUrls((prev) => [...prev, imageInput.trim()]);
      setImageInput("");
    }
  };

  const removeImage = (index: number) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const openCreateForm = () => {
    setEditingProduct(null);
    reset({ name: "", description: "", price: 0, stock: 0, category: categories[0] });
    setImageUrls([]);
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setValue("name", product.name);
    setValue("description", product.description);
    setValue("price", product.price);
    setValue("stock", product.stock);
    setValue("category", product.category);
    setImageUrls([...product.images]);
    setShowForm(true);
  };

  const onSubmit = (data: ProductForm) => {
    if (imageUrls.length === 0) {
      toast.error("Please add at least one image");
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...data,
        price: Number(data.price),
        stock: Number(data.stock),
        images: imageUrls,
      });
      toast.success(`"${data.name}" updated successfully!`);
    } else {
      addProduct({
        ...data,
        price: Number(data.price),
        stock: Number(data.stock),
        images: imageUrls,
      });
      toast.success(`"${data.name}" created successfully!`);
    }

    setShowForm(false);
    reset();
    setImageUrls([]);
    setEditingProduct(null);
  };

  const handleDelete = (id: string, name: string) => {
    deleteProduct(id);
    toast.success(`"${name}" deleted`);
    setDeleteConfirm(null);
  };

  const handleLogout = () => {
    Cookies.remove("luxe_admin_token");
    toast.success("Logged out successfully");
    router.push("/");
  };

  return (
    <div className="min-h-screen pt-28 pb-16 page-enter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <FiGrid className="text-[var(--gold)]" size={20} />
            <h1 className="font-display text-3xl text-white">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={openCreateForm} className="btn-primary flex items-center gap-2">
              <FiPlus size={16} />
              Add Product
            </button>
            <button
              onClick={handleLogout}
              className="btn-secondary flex items-center gap-2"
            >
              <FiLogOut size={14} />
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Total Products", value: products.length, icon: FiPackage },
            {
              label: "Categories",
              value: [...new Set(products.map((p) => p.category))].length,
              icon: FiGrid,
            },
            {
              label: "Total Stock",
              value: products.reduce((s, p) => s + p.stock, 0),
              icon: FiPackage,
            },
            {
              label: "Low Stock",
              value: products.filter((p) => p.stock <= 5).length,
              icon: FiPackage,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="card p-5"
              style={{ borderRadius: "2px" }}
            >
              <stat.icon className="text-[var(--gold)] mb-3" size={18} />
              <p className="font-display text-2xl text-white">{stat.value}</p>
              <p className="text-xs text-white/40 mt-1 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Product Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-20 overflow-y-auto">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowForm(false)}
            />
            <div className="relative w-full max-w-2xl mb-8 animate-scale-in">
              <div className="card p-8" style={{ borderRadius: "2px" }}>
                {/* Top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: "linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold))",
                  }}
                />
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display text-2xl text-white">
                    {editingProduct ? "Edit Product" : "Add New Product"}
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-white/40 hover:text-white transition-colors"
                  >
                    <FiX size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                      Product Name *
                    </label>
                    <input
                      {...register("name", { required: "Product name is required" })}
                      className="input-field"
                      placeholder="e.g. Premium Wireless Headphones"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                      Description *
                    </label>
                    <textarea
                      {...register("description", {
                        required: "Description is required",
                        minLength: { value: 20, message: "Min 20 characters" },
                      })}
                      className="input-field"
                      rows={4}
                      placeholder="Detailed product description..."
                    />
                    {errors.description && (
                      <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>
                    )}
                  </div>

                  {/* Price, Stock, Category */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Price ($) *
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        {...register("price", {
                          required: "Price is required",
                          min: { value: 0.01, message: "Must be > 0" },
                        })}
                        className="input-field"
                        placeholder="99.99"
                      />
                      {errors.price && (
                        <p className="text-red-400 text-xs mt-1">{errors.price.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Stock Quantity *
                      </label>
                      <input
                        type="number"
                        {...register("stock", {
                          required: "Stock is required",
                          min: { value: 0, message: "Cannot be negative" },
                        })}
                        className="input-field"
                        placeholder="50"
                      />
                      {errors.stock && (
                        <p className="text-red-400 text-xs mt-1">{errors.stock.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                        Category *
                      </label>
                      <select
                        {...register("category", { required: "Category is required" })}
                        className="input-field"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat} className="bg-dark-800 text-white">
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Images */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
                      Product Images *
                    </label>

                    {/* Upload zone */}
                    <div className="upload-zone mb-3">
                      <FiImage className="text-white/20 mb-2" size={24} />
                      <p className="text-white/30 text-xs mb-3">
                        Upload images or paste URL
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="btn-secondary text-xs cursor-pointer py-2 px-4"
                      >
                        Choose Files
                      </label>
                    </div>

                    {/* URL input */}
                    <div className="flex gap-2 mb-3">
                      <input
                        type="url"
                        value={imageInput}
                        onChange={(e) => setImageInput(e.target.value)}
                        className="input-field flex-1"
                        placeholder="https://example.com/image.jpg"
                      />
                      <button
                        type="button"
                        onClick={addImageUrl}
                        className="btn-secondary py-3 px-4"
                      >
                        <FiPlus size={16} />
                      </button>
                    </div>

                    {/* Preview */}
                    {imageUrls.length > 0 && (
                      <div className="flex flex-wrap gap-3">
                        {imageUrls.map((url, i) => (
                          <div
                            key={i}
                            className="relative w-20 h-20 group overflow-hidden bg-dark-700"
                            style={{ borderRadius: "2px" }}
                          >
                            <Image
                              src={url}
                              alt={`Preview ${i + 1}`}
                              fill
                              className="object-cover"
                              sizes="80px"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(i)}
                              className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                            >
                              <FiX className="text-red-400" size={18} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="divider-gold" />

                  <div className="flex gap-3">
                    <button type="submit" className="btn-primary flex items-center gap-2 flex-1">
                      <FiSave size={16} />
                      {editingProduct ? "Update Product" : "Create Product"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setDeleteConfirm(null)}
            />
            <div className="relative card p-8 max-w-sm w-full animate-scale-in" style={{ borderRadius: "2px" }}>
              <h3 className="font-display text-xl text-white mb-3">Delete Product?</h3>
              <p className="text-white/40 text-sm mb-6">
                This action cannot be undone. The product will be permanently removed.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    const prod = products.find((p) => p.id === deleteConfirm);
                    if (prod) handleDelete(deleteConfirm, prod.name);
                  }}
                  className="btn-danger flex-1 flex items-center justify-center gap-2"
                >
                  <FiTrash2 size={14} />
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="card overflow-hidden" style={{ borderRadius: "2px" }}>
          <div className="p-5 border-b border-white/5">
            <h3 className="font-display text-lg text-white">All Products</h3>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-16">
              <FiPackage className="mx-auto text-white/10 mb-4" size={40} />
              <p className="text-white/40">No products yet. Add your first product!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr className="bg-white/[0.02]">
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden bg-dark-700" style={{ borderRadius: "2px" }}>
                            <Image
                              src={product.images[0] || "/placeholder.jpg"}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm text-white/80 font-medium truncate max-w-[200px]">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-white/30 truncate max-w-[200px]">
                              {product.description.slice(0, 60)}...
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge text-[10px]">{product.category}</span>
                      </td>
                      <td>
                        <span className="text-[var(--gold)] font-medium text-sm">
                          ${product.price.toFixed(2)}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`text-sm font-medium ${
                            product.stock <= 5
                              ? "text-red-400"
                              : "text-white/60"
                          }`}
                        >
                          {product.stock}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditForm(product)}
                            className="p-2 text-white/40 hover:text-[var(--gold)] transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={15} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(product.id)}
                            className="p-2 text-white/40 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
