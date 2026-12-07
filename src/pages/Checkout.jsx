import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { formatPrice } from '../data/products.js'
import { useStore } from '../context/StoreContext.jsx'

export default function Checkout() {
  const { cart, subtotal, cartCount, clearCart } = useStore()
  const navigate = useNavigate()
  const [placed, setPlaced] = useState(false)
  const [error, setError] = useState('')
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 7.5
  if (!cart.length && !placed) return <main className="wrap empty-checkout"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>Checkout</div><div className="empty-state"><span className="eyebrow">NOTHING TO CHECK OUT</span><h2>Your cart is empty.</h2><Link className="button button-dark" to="/shop">FIND SOMETHING GOOD <ArrowRight size={17} /></Link></div></main>
  const submit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    if (!name) { setError('Add your name so we know where to send the good stuff.'); return }
    const order = { orderNumber: `BC-${Math.floor(100000 + Math.random() * 900000)}`, firstName: name.split(' ')[0], itemCount: cartCount, total: subtotal + shipping }
    clearCart()
    setPlaced(true)
    navigate('/order-confirmation', { replace: true, state: { order } })
  }
  return <main className="wrap checkout-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/cart">Cart</Link><span>/</span>Checkout</div><div className="checkout-heading"><span className="eyebrow">ONE LAST LITTLE THING</span><h1>Make it yours<span>.</span></h1><p>A demo checkout. No payment details, no real order, no surprises.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}>
    <section className="checkout-block"><div className="checkout-section-title"><span>01</span><div><h2>Who's checking out?</h2><p>Just the basics to say hello.</p></div></div><div className="form-grid"><label className="form-field wide">FULL NAME<input name="name" placeholder="Your name" autoComplete="name" required /></label><label className="form-field">EMAIL ADDRESS<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label><label className="form-field">PHONE (OPTIONAL)<input name="phone" type="tel" placeholder="For delivery updates" autoComplete="tel" /></label></div></section>
    <section className="checkout-block"><div className="checkout-section-title"><span>02</span><div><h2>Where should it go?</h2><p>We only use this for this demo order.</p></div></div><div className="form-grid"><label className="form-field wide">STREET ADDRESS<input name="address" placeholder="Street and house number" autoComplete="street-address" required /></label><label className="form-field">CITY<input name="city" placeholder="Your city" autoComplete="address-level2" required /></label><label className="form-field">POSTAL CODE<input name="postal" placeholder="Postal code" autoComplete="postal-code" required /></label><label className="form-field wide">COUNTRY<select name="country" defaultValue=""><option value="" disabled>Select your country</option><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Pakistan</option><option>Australia</option><option>Other</option></select></label></div></section>
    <section className="checkout-block"><div className="checkout-section-title"><span>03</span><div><h2>How would you like to pay?</h2><p>Demo only. No real payment is collected.</p></div></div><label className="payment-option"><input type="radio" name="payment" value="cod" defaultChecked /><span className="payment-radio" /><span><b>Cash on Delivery</b><small>Pay when your order arrives (demo only)</small></span><span className="cod-tag">DEMO</span></label><div className="payment-safety"><ShieldCheck size={16} /> There is no payment gateway connected to this demo.</div></section>
    {error && <p className="form-error">{error}</p>}<button className="button button-dark place-order" type="submit">PLACE DEMO ORDER <ArrowRight size={18} /></button><p className="checkout-privacy"><Check size={14} /> Your form details are not saved or sent anywhere.</p>
    </form><aside className="order-summary checkout-summary"><div className="summary-top"><span className="eyebrow">YOUR GOOD FINDS</span><h2>In the<br />bag<span>.</span></h2></div><div className="checkout-items">{cart.map((item) => <div className="checkout-item" key={item.id}><img src={item.image} alt="" /><span><b>{item.name}</b><small>Qty: {item.quantity}</small></span><strong>{formatPrice(item.price * item.quantity)}</strong></div>)}</div><div className="summary-row"><span>Subtotal · {cartCount} item{cartCount === 1 ? '' : 's'}</span><b>{formatPrice(subtotal)}</b></div><div className="summary-row"><span>Shipping</span><b>{shipping ? formatPrice(shipping) : 'FREE'}</b></div><div className="summary-total"><span>TOTAL</span><strong>{formatPrice(subtotal + shipping)}</strong></div><div className="demo-note">Demo checkout · no payment collected</div><Link className="continue-link" to="/cart"><ArrowLeft size={14} /> BACK TO CART</Link></aside></div></main>
}

export function OrderConfirmation() {
  const location = useLocation()
  const order = location.state?.order
  return <main className="wrap confirmation-page"><div className="confirmation-card"><div className="confirmation-check"><Check size={42} /></div><span className="eyebrow">THAT'S A WRAP</span><h1>{order ? `Thanks, ${order.firstName}!` : 'Order received!'}</h1><p>Your demo order is all set. This is a frontend preview, so no real order was placed.</p>{order && <div className="confirmation-details"><div><span>DEMO ORDER</span><b>{order.orderNumber}</b></div><div><span>ITEMS</span><b>{order.itemCount}</b></div><div><span>DEMO TOTAL</span><b>{formatPrice(order.total)}</b></div></div>}<div className="confirmation-demo"><ShieldCheck size={17} /> No payment collected. Your checkout details were not saved.</div><Link className="button button-dark" to="/shop">BACK TO THE GOOD STUFF <ArrowRight size={17} /></Link></div><div className="confirmation-scribble">GOOD<br />THINGS<br /><span>COMING ↗</span></div></main>
}
