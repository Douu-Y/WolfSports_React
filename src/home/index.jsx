import { Ionicons } from "@expo/vector-icons"
import { StyleSheet, Text, View } from "react-native"
import { AuthSession } from "../../context/authProvider"
import { colors } from "../styles/common"

export default function Home() {
    const { isSession, isAdmin } = AuthSession()

    const accent = isAdmin ? colors.amber : colors.accent
    const initials = ((isSession?.nombres?.[0] || "") + (isSession?.apellidos?.[0] || "")).toUpperCase()

    return (
        <View style={styles.container}>
            {/* Detalle del admin: franja ámbar arriba */}
            {isAdmin && (
                <View style={styles.adminBar}>
                    <Ionicons name="shield-checkmark" size={16} color={colors.bg} />
                    <Text style={styles.adminBarText}>MODO ADMINISTRADOR</Text>
                </View>
            )}

            <View style={styles.content}>
                <View style={[styles.card, isAdmin && { borderColor: colors.amber }]}>
                    <View style={[styles.avatar, { borderColor: accent }]}>
                        <Text style={[styles.avatarText, { color: accent }]}>{initials}</Text>
                    </View>

                    <Text style={styles.welcome}>Bienvenido</Text>
                    <Text style={styles.name}>
                        {isSession?.nombres} {isSession?.apellidos}
                    </Text>
                    <Text style={[styles.role, { color: accent, borderColor: accent }]}>{isSession?.rol}</Text>

                    <Text style={styles.text}>
                        Gestiona categorías, productos y máquinas desde un solo lugar. Usa las pestañas de abajo para
                        ir a cada sección.
                    </Text>
                    <Text style={styles.text}>
                        {isAdmin
                            ? "Tienes acceso total: crear, editar, eliminar y gestionar usuarios."
                            : "Puedes ver productos y máquinas, pero no puedes crear, editar ni eliminar, tambien tienes la funcion de comprar productos."}
                    </Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bg,
    },
    adminBar: {
        height: 34,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        backgroundColor: colors.amber,
    },
    adminBarText: {
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 2,
        color: colors.bg,
    },
    content: {
        padding: 20,
        width: "100%",
        maxWidth: 600,
        alignSelf: "center",
    },
    card: {
        padding: 24,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        borderWidth: 2,
        marginBottom: 16,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.surface2,
    },
    avatarText: {
        fontSize: 22,
        fontWeight: "800",
    },
    welcome: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 2,
        textTransform: "uppercase",
        color: colors.muted,
    },
    name: {
        marginTop: 2,
        fontSize: 24,
        fontWeight: "800",
        color: colors.text,
    },
    role: {
        alignSelf: "flex-start",
        marginTop: 8,
        marginBottom: 16,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 12,
        borderWidth: 1,
        overflow: "hidden",
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1,
        textTransform: "uppercase",
    },
    text: {
        marginTop: 6,
        fontSize: 14,
        lineHeight: 22,
        color: colors.muted,
    },
})