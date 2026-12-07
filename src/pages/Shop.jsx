import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react'
import { categories, products } from '../data/products.js'
import ProductGrid from '../components/ProductGrid.jsx'

export default function Shop() {
  const location = useLocation()
  const [params] = useSearchParams()
  const query = params.get('q') || ''
  const category = location.pathname.startsWith('/category/') ? decodeURIComponent(location.pathname.split('/').pop()) : ''
  const isDeals = location.pathname === '/deals'
  const [selectedCategory, setSelectedCategory] = useState(category)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [rating, setRating] = useState('')
  const [sort, setSort] = useState(params.get('sort') || 'popular')
  const [mobileFilters, setMobileFilters] = useState(false)
  useEffect(() => setSelectedCategory(category), [category])
  useEffect(() => setSort(params.get('sort') || 'popular'), [params])

  const matching = useMemo(() => {
    let list = products.filter((product) => (!query || product.name.toLowerCase().includes(query.toLowerCase()) || product.category.toLowerCase().includes(query.toLowerCase()))
      && (!selectedCategory || product.category === selectedCategory)
      && (!isDeals || product.badge.includes('−') || product.badge.includes('DEAL'))
      && (!minPrice || product.price >= Number(minPrice))
      && (!maxPrice || product.price <= Number(maxPrice))
      && (!rating || product.rating >= Number(rating)))
    if (sort === 'low') list = [...list].sort((a,b) => a.price - b.price)
    else if (sort === 'high') list = [...list].sort((a,b) => b.price - a.price)
    else if (sort === 'newest') list = [...list].sort((a,b) => a.created - b.created)
    else list = [...list].sort((a,b) => b.popularity - a.popularity)
    return list
  }, [query, selectedCategory, isDeals, minPrice, maxPrice, rating, sort])

  const title = isDeals ? 'Flash deals' : query ? `You searched: “${query}”` : category || 'Shop everything'
  return <main className="wrap listing-page">
    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>{isDeals ? 'Flash deals' : category || (query ? 'Search results' : 'Shop')}</div>
    <div className="listing-banner"><div><span className="eyebrow">{isDeals ? 'A LITTLE WINDOW OF WOW' : query ? 'HERE’S WHAT WE FOUND' : 'THE WHOLE COLLECTION'}</span><h1>{title}<span className="title-dot">.</span></h1><p>{isDeals ? 'Grab the good stuff while the good prices are still here.' : 'Thoughtful finds, bold prices, and your next favorite thing.'}</p></div><div className="listing-count"><b>{matching.length.toString().padStart(2,'0')}</b><span>GOOD<br />FINDS</span></div></div>
    <div className="listing-toolbar"><div><strong>{matching.length} things to love</strong><span>Sorted for the curious</span></div><button className="filter-toggle" onClick={() => setMobileFilters(!mobileFilters)}><SlidersHorizontal size={17} /> FILTERS {mobileFilters ? <X size={16} /> : null}</button><label className="sort-control">SORT BY <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="popular">Most popular</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="newest">Newest first</option></select></label></div>
    <div className="listing-layout"><aside className={`filter-panel ${mobileFilters ? 'filter-open' : ''}`}><div className="filter-title"><h3>MAKE IT YOURS</h3><button onClick={() => { setSelectedCategory(''); setMinPrice(''); setMaxPrice(''); setRating('') }}>RESET</button></div>
      <fieldset><legend>CATEGORY</legend>{categories.map((item) => <label className="check-row" key={item.name}><input type="radio" name="category" checked={selectedCategory === item.name} onChange={() => setSelectedCategory(item.name)} /><span>{item.name}</span><small>{products.filter((p) => p.category === item.name).length}</small></label>)}</fieldset>
      <fieldset><legend>PRICE RANGE <span>USD</span></legend><div className="price-inputs"><label><span>MIN</span><input type="number" min="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="$0" /></label><i>—</i><label><span>MAX</span><input type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="$999" /></label></div></fieldset>
      <fieldset><legend>RATING</legend>{[['4','4 stars & up'],['4.5','4.5 stars & up']].map(([value,label]) => <label className="check-row" key={value}><input type="radio" name="rating" checked={rating === value} onChange={() => setRating(rating === value ? '' : value)} /><span>{label}</span><small>★</small></label>)}</fieldset>
      <div className="filter-note">✳ &nbsp; A good find is just a filter away.</div></aside>
      <section className="listing-results"><ProductGrid items={matching} emptyMessage="No matches yet. Try clearing a filter or broadening your search." />{matching.length > 0 && <div className="listing-bottom"><span>SHOWING {matching.length} OF {matching.length} FINDS</span><Link to="/categories">Need a different category? <ArrowRight size={15} /></Link></div>}</section>
    </div>
  </main>
}
