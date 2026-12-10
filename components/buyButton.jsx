import { Ionicons } from "@expo/vector-icons"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { colors } from "../src/styles/common"

// Sin cantidad: botón (por defecto "Agregar"). Con cantidad: contador − n +.
export default function BuyButton({
    onPress,
    quantity = 0,
    onIncrease,
    onDecrease,
    maxReached = false,
    soldOut = false,
    label = "AGREGAR",
    icon = "cart-outline",
}) {
    if (soldOut) {
        return (
            <View style={[styles.btn, styles.btnOff]}>
                <Text style={styles.textOff}>AGOTADO</Text>
            </View>
        )
    }

    if (quantity > 0) {
        return (
            <View style={styles.stepper}>
                <Pressable
                    onPress={onDecrease}
                    style={({ pressed }) => [styles.stepBtn, pressed && styles.pressed]}
                    hitSlop={6}
                >
                    <Ionicons name={quantity === 1 ? "trash-outline" : "remove"} size={18} color={colors.text} />
                </Pressable>

                <View style={styles.qtyBox}>
                    <Text style={styles.qty}>{quantity}</Text>
                    <Text style={styles.qtyLabel}>{maxReached ? "máximo" : "en carrito"}</Text>
                </View>

                <Pressable
                    onPress={onIncrease}
                    disabled={maxReached}
                    style={({ pressed }) => [styles.stepBtn, styles.stepBtnPlus, maxReached && styles.disabled, pressed && styles.pressed]}
                    hitSlop={6}
                >
                    <Ionicons name="add" size={18} color={colors.bg} />
                </Pressable>
            </View>
        )
    }

    return (
        <Pressable onPress={onPress} style={({ pressed }) => [styles.btn, pressed && styles.pressed]}>
            <Ionicons name={icon} size={16} color={colors.bg} />
            <Text style={styles.text}>{label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    btn: {
        height: 38,
        flexDirection: "row",
        gap: 6,
        borderRadius: 12,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    btnOff: {
        backgroundColor: colors.surface2,
        borderWidth: 1,
        borderColor: colors.border,
    },
    text: {
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 1,
        color: colors.bg,
    },
    textOff: {
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 1,
        color: colors.muted,
    },
    pressed: {
        opacity: 0.75,
    },
    disabled: {
        opacity: 0.35,
    },

    // Contador
    stepper: {
        height: 38,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 3,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.accent,
        backgroundColor: colors.surface2,
    },
    stepBtn: {
        width: 32,
        height: 30,
        borderRadius: 9,
        justifyContent: "center",
        alignItems: "center",
    },
    stepBtnPlus: {
        backgroundColor: colors.accent,
    },
    qtyBox: {
        alignItems: "center",
    },
    qty: {
        fontSize: 15,
        fontWeight: "800",
        lineHeight: 17,
        color: colors.text,
    },
    qtyLabel: {
        fontSize: 9,
        color: colors.muted,
    },
})