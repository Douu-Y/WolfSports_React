import { Ionicons } from "@expo/vector-icons"
import { StyleSheet, Text, View } from "react-native"
import { colors } from "../src/styles/common"

const TYPES = {
    success: { icon: "checkmark-circle", color: colors.ok },
    error: { icon: "close-circle", color: colors.danger },
    danger: { icon: "warning", color: colors.danger },
    info: { icon: "information-circle", color: colors.accent },
}

// Diseño que comparten las alertas y las confirmaciones. children = botones
export default function AlertBox({ type = "info", title, message, children }) {
    const { icon, color } = TYPES[type]

    return (
        <View style={styles.overlay}>
            <View style={[styles.box, { borderTopColor: color }]}>
                <View style={[styles.iconCircle, { borderColor: color }]}>
                    <Ionicons name={icon} size={32} color={color} />
                </View>
                <Text style={styles.title}>{title}</Text>
                {message ? <Text style={styles.message}>{message}</Text> : null}
                <View style={styles.actions}>{children}</View>
            </View>
        </View>
    )
}

export const alertStyles = StyleSheet.create({
    btn: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    btnCancel: {
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface2,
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

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.7)",
    },
    box: {
        width: "86%",
        maxWidth: 360,
        padding: 24,
        alignItems: "center",
        borderRadius: 20,
        borderWidth: 1,
        borderTopWidth: 4,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.surface2,
    },
    title: {
        marginTop: 14,
        textAlign: "center",
        fontSize: 18,
        fontWeight: "800",
        color: colors.text,
    },
    message: {
        marginTop: 8,
        textAlign: "center",
        fontSize: 14,
        lineHeight: 20,
        color: colors.muted,
    },
    actions: {
        flexDirection: "row",
        alignSelf: "stretch",
        gap: 10,
        marginTop: 20,
    },
})