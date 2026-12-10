import { useEffect, useRef, useState } from "react"
import { Modal, Pressable, Text } from "react-native"
import { closeAlert, subscribe } from "../src/services/notify"
import { colors } from "../src/styles/common"
import AlertBox, { alertStyles } from "./alertBox"

// Hay un AlertHost en el layout y otro dentro de cada modal.
// Solo dibuja el último que se montó, para que la alerta quede siempre encima.
let hosts = []
const hostListeners = new Set()
const emitHosts = () => hostListeners.forEach((listener) => listener())

export default function AlertHost() {
    const id = useRef({}).current
    const [alert, setAlert] = useState(null)
    const [isTop, setIsTop] = useState(false)

    useEffect(() => {
        const update = () => setIsTop(hosts[hosts.length - 1] === id)
        hosts.push(id)
        hostListeners.add(update)
        emitHosts()
        const unsubscribe = subscribe(setAlert)

        return () => {
            unsubscribe()
            hostListeners.delete(update)
            hosts = hosts.filter((h) => h !== id)
            emitHosts()
        }
    }, [])

    if (!isTop || !alert) return null

    const color = alert.type === "error" ? colors.danger : alert.type === "success" ? colors.ok : colors.accent

    return (
        <Modal visible transparent animationType="fade" onRequestClose={closeAlert}>
            <AlertBox type={alert.type} title={alert.title} message={alert.message}>
                <Pressable onPress={closeAlert} style={[alertStyles.btn, { backgroundColor: color }]}>
                    <Text style={alertStyles.btnText}>Aceptar</Text>
                </Pressable>
            </AlertBox>
        </Modal>
    )
}