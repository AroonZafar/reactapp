import { useState } from 'react'
import './Menu.css'

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('chicken')

  const menuItems = {
    chicken: [
      { id: 1, name: 'Classic Flame Chicken', price: '$9.99', desc: 'Juicy chicken breast grilled to perfection with signature spices' },
      { id: 2, name: 'Extra Spicy Flame', price: '$10.99', desc: 'For the brave! Extra hot with our secret chili blend' },
      { id: 3, name: 'Honey Flame Chicken', price: '$10.99', desc: 'Sweet and spicy combination that melts in your mouth' },
      { id: 4, name: 'Teriyaki Flame', price: '$11.99', desc: 'Asian-inspired grilled chicken with teriyaki glaze' },
    ],
    wings: [
      { id: 5, name: 'Spicy Buffalo Wings', price: '$8.99', desc: 'Classic buffalo sauce with our signature heat' },
      { id: 6, name: 'Garlic Flame Wings', price: '$8.99', desc: 'Crispy wings coated in garlic and hot spices' },
      { id: 7, name: 'BBQ Flame Wings', price: '$8.99', desc: 'Smoky BBQ with a spicy kick' },
      { id: 8, name: 'Lemon Pepper Wings', price: '$9.99', desc: 'Zesty lemon and cracked black pepper blend' },
    ],
    sides: [
      { id: 9, name: 'Crispy Fries', price: '$3.99', desc: 'Golden and perfectly seasoned with our spice dust' },
      { id: 10, name: 'Onion Rings', price: '$4.99', desc: 'Thick-cut onion rings, fried until golden brown' },
      { id: 11, name: 'Coleslaw', price: '$2.99', desc: 'Fresh, crunchy coleslaw to cool down the heat' },
      { id: 12, name: 'Mac & Cheese', price: '$5.99', desc: 'Creamy, cheesy goodness' },
    ],
    drinks: [
      { id: 13, name: 'Mango Flame Cooler', price: '$3.99', desc: 'Tropical mango with a hint of spice' },
      { id: 14, name: 'Iced Mint Lemonade', price: '$2.99', desc: 'Refreshing lemonade with fresh mint' },
      { id: 15, name: 'Spiced Iced Tea', price: '$2.99', desc: 'Cool iced tea with warming spices' },
      { id: 16, name: 'Flame Cola', price: '$2.49', desc: 'Cold cola to pair with your meal' },
    ],
  }

  const categories = [
    { id: 'chicken', label: '🍗 Chicken', emoji: '🔥' },
    { id: 'wings', label: '🍗 Wings', emoji: '⚡' },
    { id: 'sides', label: '🍟 Sides', emoji: '✨' },
    { id: 'drinks', label: '🥤 Drinks', emoji: '❄️' },
  ]

  return (
    <div className="menu">
      <div className="menu-header">
        <h1>ChickoFlame Menu</h1>
        <p>Explore our carefully crafted selection of flame-grilled delights</p>
      </div>

      <div className="menu-categories">
        {categories.map((cat, idx) => (
          <button
            key={cat.id}
            className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
            style={{ '--delay': `${idx * 0.1}s` }}
          >
            <span className="emoji">{cat.emoji}</span>
            {cat.label}
          </button>
        ))}
      </div>

      <div className="menu-items">
        {menuItems[selectedCategory].map((item, idx) => (
          <div
            key={item.id}
            className="menu-item"
            style={{ '--item-delay': `${idx * 0.1}s` }}
          >
            <div className="item-header">
              <h3>{item.name}</h3>
              <span className="item-price">{item.price}</span>
            </div>
            <p>{item.desc}</p>
            <button className="add-btn">Add to Order</button>
          </div>
        ))}
      </div>
    </div>
  )
}
