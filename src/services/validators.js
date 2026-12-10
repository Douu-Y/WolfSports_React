// Entero mayor a 0 (por ejemplo, el precio)
export const isPositiveInt = (value) => /^\d+$/.test(String(value).trim()) && Number(value) > 0

// Entero de 0 en adelante (por ejemplo, el stock)
export const isNonNegativeInt = (value) => /^\d+$/.test(String(value).trim())

// URL que empieza con http:// o https://
export const isUrl = (value) => /^https?:\/\/\S+\.\S+$/i.test(String(value).trim())