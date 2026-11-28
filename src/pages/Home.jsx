
import { Link } from 'react-router-dom'
import { ShoppingBag, Truck, ShieldCheck } from 'lucide-react'

function Home() {
  return (
    <section className="home">
      <div className="hero">
        <p className="tagline">WELCOME TO SHOPLITE</p>

        <h1>
          Discover Products.
          <br />
          <span>Enjoy Shopping.</span>
        </h1>

        <p>
          Find amazing products at affordable prices.
          Your favourite shopping experience starts here.
        </p>

        <Link to="/products" className="btn">
          Shop Now <ShoppingBag size={18} />
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <Truck size={32} />
          <h3>Fast Delivery</h3>
          <p>Get your products delivered quickly.</p>
        </div>

        <div className="feature-card">
          <ShieldCheck size={32} />
          <h3>Secure Shopping</h3>
          <p>Enjoy a safe shopping experience.</p>
        </div>

        <div className="feature-card">
          <ShoppingBag size={32} />
          <h3>Quality Products</h3>
          <p>Explore products you'll love.</p>
        </div>
      </div>
    </section>
  )
}

export default Home
