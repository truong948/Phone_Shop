import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { api } from '../services/api'

function Products() {
    const [searchParams, setSearchParams] = useSearchParams()
    const [products, setProducts] = useState([])
    const [brands, setBrands] = useState([])
    const [loading, setLoading] = useState(true)
    const [pagination, setPagination] = useState({})

    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        brand: searchParams.get('brand') || '',
        page: 1,
        pageSize: 12
    })

    useEffect(() => {
        fetchProducts()
        fetchBrands()
    }, [filters])

    const fetchProducts = async () => {
        setLoading(true)
        try {
            const response = await api.get('/products', {
                params: filters
            })

            if (response.data.success) {
                setProducts(response.data.data)
                setPagination(response.data.pagination)
            }
        } catch (error) {
            console.error('Error fetching products:', error)
        } finally {
            setLoading(false)
        }
    }

    const fetchBrands = async () => {
        try {
            const response = await api.get('/products/brands')
            if (response.data.success) {
                setBrands(response.data.data)
            }
        } catch (error) {
            console.error('Error fetching brands:', error)
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        const newFilters = { ...filters, search: e.target.search.value, page: 1 }
        setFilters(newFilters)
        updateURL(newFilters)
    }

    const handleBrandFilter = (brand) => {
        const newFilters = { ...filters, brand, page: 1 }
        setFilters(newFilters)
        updateURL(newFilters)
    }

    const handlePageChange = (page) => {
        const newFilters = { ...filters, page }
        setFilters(newFilters)
        updateURL(newFilters)
    }

    const updateURL = (newFilters) => {
        const params = new URLSearchParams()
        if (newFilters.search) params.set('search', newFilters.search)
        if (newFilters.brand) params.set('brand', newFilters.brand)
        if (newFilters.page > 1) params.set('page', newFilters.page)
        setSearchParams(params)
    }

    const clearFilters = () => {
        const newFilters = { search: '', brand: '', page: 1, pageSize: 12 }
        setFilters(newFilters)
        setSearchParams({})
    }

    return (
        <div className="container py-4">
            <div className="row">
                <div className="col-12">
                    <h1 className="mb-4">📱 Sản phẩm</h1>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="search-container">
                <form onSubmit={handleSearch} className="row g-3">
                    <div className="col-md-6">
                        <input
                            type="text"
                            className="form-control"
                            name="search"
                            placeholder="Tìm kiếm sản phẩm..."
                            defaultValue={filters.search}
                        />
                    </div>
                    <div className="col-md-4">
                        <select
                            className="form-select"
                            value={filters.brand}
                            onChange={(e) => handleBrandFilter(e.target.value)}
                        >
                            <option value="">Tất cả thương hiệu</option>
                            {brands.map((brand, index) => (
                                <option key={index} value={brand}>
                                    {brand}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-2">
                        <button type="submit" className="btn btn-primary w-100">
                            🔍 Tìm kiếm
                        </button>
                    </div>
                </form>

                {(filters.search || filters.brand) && (
                    <div className="mt-3">
                        <div className="d-flex flex-wrap gap-2">
                            {filters.search && (
                                <span className="badge bg-primary">
                                    Tìm kiếm: {filters.search}
                                    <button
                                        className="btn-close btn-close-white ms-2"
                                        onClick={() => handleBrandFilter('')}
                                    ></button>
                                </span>
                            )}
                            {filters.brand && (
                                <span className="badge bg-secondary">
                                    Thương hiệu: {filters.brand}
                                    <button
                                        className="btn-close btn-close-white ms-2"
                                        onClick={() => handleBrandFilter('')}
                                    ></button>
                                </span>
                            )}
                            <button
                                className="btn btn-outline-secondary btn-sm"
                                onClick={clearFilters}
                            >
                                Xóa bộ lọc
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Results */}
            {loading ? (
                <div className="loading-spinner">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : products.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📱</div>
                    <h3>Không tìm thấy sản phẩm</h3>
                    <p>Hãy thử tìm kiếm với từ khóa khác hoặc xóa bộ lọc</p>
                    <button
                        className="btn btn-primary"
                        onClick={clearFilters}
                    >
                        Xem tất cả sản phẩm
                    </button>
                </div>
            ) : (
                <>
                    {/* Products Grid */}
                    <div className="row g-4 mb-4">
                        {products.map((product) => (
                            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6">
                                <ProductCard product={product} showAddons={true} />
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {pagination.totalPages > 1 && (
                        <nav aria-label="Products pagination">
                            <ul className="pagination justify-content-center">
                                <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(pagination.page - 1)}
                                        disabled={pagination.page === 1}
                                    >
                                        Trước
                                    </button>
                                </li>

                                {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(page => (
                                    <li key={page} className={`page-item ${pagination.page === page ? 'active' : ''}`}>
                                        <button
                                            className="page-link"
                                            onClick={() => handlePageChange(page)}
                                        >
                                            {page}
                                        </button>
                                    </li>
                                ))}

                                <li className={`page-item ${pagination.page === pagination.totalPages ? 'disabled' : ''}`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(pagination.page + 1)}
                                        disabled={pagination.page === pagination.totalPages}
                                    >
                                        Sau
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    )}

                    {/* Results Info */}
                    <div className="text-center text-muted">
                        Hiển thị {products.length} trong tổng số {pagination.total} sản phẩm
                    </div>
                </>
            )}
        </div>
    )
}

export default Products

