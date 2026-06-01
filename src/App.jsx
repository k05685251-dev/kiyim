import React, { useState } from 'react'

const products = [
  { id:1, title:"Fjallraven Foldsack No.1 Backpack", price:109.95, category:"men's clothing", image:"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png", rating:{rate:3.9,count:120} },
  { id:2, title:"Mens Casual Premium Slim Fit T-Shirts", price:22.3, category:"men's clothing", image:"https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png", rating:{rate:4.1,count:259} },
  { id:3, title:"Mens Cotton Jacket", price:55.99, category:"men's clothing", image:"https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png", rating:{rate:4.7,count:500} },
  { id:4, title:"Mens Casual Slim Fit", price:15.99, category:"men's clothing", image:"https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png", rating:{rate:2.1,count:430} },
  { id:5, title:"John Hardy Women's Naga Dragon Bracelet", price:695, category:"jewelery", image:"https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png", rating:{rate:4.6,count:400} },
  { id:6, title:"Solid Gold Petite Micropave", price:168, category:"jewelery", image:"https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png", rating:{rate:3.9,count:70} },
  { id:7, title:"White Gold Plated Princess Ring", price:9.99, category:"jewelery", image:"https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png", rating:{rate:3,count:400} },
  { id:8, title:"Pierced Owl Rose Gold Plated Earrings", price:10.99, category:"jewelery", image:"https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png", rating:{rate:1.9,count:100} },
  { id:9, title:"WD 2TB Elements Portable Hard Drive", price:64, category:"electronics", image:"https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png", rating:{rate:3.3,count:203} },
  { id:10, title:"SanDisk SSD PLUS 1TB Internal SSD", price:109, category:"electronics", image:"https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png", rating:{rate:2.9,count:470} },
  { id:11, title:"Silicon Power 256GB SSD 3D NAND A55", price:109, category:"electronics", image:"https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png", rating:{rate:4.8,count:319} },
  { id:12, title:"WD 4TB Gaming Drive for PS4", price:114, category:"electronics", image:"https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png", rating:{rate:4.8,count:400} },
  { id:13, title:'Acer SB220Q 21.5" Full HD IPS Monitor', price:599, category:"electronics", image:"https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png", rating:{rate:2.9,count:250} },
  { id:14, title:'Samsung 49" CHG90 144Hz Curved Monitor', price:999.99, category:"electronics", image:"https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png", rating:{rate:2.2,count:140} },
  { id:15, title:"BIYLACLESEN Women's 3-in-1 Snowboard Jacket", price:56.99, category:"women's clothing", image:"https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png", rating:{rate:2.6,count:235} },
  { id:16, title:"Lock and Love Women's Faux Leather Jacket", price:29.95, category:"women's clothing", image:"https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png", rating:{rate:2.9,count:340} },
  { id:17, title:"Rain Jacket Women Windbreaker Raincoat", price:39.99, category:"women's clothing", image:"https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png", rating:{rate:3.8,count:679} },
  { id:18, title:"MBJ Women's Solid Short Sleeve V-Neck", price:9.85, category:"women's clothing", image:"https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png", rating:{rate:4.7,count:130} },
  { id:19, title:"Opna Women's Short Sleeve Moisture Tee", price:7.95, category:"women's clothing", image:"https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png", rating:{rate:4.5,count:146} },
  { id:20, title:"DANVOUY Womens T Shirt Casual Cotton", price:12.99, category:"women's clothing", image:"https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png", rating:{rate:3.6,count:145} },
]

const categories = ['all', ...new Set(products.map(p => p.category))]
const RED = '#E24B4A'

function Stars({ rate }) {
  const full = Math.round(rate)
  return (
    <span style={{ fontSize: 10, color: '#aaa' }}>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)} {rate.toFixed(1)}
    </span>
  )
}

function CartModal({ cart, onClose }) {
  const counts = {}
  cart.forEach(id => counts[id] = (counts[id] || 0) + 1)
  const entries = Object.entries(counts)
  const total = entries.reduce((s, [id, qty]) => {
    const p = products.find(x => x.id == id)
    return s + (p ? p.price * qty : 0)
  }, 0)

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
        zIndex: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'
      }}
    >
      <div style={{
        background: '#fff', borderRadius: '16px 16px 0 0', padding: 20,
        width: '100%', maxWidth: 420, maxHeight: '80vh', overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 16, fontWeight: 500 }}>Savat</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: '#888' }}>✕</button>
        </div>

        {!entries.length ? (
          <div style={{ textAlign: 'center', padding: 24, color: '#aaa', fontSize: 14 }}>Savat bo'sh</div>
        ) : (
          <>
            {entries.map(([id, qty]) => {
              const p = products.find(x => x.id == id)
              if (!p) return null
              return (
                <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '0.5px solid #eee' }}>
                  <img src={p.image} alt={p.title} style={{ width: 44, height: 44, objectFit: 'contain', background: '#f5f5f3', borderRadius: 8, padding: 4, flexShrink: 0 }} />
                  <span style={{ flex: 1, fontSize: 12, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {p.title}{qty > 1 ? ` x${qty}` : ''}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 500, flexShrink: 0 }}>${(p.price * qty).toFixed(2)}</span>
                </div>
              )
            })}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0 0', fontWeight: 500, fontSize: 15 }}>
              <span>Jami</span><span>${total.toFixed(2)}</span>
            </div>
            <button style={{ width: '100%', marginTop: 14, padding: 12, background: RED, color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 500, cursor: 'pointer' }}>
              Buyurtma berish
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(false)

  const filtered = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory)

  const addToCart = (id) => {
    setCart(prev => [...prev, id])
    setToast(true)
    setTimeout(() => setToast(false), 1800)
  }

  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', background: '#f9f9f7' }}>

      {/* Topbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 20px', background: '#fff', borderBottom: '0.5px solid #e5e5e2',
        position: 'sticky', top: 0, zIndex: 20
      }}>
        <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: -0.5 }}>
          fake<span style={{ color: RED }}>store</span>
        </div>
        <button
          onClick={() => setCartOpen(true)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px',
            border: '0.5px solid #ccc', borderRadius: 20, background: 'transparent',
            cursor: 'pointer', fontSize: 13
          }}
        >
          🛍 Cart
          <span style={{
            background: RED, color: '#fff', borderRadius: '50%',
            width: 18, height: 18, fontSize: 11, display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontWeight: 600
          }}>
            {cart.length}
          </span>
        </button>
      </div>

      {/* Filters — gorizontal scroll (mobilda) */}
      <div style={{
        display: 'flex', gap: 6, padding: '10px 20px',
        overflowX: 'auto', borderBottom: '0.5px solid #e5e5e2',
        background: '#fff', WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none'
      }}>
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            style={{
              padding: '5px 14px', borderRadius: 20, fontSize: 13,
              cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0, border: '0.5px solid',
              borderColor: activeCategory === c ? RED : '#ddd',
              background: activeCategory === c ? RED : 'transparent',
              color: activeCategory === c ? '#fff' : '#666',
            }}
          >
            {c === 'all' ? 'Barchasi' : c}
          </button>
        ))}
      </div>

      {/* Grid — 2 ustun mobilda, auto noutbokda */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: 10, padding: '16px 20px'
      }}>
        {filtered.map(p => (
          <div key={p.id} style={{
            background: '#fff', border: '0.5px solid #e5e5e2',
            borderRadius: 12, overflow: 'hidden'
          }}>
            <div style={{
              aspectRatio: '1/1', display: 'flex', alignItems: 'center',
              justifyContent: 'center', background: '#f5f5f3', padding: 14
            }}>
              <img src={p.image} alt={p.title} loading="lazy"
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
            <div style={{ padding: 10 }}>
              <div style={{ fontSize: 10, color: '#aaa', textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 3 }}>
                {p.category}
              </div>
              <div style={{
                fontSize: 12, fontWeight: 500, lineHeight: 1.4, marginBottom: 8, minHeight: 33,
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
              }}>
                {p.title}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>${p.price.toFixed(2)}</span>
                <button
                  onClick={() => addToCart(p.id)}
                  style={{
                    width: 30, height: 30, borderRadius: '50%', background: RED,
                    border: 'none', color: '#fff', cursor: 'pointer', fontSize: 20,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}
                >+</button>
              </div>
              <Stars rate={p.rating.rate} />
            </div>
          </div>
        ))}
      </div>

      {/* Cart Modal */}
      {cartOpen && <CartModal cart={cart} onClose={() => setCartOpen(false)} />}

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
          background: '#fff', border: '0.5px solid #ddd', borderRadius: 8,
          padding: '9px 18px', fontSize: 13, boxShadow: '0 2px 12px rgba(0,0,0,0.12)',
          whiteSpace: 'nowrap', zIndex: 99
        }}>
          ✓ Savatga qo'shildi!
        </div>
      )}
    </div>
  )
}