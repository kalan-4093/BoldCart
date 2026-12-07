import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories, products } from '../data/products.js'

export default function Categories() {
  return <main className="wrap categories-page"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>Categories</div><div className="page-intro"><span className="eyebrow">A LITTLE BIT OF EVERYTHING</span><h1>Pick your<br /><span>playground.</span></h1><p>Ten corners of the internet, full of things worth finding.</p></div><div className="all-category-grid">{categories.map((category, index) => { const count = products.filter((p) => p.category === category.name).length; const product = products.find((p) => p.category === category.name); return <Link key={category.name} to={`/category/${encodeURIComponent(category.name)}`} className={`all-category-card category-${category.color}`}><span className="category-index">0{index + 1} / 10</span><span className="all-category-icon">{category.icon}</span><div><h2>{category.name}</h2><span>{count} finds to explore</span></div>{product && <img src={product.image} alt="" loading="lazy" />}<ArrowUpRight className="all-category-arrow" size={20} /></Link> })}</div><div className="category-footer-note"><span>✳</span><p>Haven't found your thing yet?<br /><Link to="/shop">There are more finds where these came from →</Link></p></div></main>
}
