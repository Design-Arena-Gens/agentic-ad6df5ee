'use client'

import { useState } from 'react'
import ProductCard from './ProductCard'
import styles from './ProductGrid.module.css'

const products = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    rating: 4.5,
    reviews: 2847,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    category: 'Electronics'
  },
  {
    id: 2,
    name: 'Smart Watch Fitness Tracker',
    price: 129.99,
    rating: 4.3,
    reviews: 1523,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    category: 'Electronics'
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    price: 39.99,
    rating: 4.7,
    reviews: 892,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    category: 'Bags'
  },
  {
    id: 4,
    name: 'USB-C Hub Adapter',
    price: 29.99,
    rating: 4.4,
    reviews: 3241,
    image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400',
    category: 'Electronics'
  },
  {
    id: 5,
    name: 'Wireless Mouse',
    price: 24.99,
    rating: 4.6,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    category: 'Electronics'
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    price: 89.99,
    rating: 4.8,
    reviews: 4102,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    category: 'Electronics'
  },
  {
    id: 7,
    name: 'Portable Charger 20000mAh',
    price: 34.99,
    rating: 4.5,
    reviews: 2156,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400',
    category: 'Electronics'
  },
  {
    id: 8,
    name: 'LED Desk Lamp',
    price: 45.99,
    rating: 4.4,
    reviews: 678,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
    category: 'Home'
  },
  {
    id: 9,
    name: 'Water Bottle Insulated',
    price: 19.99,
    rating: 4.7,
    reviews: 5421,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',
    category: 'Sports'
  },
  {
    id: 10,
    name: 'Yoga Mat Premium',
    price: 29.99,
    rating: 4.6,
    reviews: 3892,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400',
    category: 'Sports'
  },
  {
    id: 11,
    name: 'Phone Stand Adjustable',
    price: 14.99,
    rating: 4.5,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1600087626120-062700394a01?w=400',
    category: 'Accessories'
  },
  {
    id: 12,
    name: 'Bluetooth Speaker',
    price: 49.99,
    rating: 4.7,
    reviews: 2987,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
    category: 'Electronics'
  }
]

interface ProductGridProps {
  onAddToCart: (product: any) => void
  searchQuery: string
}

export default function ProductGrid({ onAddToCart, searchQuery }: ProductGridProps) {
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <h2>Welcome to Amazon Clone</h2>
          <p>Shop the best deals on electronics, home goods, and more</p>
        </div>
      </div>

      <div className={styles.grid}>
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className={styles.noResults}>
          <h3>No products found</h3>
          <p>Try searching for something else</p>
        </div>
      )}
    </div>
  )
}
