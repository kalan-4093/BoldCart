import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react'
import { discountPercent, formatPrice, getProductBySlug, products } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'
import ProductGrid, { SectionHeading } from '../components/ProductGrid.jsx'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  if (!product) return <main className="wrap not-found"><span>404</span><h1>That find slipped away.</h1><Link className="button button-dark" to="/shop">BACK TO SHOP <ArrowRight /></Link></main>
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0,4)
  const handleAdd = () => { addToCart(product, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 1400) }
  return <main className="wrap details-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to={`/category/${encodeURIComponent(product.category)}`}>{product.category}</Link><span>/</span>{product.name}</div>
    <Link className="back-link" to="/shop"><ArrowLeft size={15} /> BACK TO THE FINDS</Link>
    <div className="product-detail-layout"><div className="detail-image-area"><div className="detail-image"><img src={product.image} alt={product.name} /><span className="detail-sticker">GOOD<br />FIND <b>↗</b></span></div><div className="detail-image-caption"><span>01 — THE ONE YOU CAME FOR</span><span>MADE FOR EVERYDAY</span></div></div>
      <div className="detail-copy"><span className="eyebrow">{product.category.toUpperCase()} · {product.badge}</span><h1>{product.name}<span>.</span></h1><div className="detail-rating"><span className="rating-stars"><Star size={16} fill="currentColor" /> {product.rating}</span><span>{product.reviews} reviews</span><span className="rating-divider">/</span><span>VERIFIED GOOD FIND</span></div>
        <div className="detail-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del><span>SAVE {discountPercent(product)}%</span></div><p className="detail-description">{product.description}</p>
        <div className="detail-availability"><span><i /> IN STOCK</span><span>READY TO SHIP</span></div>
        <div className="detail-actions"><div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={15} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={15} /></button></div><button className="button button-dark detail-add" onClick={handleAdd}><ShoppingBag size={18} />{added ? 'ADDED TO YOUR CART ✓' : 'ADD TO CART — ' + formatPrice(product.price * quantity)}</button><button className={`detail-wish ${isWishlisted(product.id) ? 'is-wished' : ''}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={19} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} /></button></div>
        <div className="delivery-notes"><div><Truck size={19} /><span><b>FREE SHIPPING</b><small>On orders over $75</small></span></div><div><ShieldCheck size={19} /><span><b>30-DAY RETURNS</b><small>Easy come, easy go</small></span></div></div>
        <div className="specs-box"><div className="specs-title"><h3>THE DETAILS</h3><span>GOOD TO KNOW ↘</span></div>{Object.entries(product.specs).map(([key,value]) => <div className="spec-row" key={key}><span>{key}</span><b>{value}</b></div>)}</div>
      </div></div>
    <section className="related-section"><SectionHeading eyebrow="KEEP LOOKING AROUND" title="More good finds." action="SHOP EVERYTHING" to="/shop" /><ProductGrid items={related.length ? related : products.filter((item) => item.id !== product.id).slice(0,4)} /></section>
  </main>
}
