import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"
import { setAuthToken, setOnUnauthorized } from "../src/services/api"

const AuthContext = createContext(null)

const SESSION_KEY = "@session"

export function AuthProvider({ children }) {
    // null = sin sesión, objeto = usuario logueado
    const [isSession, setIsSession] = useState(null)
    // true mientras se revisa si había una sesión guardada
    const [loading, setLoading] = useState(true)

    // Borra la sesión de memoria, del token y del almacenamiento
    const logout = async () => {
        setAuthToken(null)
        setIsSession(null)
        try {
            await AsyncStorage.removeItem(SESSION_KEY)
        } catch (error) {
            console.error(error)
        }
    }

    // Guarda el token y el usuario que devuelve POST /auth/login
    const login = async ({ token, usuario }) => {
        setAuthToken(token)
        setIsSession(usuario)
        try {
            await AsyncStorage.setItem(SESSION_KEY, JSON.stringify({ token, usuario }))
        } catch (error) {
            console.error(error)
        }
    }

    // Al abrir la app, recupera la sesión guardada
    useEffect(() => {
        const loadSession = async () => {
            try {
                const saved = await AsyncStorage.getItem(SESSION_KEY)
                if (saved) {
                    const { token, usuario } = JSON.parse(saved)
                    setAuthToken(token)
                    setIsSession(usuario)
                }
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }
        loadSession()
    }, [])

    // Si la API responde 401 (token vencido), cierra la sesión
    useEffect(() => {
        setOnUnauthorized(logout)
    }, [])

    const isAdmin = isSession?.rol === "admin"

    return (
        <AuthContext.Provider
            value={{
                isSession,
                isAdmin,
                // Solo el admin puede crear y editar
                canWrite: isAdmin,
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const AuthSession = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("AuthSession debe usarse dentro de <AuthProvider>")
    }
    return context
}