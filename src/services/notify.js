// Alertas propias (con estilos) que funcionan igual en web y en celular.
// notify solo guarda el mensaje; <AlertHost /> es quien lo dibuja.
let queue = []
const listeners = new Set()

const emit = () => listeners.forEach((listener) => listener(queue[0] || null))

export const subscribe = (listener) => {
    listeners.add(listener)
    listener(queue[0] || null)
    return () => listeners.delete(listener)
}

export const closeAlert = () => {
    queue = queue.slice(1)
    emit()
}

const show = (type, title, message) => {
    // No repite una alerta igual que ya está esperando
    if (queue.some((a) => a.title === title && a.message === message)) return
    queue = [...queue, { type, title, message }]
    emit()
}

// Se puede usar como notify(titulo, mensaje), notify.success(...) o notify.error(...)
export const notify = (title, message) => show("info", title, message)
notify.success = (title, message) => show("success", title, message)
notify.error = (title, message) => show("error", title, message)