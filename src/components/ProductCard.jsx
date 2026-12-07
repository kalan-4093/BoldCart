import { useState } from 'react'
import { Heart, ShoppingBag, ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { discountPercent, formatPrice } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const [added, setAdded] = useState(false)
  const wished = isWishlisted(product.id)
  const onAdd = () => { addToCart(product); setAdded(true); window.setTimeout(() => setAdded(false), 1100) }
  return <article className="product-card" style={{ '--card-index': index }}>
    <div className="product-image-wrap"><Link to={`/product/${product.slug}`} className="product-image-link" aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
      <span className="product-badge">{product.badge}</span><button className={`wish-button ${wished ? 'is-wished' : ''}`} onClick={() => toggleWishlist(product)} aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}><Heart size={18} fill={wished ? 'currentColor' : 'none'} /></button>
      <Link to={`/product/${product.slug}`} className="quick-view">QUICK LOOK <ArrowUpRight size={15} /></Link>
    </div>
    <div className="product-info"><div className="product-meta"><span>{product.category}</span><span className="rating"><Star size={13} fill="currentColor" /> {product.rating}</span></div>
      <Link to={`/product/${product.slug}`} className="product-name">{product.name}</Link>
      <div className="product-price-row"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del><em>-{discountPercent(product)}%</em></div>
      <div className="product-card-bottom"><span>{product.reviews} reviews</span><button className="add-cart-mini" onClick={onAdd} aria-label={`Add ${product.name} to cart`}><ShoppingBag size={16} /> {added ? 'ADDED!' : 'ADD'}</button></div>
    </div>
  </article>
}
