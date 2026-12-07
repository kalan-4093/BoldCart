import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const StoreContext = createContext(null)
const readStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('boldcart-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('boldcart-wishlist', []))

  useEffect(() => { localStorage.setItem('boldcart-cart', JSON.stringify(cart)) }, [cart])
  useEffect(() => { localStorage.setItem('boldcart-wishlist', JSON.stringify(wishlist)) }, [wishlist])

  const value = useMemo(() => {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const addToCart = (product, quantity = 1) => setCart((current) => {
      const found = current.find((item) => item.id === product.id)
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...product, quantity }]
    })
    const changeQuantity = (id, delta) => setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0))
    const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id))
    const clearCart = () => setCart([])
    const toggleWishlist = (product) => setWishlist((current) => current.some((item) => item.id === product.id)
      ? current.filter((item) => item.id !== product.id)
      : [...current, product])
    const isWishlisted = (id) => wishlist.some((item) => item.id === id)
    const removeFromWishlist = (id) => setWishlist((current) => current.filter((item) => item.id !== id))
    const moveToCart = (product) => { addToCart(product); removeFromWishlist(product.id) }
    return { cart, wishlist, cartCount, wishlistCount: wishlist.length, subtotal, addToCart, changeQuantity, removeFromCart, clearCart, toggleWishlist, isWishlisted, removeFromWishlist, moveToCart }
  }, [cart, wishlist])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside StoreProvider')
  return context
}
