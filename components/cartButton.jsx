import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { useCart } from "../context/cartProvider"
import { colors } from "../src/styles/common"
import CartModal from "./cartModal"

// Ícono del carrito para el header, con la cantidad total de artículos
export default function CartButton() {
    const { count } = useCart()
    const [isVisible, setIsVisible] = useState(false)

    return (
        <>
            <Pressable onPress={() => setIsVisible(true)} style={styles.btn} hitSlop={8}>
                <Ionicons name="cart-outline" size={24} color={colors.text} />
                {count > 0 && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{count > 99 ? "99+" : count}</Text>
                    </View>
                )}
            </Pressable>

            <CartModal visible={isVisible} onClose={() => setIsVisible(false)} />
        </>
    )
}

const styles = StyleSheet.create({
    btn: {
        marginRight: 14,
    },
    badge: {
        position: "absolute",
        top: -6,
        right: -8,
        minWidth: 18,
        height: 18,
        paddingHorizontal: 4,
        borderRadius: 9,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    badgeText: {
        fontSize: 10,
        fontWeight: "800",
        color: colors.bg,
    },
})