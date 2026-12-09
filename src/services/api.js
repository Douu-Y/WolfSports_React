import axios from "axios"

const api = axios.create({
    baseURL: process.env.EXPO_PUBLIC_URL_API,
})

let onUnauthorized = null

// Pone o quita el token en todas las peticiones
export const setAuthToken = (token) => {
    if (token) {
        api.defaults.headers.common.Authorization = "Bearer " + token
    } else {
        delete api.defaults.headers.common.Authorization
    }
}

// El provider registra aquí su logout para usarlo cuando el token expire
export const setOnUnauthorized = (fn) => {
    onUnauthorized = fn
}

// La API responde los errores como { error: "mensaje" }
export const getErrorMessage = (error) =>
    error.response?.data?.error || "No se pudo conectar con el servidor"

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url || ""
        // 401 fuera del login = token vencido o inválido
        if (error.response?.status === 401 && !url.includes("/auth/login") && onUnauthorized) {
            onUnauthorized()
        }
        return Promise.reject(error)
    }
)

export default api