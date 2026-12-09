import { Pressable, StyleSheet, Text } from "react-native"
import { colors } from "../src/styles/common"

// Botón de las tarjetas: agrega el artículo al carrito
export default function BuyButton({ onPress }) {
    return (
        <Pressable style={styles.btn} onPress={onPress}>
            <Text style={styles.text}>AGREGAR</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    btn: {
        height: 34,
        borderRadius: 10,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 1,
        color: colors.bg,
    },
})