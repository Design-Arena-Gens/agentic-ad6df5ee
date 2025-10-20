'use client'

import { useState } from 'react'
import styles from './Header.module.css'

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
  onSearch: (query: string) => void
}

export default function Header({ cartCount, onCartClick, onSearch }: HeaderProps) {
  const [searchInput, setSearchInput] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(searchInput)
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <div className={styles.logo}>
          <h1>amazon</h1>
        </div>

        <form className={styles.searchBar} onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </form>

        <div className={styles.headerRight}>
          <div className={styles.account}>
            <span>Hello, Sign in</span>
            <strong>Account & Lists</strong>
          </div>
          <div className={styles.orders}>
            <span>Returns</span>
            <strong>& Orders</strong>
          </div>
          <div className={styles.cart} onClick={onCartClick}>
            <div className={styles.cartIcon}>
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <path d="M8 10L12 28H32L36 10H8Z" stroke="white" strokeWidth="2"/>
                <circle cx="14" cy="34" r="2" fill="white"/>
                <circle cx="30" cy="34" r="2" fill="white"/>
              </svg>
              {cartCount > 0 && (
                <span className={styles.cartCount}>{cartCount}</span>
              )}
            </div>
            <strong>Cart</strong>
          </div>
        </div>
      </div>

      <nav className={styles.nav}>
        <a href="#">All</a>
        <a href="#">Today's Deals</a>
        <a href="#">Customer Service</a>
        <a href="#">Registry</a>
        <a href="#">Gift Cards</a>
        <a href="#">Sell</a>
      </nav>
    </header>
  )
}
