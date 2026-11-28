
import { ShoppingBag } from 'lucide-react'

function Products() {
  const products = [
    { id: 1, name: 'Headphones', price: '₹1,499' },
    { id: 2, name: 'Smart Watch', price: '₹2,499' },
    { id: 3, name: 'Wireless Mouse', price: '₹799' }
  ]

  return (
    <section className="page">
      <h1>Our Products</h1>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <ShoppingBag size={40} />
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Products
