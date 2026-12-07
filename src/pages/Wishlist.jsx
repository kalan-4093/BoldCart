import { Link } from 'react-router-dom'
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { formatPrice } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

export default function Wishlist() {
  const { wishlist, toggleWishlist, moveToCart } = useStore()
  return <main className="wrap wishlist-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>Wishlist</div><div className="page-heading-row"><div><span className="eyebrow">THE ONES YOU'RE THINKING ABOUT</span><h1>Your good list<span>.</span></h1></div>{wishlist.length > 0 && <span className="wishlist-total">{wishlist.length} SAVED FIND{wishlist.length === 1 ? '' : 'S'}</span>}</div>
    {!wishlist.length ? <div className="empty-state wishlist-empty"><div className="empty-state-icon"><Heart size={40} /></div><span className="eyebrow">SAVE IT FOR LATER</span><h2>Nothing saved.<br />Yet.</h2><p>Tap the heart on anything that catches your eye.</p><Link className="button button-dark" to="/shop">FIND YOUR FAVORITES <ArrowRight size={17} /></Link></div> : <div className="wishlist-grid">{wishlist.map((item) => <article className="wishlist-card" key={item.id}><Link className="wishlist-img" to={`/product/${item.slug}`}><img src={item.image} alt={item.name} /></Link><button className="wishlist-remove" onClick={() => toggleWishlist(item)} aria-label={`Remove ${item.name} from wishlist`}><Trash2 size={16} /></button><div className="wishlist-info"><span className="eyebrow">{item.category}</span><Link to={`/product/${item.slug}`}><h3>{item.name}</h3></Link><div><strong>{formatPrice(item.price)}</strong><del>{formatPrice(item.oldPrice)}</del></div><button className="button button-dark" onClick={() => moveToCart(item)}><ShoppingBag size={16} /> MOVE TO CART</button></div></article>)}</div>}
  </main>
}
