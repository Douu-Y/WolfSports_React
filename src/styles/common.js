import { StyleSheet } from "react-native"

export const colors = {
    bg: "#0B0F14",
    surface: "#121922",
    surface2: "#1A2430",
    border: "#222D3A",
    text: "#E6EDF3",
    muted: "#8B98A9",
    accent: "#2DD4BF",
    amber: "#FBBF24",
    danger: "#FB7185",
    ok: "#34D399",
    white: "#FFFFFF",
}

export const common = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bg,
    },
    grid: {
        padding: 10,
        paddingBottom: 90,
        width: "100%",
        maxWidth: 900,
        alignSelf: "center",
    },
    empty: {
        textAlign: "center",
        marginTop: 48,
        color: colors.muted,
    },

    // Botón flotante
    btnNew: {
        position: "absolute",
        bottom: 20,
        right: 20,
        zIndex: 2,
        height: 44,
        paddingHorizontal: 20,
        borderRadius: 22,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
        elevation: 4,
    },
    btnNewText: {
        color: colors.bg,
        fontWeight: "800",
        letterSpacing: 0.5,
    },

    // Modal y formularios
    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        height: 58,
        paddingHorizontal: 18,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    modalTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: colors.text,
    },
    modalBody: {
        flex: 1,
        padding: 20,
        backgroundColor: colors.bg,
    },
    label: {
        marginTop: 16,
        marginBottom: 6,
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.5,
        textTransform: "uppercase",
        color: colors.muted,
    },
    input: {
        height: 46,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        paddingHorizontal: 14,
        backgroundColor: colors.surface,
        color: colors.text,
    },
    btnSave: {
        marginTop: 28,
        height: 48,
        borderRadius: 12,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    btnSaveText: {
        color: colors.bg,
        fontWeight: "800",
        letterSpacing: 1,
    },

    // Opciones (talla, categoría, estado, rol)
    options: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    option: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    optionSelected: {
        backgroundColor: colors.accent,
        borderColor: colors.accent,
    },
    optionText: {
        color: colors.muted,
        fontWeight: "600",
    },
    optionTextSelected: {
        color: colors.bg,
    },
})