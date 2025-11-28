import React, { useEffect, useState, useMemo } from 'react'
import ToggleView from './components/ToggleView'
import ProductList from './components/Products'
import ProductCard from './components/ProductCard'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'
import useDebounce from './hooks/useDebounce'

export default function App() {
  const [view, setView] = useState('card')
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)
  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  
  const [page, setPage] = useState(1)
  const perPage = 8

  useEffect(() => {
    fetch('/products.json')
      .then(r => r.json())
      .then(data => setProducts(data))
  }, [])

 
  const filtered = useMemo(() => {
    if (!debouncedQuery) return products
    return products.filter(p =>
      p.name.toLowerCase().includes(debouncedQuery.toLowerCase())
    )
  }, [products, debouncedQuery])


  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  useEffect(() => {
    if (page > totalPages) setPage(1)
  }, [totalPages])

  const paginated = useMemo(() => {
    const start = (page - 1) * perPage
    return filtered.slice(start, start + perPage)
  }, [filtered, page])


  function handleSave(product) {
    setProducts(prev => {
      const exists = prev.some(p => p.id === product.id)
      if (exists) {
        return prev.map(p => p.id === product.id ? product : p)
      } else {
        return [product, ...prev]
      }
    })
    setShowForm(false)
    setEditing(null)
  }

  function handleEdit(product) {
    setEditing(product)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleAdd() {
    setEditing(null)
    setShowForm(true)
  }


  function handleDelete(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    setProducts(prev => prev.filter(p => p.id !== id));
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-900 text-gray-100 min-h-screen">

      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">Products</h1>

        <div className="flex items-center gap-3">
          <input
            placeholder="Search by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="px-3 py-2 border border-gray-700 bg-gray-800 text-gray-100 rounded"
          />

          <ToggleView view={view} setView={setView} />

          <button
            onClick={handleAdd}
            className="px-3 py-2 bg-green-600 text-white rounded"
          >
            Add Product
          </button>
        </div>
      </header>

      {showForm && (
        <div className="mb-6">
          <ProductForm
            initial={editing ?? undefined}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditing(null) }}
          />
        </div>
      )}

      <main className="space-y-4">
        {view === 'list' ? (
          <ProductList products={paginated} onEdit={handleEdit} onDelete={handleDelete} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginated.map(p => (
              <ProductCard key={p.id} p={p} onEdit={handleEdit} onDelete={handleDelete} />
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-400">
            Showing {paginated.length} of {filtered.length} results
          </div>

          <Pagination current={page} totalPages={totalPages} setPage={setPage} />
        </div>
      </main>
    </div>
  )
}
