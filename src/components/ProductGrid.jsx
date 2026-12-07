import ProductCard from './ProductCard.jsx'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function SectionHeading({ eyebrow, title, action, to = '/shop', color = '' }) {
  return <div className={`section-heading ${color}`}><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{action && <Link to={to} className="text-link">{action}<ArrowRight size={16} /></Link>}</div>
}

export default function ProductGrid({ items, emptyMessage = 'No finds here yet. Try another filter.' }) {
  if (!items.length) return <div className="empty-filter"><span>:(</span><p>{emptyMessage}</p></div>
  return <div className="product-grid">{items.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
}
