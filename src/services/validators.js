// Entero mayor a 0 (por ejemplo, el precio)
export const isPositiveInt = (value) => /^\d+$/.test(String(value).trim()) && Number(value) > 0

// Entero de 0 en adelante (por ejemplo, el stock)
export const isNonNegativeInt = (value) => /^\d+$/.test(String(value).trim())

// URL que empieza con http:// o https://
export const isUrl = (value) => /^https?:\/\/\S+\.\S+$/i.test(String(value).trim())

// Correo con formato texto@texto.texto
export const isEmail = (value) => /^\S+@\S+\.\S+$/.test(String(value).trim())

// Fecha AAAA-MM-DD que exista de verdad (rechaza 2026-02-31)
export const isDate = (value) => {
    const v = String(value).trim()
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
    const d = new Date(v)
    return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v
}