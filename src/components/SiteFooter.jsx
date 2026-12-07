import { Link } from 'react-router-dom'
import { ArrowUpRight, Camera, UsersRound, CirclePlay } from 'lucide-react'
import { categories } from '../data/products.js'

export default function SiteFooter() {
  return <footer className="site-footer"><div className="wrap footer-main">
    <div className="footer-brand"><Link to="/" className="brand"><span className="brand-mark">B</span><span>BOLD<span className="brand-light">CART</span><small>BIG FINDS. BOLD PRICES.</small></span></Link><p>Good stuff should feel good to shop for. We bring the finds, the fun and the bold prices.</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Camera size={18} /></a><a href="https://facebook.com" aria-label="Facebook"><UsersRound size={18} /></a><a href="https://youtube.com" aria-label="YouTube"><CirclePlay size={18} /></a></div></div>
    <div className="footer-col"><h4>THE GOOD STUFF</h4><Link to="/shop">Shop everything</Link><Link to="/deals">Flash deals</Link><Link to="/categories">Browse categories</Link><Link to="/wishlist">Your wishlist</Link></div>
    <div className="footer-col"><h4>ABOUT BOLDCART</h4><Link to="/about">Our story</Link><Link to="/contact">Contact us</Link><Link to="/cart">Your cart</Link><span>Made for the curious</span></div>
    <div className="footer-stamp"><div>GOOD<br />THINGS<br /><span>INSIDE ↘</span></div><ArrowUpRight size={28} /></div>
  </div><div className="wrap footer-bottom"><span>© 2026 BoldCart. Made for good finds.</span><span>Demo shop · Prices shown in USD</span><div>{categories.slice(0, 3).map((c) => <Link key={c.name} to={`/category/${encodeURIComponent(c.name)}`}>{c.name}</Link>)}</div></div></footer>
}
