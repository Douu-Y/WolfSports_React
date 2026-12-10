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
// VALIDACIÓN: distingue el mensaje de la API, el tiempo agotado y la falta de conexión
export const getErrorMessage = (error) => {
    // Mensaje que envía la API (por ejemplo, datos inválidos o credenciales incorrectas)
    if (error.response?.data?.error) return error.response.data.error
    // Mensaje propio creado en el interceptor (por ejemplo, falta de token)
    if (error.message === "SIN_TOKEN") return "No has iniciado sesión"
    // La petición tardó demasiado
    if (error.code === "ECONNABORTED") return "El servidor tardó demasiado en responder"
    // No hubo respuesta del servidor: probablemente sin internet o servidor caído
    if (!error.response) return "No se pudo conectar con el servidor"
    return "Ocurrió un error inesperado"
}

// VALIDACIÓN DE TOKEN: antes de enviar cualquier petición (menos el login)
// se revisa que exista un token guardado
api.interceptors.request.use((config) => {
    const url = config.url || ""
    const esLogin = url.includes("/auth/login")
    const token = api.defaults.headers.common.Authorization

    if (!esLogin && !token) {
        // Se cancela la petición y se rechaza con un error propio
        return Promise.reject(new Error("SIN_TOKEN"))
    }
    return config
})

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