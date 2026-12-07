import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingBag, ArrowRight, Menu, X, UserRound } from 'lucide-react'
import { categories } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

export default function SiteHeader() {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const { cartCount, wishlistCount } = useStore()
  const search = (event) => { event.preventDefault(); if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`) }
  const nav = <>
    <NavLink to="/shop">Shop all</NavLink>
    <NavLink to="/categories">Categories</NavLink>
    <NavLink to="/deals">Flash deals <span className="nav-hot">HOT</span></NavLink>
  </>

  return <>
    <div className="announcement"><span>GOOD FINDS. GREAT PRICES. ALL DAY LONG.</span><Link to="/deals">Meet your next favorite <ArrowRight size={15} /></Link></div>
    <header className="site-header">
      <div className="header-main wrap">
        <button className="mobile-menu icon-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <Link to="/" className="brand" aria-label="BoldCart home"><span className="brand-mark">B</span><span>BOLD<span className="brand-light">CART</span><small>BIG FINDS. BOLD PRICES.</small></span></Link>
        <form className="search-box" onSubmit={search} role="search"><Search size={19} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find the thing you didn't know you needed..." aria-label="Search products" /><button type="submit">SEARCH</button></form>
        <div className="header-actions">
          <Link to="/about" className="account-link"><UserRound size={19} /><span>Hey, shopper</span></Link>
          <Link to="/wishlist" className="header-icon" aria-label={`Wishlist, ${wishlistCount} items`}><Heart size={21} /><span>Wishlist</span>{wishlistCount > 0 && <b className="count-badge">{wishlistCount}</b>}</Link>
          <Link to="/cart" className="header-icon cart-link" aria-label={`Cart, ${cartCount} items`}><ShoppingBag size={21} /><span>Cart</span><b className="count-badge">{cartCount}</b></Link>
        </div>
      </div>
      <div className={`nav-row ${menuOpen ? 'is-open' : ''}`}><nav className="wrap nav-content">{nav}<span className="nav-spacer" /><span className="nav-note">Free shipping over $75 <span>✳</span></span></nav></div>
      {menuOpen && <div className="mobile-drawer"><nav>{nav}<NavLink to="/about">Our story</NavLink><NavLink to="/contact">Contact</NavLink></nav><div className="mobile-categories"><small>SHOP BY CATEGORY</small><div>{categories.slice(0, 6).map((category) => <Link key={category.name} to={`/category/${encodeURIComponent(category.name)}`} onClick={() => setMenuOpen(false)}>{category.name}</Link>)}</div></div></div>}
    </header>
  </>
}
