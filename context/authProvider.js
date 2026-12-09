import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"
import { Alert } from "react-native"
import { setAuthToken, setOnUnauthorized } from "../src/services/api"
import { notify } from "../src/services/notify"

const AuthContext = createContext(null)

const SESSION_KEY = "@session"

// VALIDACIÓN: revisa que el token sea un texto no vacío
const tokenValido = (token) => typeof token === "string" && token.trim().length > 0

// VALIDACIÓN: revisa si la fecha de expiración (expira_en) ya pasó.
// Solo se valida si expira_en es un texto con fecha válida; si no, no se considera vencida.
const sesionVencida = (expira_en) => {
    if (typeof expira_en !== "string") return false
    const fecha = new Date(expira_en).getTime()
    if (isNaN(fecha)) return false
    return fecha <= Date.now()
}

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

    // Guarda el token, el usuario y la fecha de expiración que devuelve POST /auth/login
    const login = async ({ token, usuario, expira_en }) => {
        setAuthToken(token)
        setIsSession(usuario)
        try {
            await AsyncStorage.setItem(SESSION_KEY, JSON.stringify({ token, usuario, expira_en }))
        } catch (error) {
            console.error(error)
        }
    }

    // Al abrir la app, recupera la sesión guardada y la valida
    useEffect(() => {
        const loadSession = async () => {
            try {
                const saved = await AsyncStorage.getItem(SESSION_KEY)
                if (saved) {
                    const { token, usuario, expira_en } = JSON.parse(saved)

                    // VALIDACIÓN: el token y el usuario guardados deben ser válidos
                    if (!tokenValido(token) || !usuario || typeof usuario !== "object") {
                        await AsyncStorage.removeItem(SESSION_KEY)
                        return
                    }

                    // VALIDACIÓN: si la sesión ya venció, se borra y se avisa
                    if (sesionVencida(expira_en)) {
                        await AsyncStorage.removeItem(SESSION_KEY)
                        // Notificación de error: sesión expirada
                        Alert.alert("Sesión expirada", "Tu sesión venció, inicia sesión de nuevo")
                        return
                    }

                    setAuthToken(token)
                    setIsSession(usuario)
                }
            } catch (error) {
                console.error(error)
                // Si lo guardado está dañado, se elimina para no quedar bloqueada
                await AsyncStorage.removeItem(SESSION_KEY).catch(() => {})
            } finally {
                setLoading(false)
            }
        }
        loadSession()
    }, [])

    // Si la API responde 401 (token vencido), avisa y cierra la sesión
    useEffect(() => {
        setOnUnauthorized(() => {
            // Notificación de error: el servidor rechazó el token
            Alert.alert("Sesión expirada", "Tu sesión venció, inicia sesión de nuevo")
            logout()
        })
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