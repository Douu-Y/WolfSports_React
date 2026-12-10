import { useState } from "react"
import { Modal, Pressable, StyleSheet, Text, View } from "react-native"
import { colors } from "../src/styles/common"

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
            <View style={styles.overlay}>
                <View style={styles.box}>
                    <Text style={styles.title}>{config?.title}</Text>
                    <Text style={styles.message}>{config?.message}</Text>
                    <View style={styles.actions}>
                        <Pressable onPress={close} style={[styles.btn, styles.btnCancel]}>
                            <Text style={styles.btnCancelText}>Cancelar</Text>
                        </Pressable>
                        <Pressable
                            onPress={accept}
                            style={[styles.btn, { backgroundColor: config?.danger ? colors.danger : colors.accent }]}
                        >
                            <Text style={styles.btnText}>{config?.confirmText || "Aceptar"}</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    )

    return { ask, dialog }
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.6)",
    },
    box: {
        width: "88%",
        maxWidth: 400,
        padding: 22,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    title: {
        fontSize: 18,
        fontWeight: "800",
        color: colors.text,
    },
    message: {
        marginTop: 8,
        fontSize: 14,
        lineHeight: 20,
        color: colors.muted,
    },
    actions: {
        flexDirection: "row",
        justifyContent: "flex-end",
        gap: 10,
        marginTop: 20,
    },
    btn: {
        paddingHorizontal: 16,
        height: 42,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    btnCancel: {
        borderWidth: 1,
        borderColor: colors.border,
    },
    btnCancelText: {
        fontWeight: "700",
        color: colors.text,
    },
    btnText: {
        fontWeight: "800",
        color: colors.bg,
    },
})