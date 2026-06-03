import { useState } from 'react'
import ThreeScene from './ThreeScene'

const hotspots = [
  {
    id: 'living-room',
    title: 'Living Room',
    description: 'Spacious premium living hall with marble flooring, floor-to-ceiling glass windows, and direct patio access.',
    price: '₹1.2 Cr onwards'
  },
  {
    id: 'kitchen',
    title: 'Modular Kitchen',
    description: 'Smart space-saving modular kitchen with quartz countertop, high-end fittings, and sleek cabinet storage systems.',
    price: '₹12 Lakh onwards'
  },
  {
    id: 'balcony',
    title: 'Cozy Balcony',
    description: 'Open-air sit-out area with green planters, wooden deck flooring, and beautiful morning coffee views.',
    price: '₹5 Lakh onwards'
  },
  {
    id: 'penthouse',
    title: 'Luxury Penthouse',
    description: 'Bespoke duplex penthouse featuring double-height lounge, private elevator, automated lights, and private terrace entry.',
    price: '₹2.5 Cr onwards'
  },
  {
    id: 'roof',
    title: 'Sky Rooftop Garden',
    description: 'Exclusive rooftop lounge featuring artificial turf, customized wooden pergola seating, and 360-degree skyline views.',
    price: '₹18 Lakh onwards'
  }
]

export default function App() {
  const [selected, setSelected] = useState(hotspots[0])
  const [autoRotate, setAutoRotate] = useState(true)

  // AI-generated message generator for WhatsApp redirection
  const getWhatsAppUrl = (item) => {
    const phone = "919511338109"
    const message = `Hello 99 Bricks! I am interested in inquiring about the *${item.title}* shown in your 3D Interactive Showcase (Estimated: *${item.price}*). Please share more details, pricing brochures, and floor plans. Thank you!`
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  }

  const waUrl = getWhatsAppUrl(selected)

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-area">
          <div className="logo-wrap">
            <img src="/logo.svg" alt="99 Bricks" className="brand-logo" />
          </div>
          <div>
            <p className="brand">99 Bricks</p>
            <h1>Discover premium homes with 3D tours</h1>
            <p className="subtitle">A modern property experience designed for Indian buyers and investors.</p>
          </div>
        </div>
        <div className="contact-badge">
          <strong>WhatsApp / Call:</strong>
          <a href={waUrl} target="_blank" rel="noopener noreferrer">+91 95113 38109</a>
        </div>
      </header>

      <main className="layout">
        <section className="viewer-panel">
          {/* 3D Canvas Scene */}
          <ThreeScene
            selectedId={selected.id}
            onSelect={(id) => setSelected(hotspots.find((h) => h.id === id))}
            autoRotate={autoRotate}
            setAutoRotate={setAutoRotate}
          />

          {/* Horizontal Overlay Tabs */}
          <div className="viewer-tabs">
            {hotspots.map((h) => (
              <button
                key={h.id}
                className={`viewer-tab-btn ${selected.id === h.id ? 'active' : ''}`}
                onClick={() => setSelected(h)}
              >
                {h.title}
              </button>
            ))}
          </div>
        </section>

        <aside className="info-panel">
          <div className="info-card">
            <h2>Interactive 3D Tour</h2>
            <ul>
              <li>Continuous 24/7 rotating model view</li>
              <li>Pivoting smooth zoom & target focus transitions</li>
              <li>Hotspots for interior, kitchen, terrace & balcony</li>
            </ul>
          </div>

          <div className="info-card selected">
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
            <p className="price">Estimated: {selected.price}</p>
            
            {/* Direct WhatsApp Call to Action */}
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-cta-btn">
              <svg className="whatsapp-icon" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.45L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.528 2.01 14.07 1.006 11.43 1.006c-5.436 0-9.863 4.37-9.867 9.8-.001 1.957.51 3.869 1.485 5.58L2.08 22.04l5.807-1.516c-1.633.97-2.736.637-1.24 1.63z" />
                <path d="M17.472 14.382c-.301-.15-1.781-.879-2.053-.978-.271-.1-.47-.15-.668.15-.198.3-.765.967-.937 1.161-.173.195-.347.22-.649.07-3.02-1.51-4.225-2.585-5.913-5.474-.173-.298-.035-.46.115-.609.135-.133.3-.347.45-.52.149-.174.199-.298.299-.497.1-.2.05-.374-.025-.524-.075-.15-.668-1.609-.916-2.203-.242-.581-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.781-.728 2.03-1.43.25-.702.25-1.303.175-1.43-.075-.127-.272-.201-.573-.352z" />
              </svg>
              Inquire on WhatsApp
            </a>
          </div>

          <div className="info-card form-card">
            <h2>Request a Site Visit</h2>
            <form action="https://formspree.io/f/your-form-id" method="POST">
              <label>
                Name
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input name="email" type="email" placeholder="Your email" required />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" placeholder="+91 9XXXXXXXXX" required />
              </label>
              <label>
                Message
                <textarea name="message" rows="4" placeholder="Your property query" required />
              </label>
              <button type="submit">Send Inquiry</button>
            </form>
          </div>
        </aside>
      </main>

      <footer className="footer-bar">
        <p>Designed for Indian buyers. GST, home loan assistance and site visits available on request.</p>
      </footer>
    </div>
  )
}
