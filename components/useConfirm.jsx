import { useState } from "react"
import { Modal, Pressable, Text } from "react-native"
import { colors } from "../src/styles/common"
import AlertBox, { alertStyles } from "./alertBox"

// Hook para pedir confirmación antes de una acción (eliminar, actualizar, etc.)
// ask(opciones) abre el diálogo; "dialog" es el elemento que se debe renderizar en pantalla
export default function useConfirm() {
    // null = diálogo cerrado, objeto = opciones del diálogo abierto
    const [config, setConfig] = useState(null)

    const ask = (options) => setConfig(options)
    const close = () => setConfig(null)

    // Cierra el diálogo y ejecuta la acción confirmada
    const accept = () => {
        const onConfirm = config?.onConfirm
        close()
        if (onConfirm) onConfirm()
    }

    const dialog = (
        <Modal visible={!!config} transparent animationType="fade" onRequestClose={close}>
            <AlertBox type={config?.danger ? "danger" : "info"} title={config?.title} message={config?.message}>
                <Pressable onPress={close} style={[alertStyles.btn, alertStyles.btnCancel]}>
                    <Text style={alertStyles.btnCancelText}>Cancelar</Text>
                </Pressable>
                <Pressable
                    onPress={accept}
                    style={[alertStyles.btn, { backgroundColor: config?.danger ? colors.danger : colors.accent }]}
                >
                    <Text style={alertStyles.btnText}>{config?.confirmText || "Aceptar"}</Text>
                </Pressable>
            </AlertBox>
        </Modal>
    )

    return { ask, dialog }
}