import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Bolt, Check, PackageCheck, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import { categories, products } from '../data/products.js'
import ProductGrid, { SectionHeading } from '../components/ProductGrid.jsx'

const by = (ids) => ids.map((id) => products.find((product) => product.id === id)).filter(Boolean)

export default function Home() {
  const featured = categories.slice(0, 8)
  return <main>
    <section className="hero wrap"><div className="hero-copy"><span className="eyebrow hero-label"><Sparkles size={14} /> THE INTERNET'S LITTLE TREASURE TROVE</span><h1>BIG FINDS.<br /><span>BOLD PRICES.</span></h1><p>Everyday essentials. Unexpected favorites. A little something for every kind of cart.</p><div className="hero-ctas"><Link className="button button-dark" to="/shop">SHOP THE GOOD STUFF <ArrowRight size={17} /></Link><Link className="hero-underlink" to="/categories">Find your corner <ArrowDownRight size={17} /></Link></div><div className="hero-proof"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></div><span><strong>2,400+</strong> happy little carts</span></div></div>
      <div className="hero-art"><div className="hero-scribble">GOOD<br />FIND! <ArrowDownRight size={34} /></div><div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1150&q=90" alt="A bright collection of everyday style finds" /><div className="hero-image-sticker">YOUR<br />NEXT<br /><b>FAVE</b> <span>↗</span></div></div><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-caption"><span>01 / 04</span><span>GOOD THINGS AROUND EVERY CORNER</span></div></div>
      <div className="hero-side-note">CURATED FOR THE CURIOUS · EST. 2026</div>
    </section>
    <section className="benefit-strip"><div className="wrap benefit-grid"><div><span className="benefit-icon"><Truck size={21} /></span><span><b>FREE SHIPPING</b><small>On orders over $75</small></span></div><div><span className="benefit-icon"><PackageCheck size={21} /></span><span><b>GOOD PACKAGING</b><small>Ready for your doorstep</small></span></div><div><span className="benefit-icon"><ShieldCheck size={21} /></span><span><b>SHOP WITH EASE</b><small>Easy 30-day returns</small></span></div><div><span className="benefit-icon"><Check size={21} /></span><span><b>THE GOOD STUFF</b><small>Picked with care, always</small></span></div></div></section>
    <section className="wrap home-section categories-section"><SectionHeading eyebrow="TAKE A LOOK AROUND" title="Find your thing." action="ALL CATEGORIES" to="/categories" /><div className="category-grid">{featured.map((category, index) => <Link key={category.name} to={`/category/${encodeURIComponent(category.name)}`} className={`category-tile category-${category.color}`}><span className="category-index">0{index + 1}</span><span className="category-icon">{category.icon}</span><strong>{category.name}</strong><small>{category.count}</small><ArrowUpRight className="category-arrow" size={18} /></Link>)}</div></section>
    <section className="deals-band"><div className="wrap deals-inner"><div className="deal-head"><span className="deal-mark"><Bolt size={24} fill="currentColor" /></span><div><span className="eyebrow">THE CLOCK IS TICKING</span><h2>Flash finds. Fast.</h2></div><div className="countdown"><small>DEAL DROP ENDS IN</small><div><b>08</b><i>:</i><b>42</b><i>:</i><b>19</b></div><span>HRS &nbsp;&nbsp; MIN &nbsp;&nbsp; SEC</span></div><Link to="/deals" className="button button-yellow">SEE ALL DEALS <ArrowRight size={16} /></Link></div><ProductGrid items={by(['p1','p2','p5','p7'])} /></div></section>
    <section className="wrap home-section"><SectionHeading eyebrow="THE PEOPLE HAVE SPOKEN" title="Crowd favorites." action="SHOP BEST SELLERS" to="/shop?sort=popular" /><ProductGrid items={by(['p4','p8','p17','p10'])} /></section>
    <section className="promo-split wrap"><div className="promo-left"><span className="eyebrow">LITTLE EXTRAS. BIG ENERGY.</span><h2>Your space called.<br />It wants a refresh.</h2><p>Small upgrades, considered details, and pieces that make it feel more you.</p><Link className="button button-dark" to="/category/Home%20%26%20Living">SHOP HOME FINDS <ArrowRight size={17} /></Link><div className="promo-doodle">✳<br /><span>GOOD<br />VIBES</span></div></div><div className="promo-right"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=90" alt="Warm, considered home details and decor" /><span className="promo-corner">A SPACE THAT<br />FEELS LIKE YOU ↗</span></div></section>
    <section className="wrap home-section new-section"><SectionHeading eyebrow="JUST LANDED" title="Fresh on the shelf." action="SEE WHAT'S NEW" to="/shop?sort=newest" /><ProductGrid items={by(['p13','p6','p19','p22'])} /></section>
    <Newsletter />
  </main>
}

function Newsletter() {
  const [sent, setSent] = useState(false)
  const submit = (event) => { event.preventDefault(); setSent(true) }
  return <section className="newsletter-wrap"><div className="wrap newsletter"><div><span className="eyebrow">THE GOOD STUFF, IN YOUR INBOX</span><h2>Be the first to find it.</h2><p>Fresh finds, little surprises, and first dibs on the good deals.</p></div><form onSubmit={submit}><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required /><button className="button button-dark" type="submit">{sent ? 'YOU’RE ON THE LIST ✓' : 'COUNT ME IN'} <ArrowRight size={16} /></button>{sent && <small className="form-success">Thanks for joining the list!</small>}</form><div className="newsletter-stamp">NO SPAM.<br />JUST THE<br /><b>GOOD STUFF.</b></div></div></section>
}

