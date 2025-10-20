'use client'

import { useState } from 'react'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: {
    id: number
    name: string
    price: number
    rating: number
    reviews: number
    image: string
  }
  onAddToCart: (product: any) => void
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [imageError, setImageError] = useState(false)

  const renderStars = (rating: number) => {
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(<span key={i} className={styles.starFull}>★</span>)
      } else if (i < rating) {
        stars.push(<span key={i} className={styles.starHalf}>★</span>)
      } else {
        stars.push(<span key={i} className={styles.starEmpty}>★</span>)
      }
    }
    return stars
  }

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={imageError ? 'https://via.placeholder.com/400x400?text=Product' : product.image}
          alt={product.name}
          onError={() => setImageError(true)}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{product.name}</h3>
        <div className={styles.rating}>
          {renderStars(product.rating)}
          <span className={styles.reviews}>({product.reviews})</span>
        </div>
        <div className={styles.price}>
          <span className={styles.currency}>$</span>
          <span className={styles.amount}>{product.price.toFixed(2)}</span>
        </div>
        <button
          className={styles.addButton}
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
