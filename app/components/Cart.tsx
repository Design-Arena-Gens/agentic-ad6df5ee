'use client'

import styles from './Cart.module.css'

interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

interface CartProps {
  items: CartItem[]
  onClose: () => void
  onUpdateQuantity: (id: number, quantity: number) => void
  onRemove: (id: number) => void
}

export default function Cart({ items, onClose, onUpdateQuantity, onRemove }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.cart} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Shopping Cart</h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <path d="M16 20L24 56H64L72 20H16Z" stroke="#ccc" strokeWidth="3"/>
              <circle cx="28" cy="68" r="4" fill="#ccc"/>
              <circle cx="60" cy="68" r="4" fill="#ccc"/>
            </svg>
            <h3>Your cart is empty</h3>
            <p>Add items to get started</p>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map(item => (
                <div key={item.id} className={styles.item}>
                  <img src={item.image} alt={item.name} />
                  <div className={styles.itemDetails}>
                    <h3>{item.name}</h3>
                    <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                    <div className={styles.quantity}>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className={styles.removeButton}
                    onClick={() => onRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.summary}>
              <div className={styles.summaryRow}>
                <span>Subtotal ({items.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className={styles.summaryRow}>
                <span>Estimated Tax:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className={styles.summaryTotal}>
                <span>Order Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className={styles.checkoutButton}>
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
