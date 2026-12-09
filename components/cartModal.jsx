import { Ionicons } from "@expo/vector-icons"
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from "react-native"
import { useCart } from "../context/cartProvider"
import { notify } from "../src/services/notify"
import { colors, common } from "../src/styles/common"

const formatPrice = (value) => "$" + Number(value).toLocaleString("es-CO")

export default function CartModal({ visible, onClose }) {
    const { items, count, total, increase, decrease, removeItem, clearCart } = useCart()

    // Finaliza la compra: avisa y elimina todo del carrito
    const checkout = () => {
        const message = total > 0 ? "Total pagado: " + formatPrice(total) : "Tu compra fue registrada"
        clearCart()
        onClose()
        notify("Compra realizada", message)
    }

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={common.modalHeader}>
                <Text style={common.modalTitle}>Mi carrito ({count})</Text>
                <Pressable onPress={onClose}>
                    <Ionicons name="close" size={24} color={colors.text} />
                </Pressable>
            </View>

            <FlatList
                style={common.modalBody}
                contentContainerStyle={styles.list}
                data={items}
                keyExtractor={(item) => item.key}
                ListEmptyComponent={<Text style={common.empty}>Tu carrito esta vacio</Text>}
                renderItem={({ item }) => {
                    const maxReached = item.max != null && item.cantidad >= item.max

                    return (
                        <View style={styles.row}>
                            <View style={styles.info}>
                                <Text style={styles.type}>{item.tipo}</Text>
                                <Text style={styles.name} numberOfLines={2}>
                                    {item.nombre}
                                </Text>
                                {item.precio ? (
                                    <Text style={styles.price}>
                                        {formatPrice(item.precio * item.cantidad)}
                                        {item.cantidad > 1 ? "  (" + formatPrice(item.precio) + " c/u)" : ""}
                                    </Text>
                                ) : null}

                                <View style={styles.qtyRow}>
                                    <Pressable onPress={() => decrease(item.key)} style={styles.qtyBtn}>
                                        <Ionicons name="remove" size={18} color={colors.text} />
                                    </Pressable>
                                    <Text style={styles.qtyText}>{item.cantidad}</Text>
                                    <Pressable
                                        onPress={() => increase(item.key)}
                                        disabled={maxReached}
                                        style={[styles.qtyBtn, maxReached && styles.qtyBtnDisabled]}
                                    >
                                        <Ionicons name="add" size={18} color={colors.text} />
                                    </Pressable>
                                </View>
                                {maxReached ? <Text style={styles.maxText}>Maximo disponible</Text> : null}
                            </View>

                            <Pressable onPress={() => removeItem(item.key)} hitSlop={8}>
                                <Ionicons name="trash-outline" size={20} color={colors.danger} />
                            </Pressable>
                        </View>
                    )
                }}
            />

            {items.length > 0 && (
                <View style={styles.footer}>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>{formatPrice(total)}</Text>
                    </View>

                    <Pressable onPress={checkout} style={styles.btnBuy}>
                        <Text style={styles.btnBuyText}>COMPRAR</Text>
                    </Pressable>

                    <Pressable onPress={clearCart} style={styles.btnClear}>
                        <Text style={styles.btnClearText}>VACIAR CARRITO</Text>
                    </Pressable>
                </View>
            )}
        </Modal>
    )
}

const styles = StyleSheet.create({
    list: {
        paddingBottom: 20,
    },
    row: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 10,
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    info: {
        flex: 1,
        paddingRight: 10,
    },
    type: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1,
        textTransform: "uppercase",
        color: colors.muted,
    },
    name: {
        marginTop: 2,
        fontSize: 15,
        fontWeight: "700",
        color: colors.text,
    },
    price: {
        marginTop: 4,
        fontSize: 13,
        fontWeight: "700",
        color: colors.accent,
    },
    qtyRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        gap: 12,
    },
    qtyBtn: {
        width: 32,
        height: 32,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface2,
        justifyContent: "center",
        alignItems: "center",
    },
    qtyBtnDisabled: {
        opacity: 0.35,
    },
    qtyText: {
        minWidth: 24,
        textAlign: "center",
        fontSize: 16,
        fontWeight: "800",
        color: colors.text,
    },
    maxText: {
        marginTop: 6,
        fontSize: 11,
        color: colors.amber,
    },
    footer: {
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        backgroundColor: colors.surface,
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    totalLabel: {
        fontSize: 14,
        fontWeight: "700",
        color: colors.muted,
    },
    totalValue: {
        fontSize: 20,
        fontWeight: "800",
        color: colors.text,
    },
    btnBuy: {
        marginTop: 14,
        height: 48,
        borderRadius: 12,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    btnBuyText: {
        fontWeight: "800",
        letterSpacing: 1,
        color: colors.bg,
    },
    btnClear: {
        marginTop: 10,
        height: 40,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.danger,
        justifyContent: "center",
        alignItems: "center",
    },
    btnClearText: {
        fontSize: 12,
        fontWeight: "800",
        letterSpacing: 1,
        color: colors.danger,
    },
})