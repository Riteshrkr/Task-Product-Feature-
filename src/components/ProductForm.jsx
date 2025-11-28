import React, { useEffect, useState } from 'react'

const empty = { id: null, name: '', price: '', category: '', stock: '', description: '', isActive: true }

export default function ProductForm({ initial = empty, onSave, onCancel }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  useEffect(() => setForm(initial), [initial])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: name === 'price' || name === 'stock' ? (value === '' ? '' : Number(value)) : value }))
  }

  function validate() {
    const err = {}
    if (!form.name || !form.name.trim()) err.name = 'Name is required'
    if (form.price === '' || isNaN(form.price)) err.price = 'Price is required and must be a number'
    if (!form.category || !form.category.trim()) err.category = 'Category is required'
    return err
  }

  function submit(e) {
    e.preventDefault()
    const v = validate()
    setErrors(v)
    if (Object.keys(v).length === 0) {
      onSave({
        ...form,
        id: form.id ?? Date.now(),
        price: Number(form.price),
        stock: form.stock === '' ? 0 : Number(form.stock)
      })
      setForm(empty)
    }
  }

  return (
    <form onSubmit={submit} className="bg-gray-800 p-4 rounded shadow space-y-3 border border-gray-700 text-gray-200">
      <div>
        <label className="block text-sm">Name *</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-700 rounded bg-gray-900 text-gray-100" />
        {errors.name && <div className="text-sm text-red-600">{errors.name}</div>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm">Price (₹) *</label>
          <input name="price" value={form.price} onChange={handleChange} type="number" className="w-full px-3 py-2 border border-gray-700 rounded bg-gray-900 text-gray-100" />
          {errors.price && <div className="text-sm text-red-600">{errors.price}</div>}
        </div>

        <div>
          <label className="block text-sm">Category *</label>
          <input name="category" value={form.category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-700 rounded bg-gray-900 text-gray-100" />
          {errors.category && <div className="text-sm text-red-600">{errors.category}</div>}
        </div>
      </div>

      <div>
        <label className="block text-sm">Stock</label>
        <input name="stock" value={form.stock} onChange={handleChange} type="number" className="w-full px-3 py-2 border border-gray-700 rounded bg-gray-900 text-gray-100" />
      </div>

      <div>
        <label className="block text-sm">Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full px-3 py-2 border border-gray-700 rounded bg-gray-900 text-gray-100" />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="px-4 py-2 bg-blue-600 text-black rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 text-black rounded">Cancel</button>
      </div>
    </form>
  )
}
