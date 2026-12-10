import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { FlatList, Image, Modal, Pressable, StyleSheet, Text, View } from "react-native"
import { useCart } from "../context/cartProvider"
import { notify } from "../src/services/notify"
import { colors, common } from "../src/styles/common"
import AlertHost from "./alertHost"

const formatPrice = (value) => "$" + Number(value).toLocaleString("es-CO")

// Miniatura del artículo; si no hay imagen o falla, muestra un ícono
function Thumb({ uri, tipo }) {
    const [failed, setFailed] = useState(false)
    const icon = tipo === "producto" ? "shirt-outline" : tipo === "maquina" ? "construct-outline" : "pricetags-outline"

    return (
        <View style={styles.thumb}>
            {uri && !failed ? (
                <Image source={{ uri }} style={styles.thumbImage} resizeMode="cover" onError={() => setFailed(true)} />
            ) : (
                <Ionicons name={icon} size={24} color={colors.muted} />
            )}
        </View>
    )
}

export default function CartModal({ visible, onClose }) {
    const { items, count, total, increase, decrease, removeItem, clearCart } = useCart()

    // Finaliza la compra: avisa y elimina todo del carrito
    const checkout = () => {
        const message = total > 0 ? "Total pagado: " + formatPrice(total) : "Tu compra fue registrada"
        clearCart()
        onClose()
        notify.success("Compra realizada", message)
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
                            <Thumb uri={item.imagen} tipo={item.tipo} />

                            <View style={styles.info}>
                                <Text style={styles.name} numberOfLines={2}>
                                    {item.nombre}
                                </Text>
                                {item.detalle ? <Text style={styles.detail}>{item.detalle}</Text> : null}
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
                                    {maxReached ? <Text style={styles.maxText}>Maximo disponible</Text> : null}
                                </View>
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

                    <Pressable onPress={checkout} style={({ pressed }) => [styles.btnBuy, pressed && { opacity: 0.8 }]}>
                        <Ionicons name="bag-check-outline" size={20} color={colors.bg} />
                        <Text style={styles.btnBuyText}>COMPRAR</Text>
                    </Pressable>

                    <Pressable onPress={clearCart} style={styles.btnClear}>
                        <Text style={styles.btnClearText}>VACIAR CARRITO</Text>
                    </Pressable>
                </View>
            )}
            <AlertHost />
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
        padding: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    thumb: {
        width: 72,
        height: 72,
        marginRight: 12,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: colors.surface2,
        justifyContent: "center",
        alignItems: "center",
    },
    thumbImage: {
        ...StyleSheet.absoluteFillObject,
    },
    info: {
        flex: 1,
        paddingRight: 10,
    },
    name: {
        fontSize: 15,
        fontWeight: "700",
        color: colors.text,
    },
    detail: {
        marginTop: 2,
        fontSize: 12,
        color: colors.muted,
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
        minWidth: 20,
        textAlign: "center",
        fontSize: 16,
        fontWeight: "800",
        color: colors.text,
    },
    maxText: {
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
        fontSize: 22,
        fontWeight: "800",
        color: colors.text,
    },
    btnBuy: {
        marginTop: 14,
        height: 52,
        flexDirection: "row",
        gap: 8,
        borderRadius: 14,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    btnBuyText: {
        fontSize: 15,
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