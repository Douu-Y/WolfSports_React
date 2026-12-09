import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"
import { AuthSession } from "./authProvider"

const CartContext = createContext(null)

// Cada usuario tiene su propio carrito guardado
const cartKey = (userKey) => "@cart_" + userKey

export function CartProvider({ children }) {
    const { isSession } = AuthSession()
    // Lista de artículos del carrito: { key, tipo, itemId, nombre, precio, imagen, max, cantidad }
    const [items, setItems] = useState([])
    // false mientras se carga el carrito guardado (evita pisarlo con una lista vacía)
    const [ready, setReady] = useState(false)

    const userKey = isSession?.id ?? isSession?.email

    // Al iniciar sesión (o cambiar de usuario) carga su carrito
    useEffect(() => {
        let cancelled = false
        setReady(false)
        setItems([])

        if (!userKey) return

        const loadCart = async () => {
            try {
                const saved = await AsyncStorage.getItem(cartKey(userKey))
                if (!cancelled && saved) {
                    const list = JSON.parse(saved).map((p) => ({
                        ...p,
                        key: p.key || p.tipo + "-" + p.itemId,
                        cantidad: p.cantidad || 1,
                    }))
                    setItems(list)
                }
            } catch (error) {
                console.error(error)
            } finally {
                if (!cancelled) setReady(true)
            }
        }
        loadCart()

        return () => {
            cancelled = true
        }
    }, [userKey])

    // Cada cambio en el carrito se guarda en AsyncStorage
    useEffect(() => {
        if (!ready || !userKey) return
        AsyncStorage.setItem(cartKey(userKey), JSON.stringify(items)).catch((error) => console.error(error))
    }, [items, ready, userKey])

    // item = { tipo, itemId, nombre, precio (opcional), imagen (opcional), max (opcional) }
    // Si ya está en el carrito, suma 1 a la cantidad
    const addItem = (item) => {
        const key = item.tipo + "-" + item.itemId

        setItems((prev) => {
            const found = prev.find((p) => p.key === key)

            if (found) {
                // No pasa del stock disponible
                if (found.max != null && found.cantidad >= found.max) return prev
                return prev.map((p) => (p.key === key ? { ...p, cantidad: p.cantidad + 1 } : p))
            }

            if (item.max != null && item.max < 1) return prev
            return [{ ...item, key, cantidad: 1 }, ...prev]
        })
    }

    const increase = (key) => {
        setItems((prev) =>
            prev.map((p) => {
                if (p.key !== key) return p
                if (p.max != null && p.cantidad >= p.max) return p
                return { ...p, cantidad: p.cantidad + 1 }
            })
        )
    }

    // Si la cantidad llega a 0, se quita del carrito
    const decrease = (key) => {
        setItems((prev) =>
            prev.flatMap((p) => {
                if (p.key !== key) return [p]
                return p.cantidad > 1 ? [{ ...p, cantidad: p.cantidad - 1 }] : []
            })
        )
    }

    const removeItem = (key) => {
        setItems((prev) => prev.filter((p) => p.key !== key))
    }

    // También se usa al finalizar la compra: borra todo
    const clearCart = () => setItems([])

    const count = items.reduce((sum, p) => sum + p.cantidad, 0)
    const total = items.reduce((sum, p) => sum + (p.precio || 0) * p.cantidad, 0)

    return (
        <CartContext.Provider value={{ items, count, total, addItem, increase, decrease, removeItem, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => {
    const context = useContext(CartContext)
    if (!context) {
        throw new Error("useCart debe usarse dentro de <CartProvider>")
    }
    return context
}