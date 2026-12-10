import { Ionicons } from "@expo/vector-icons"
import { useEffect, useState } from "react"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"
import { colors } from "../src/styles/common"
import BuyButton from "./buyButton"

const formatPrice = (value) => "$" + Number(value).toLocaleString("es-CO")

export default function ProductCard({
    uri,
    name,
    sku,
    price,
    size,
    stock,
    category,
    quantity = 0,
    showBuy,
    canEdit,
    canDelete,
    onAdd,
    onIncrease,
    onDecrease,
    onEdit,
    onDelete,
}) {
    // Si la imagen no carga, se muestra el ícono
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        setFailed(false)
    }, [uri])

    const soldOut = stock <= 0
    const lowStock = stock > 0 && stock <= 5
    const maxReached = quantity >= stock

    const stockColor = soldOut ? colors.danger : lowStock ? colors.amber : colors.ok
    const stockText = soldOut ? "Agotado" : lowStock ? "Quedan " + stock : stock + " disponibles"

    return (
        <View style={styles.wrapper}>
            <View style={[styles.card, quantity > 0 && styles.cardSelected]}>
                <View style={styles.imageBox}>
                    {uri && !failed ? (
                        <Image
                            source={{ uri }}
                            style={styles.image}
                            resizeMode="cover"
                            onError={() => setFailed(true)}
                        />
                    ) : (
                        <Ionicons name="shirt-outline" size={40} color={colors.muted} />
                    )}

                    {soldOut && <View style={styles.dim} />}

                    {/* Talla arriba a la derecha */}
                    <View style={styles.sizeChip}>
                        <Text style={styles.sizeText}>{size}</Text>
                    </View>

                    {/* Precio abajo a la izquierda */}
                    <View style={styles.priceChip}>
                        <Text style={styles.priceText}>{formatPrice(price)}</Text>
                    </View>
                </View>

                <View style={styles.body}>
                    {category ? (
                        <Text style={styles.category} numberOfLines={1}>
                            {category}
                        </Text>
                    ) : null}

                    <Text style={styles.title} numberOfLines={2}>
                        {name}
                    </Text>
                    <Text style={styles.sku}>{sku}</Text>

                    <View style={styles.stockRow}>
                        <View style={[styles.dot, { backgroundColor: stockColor }]} />
                        <Text style={[styles.stockText, { color: stockColor }]}>{stockText}</Text>
                    </View>

                    <View style={styles.spacer} />

                    {showBuy && (
                        <BuyButton
                            quantity={quantity}
                            soldOut={soldOut}
                            maxReached={maxReached}
                            onPress={onAdd}
                            onIncrease={onIncrease}
                            onDecrease={onDecrease}
                        />
                    )}

                    {canEdit && (
                        <View style={styles.actions}>
                            {canDelete && (
                                <Pressable style={[styles.btn, styles.btnDelete]} onPress={onDelete}>
                                    <Text style={styles.btnDeleteText}>Eliminar</Text>
                                </Pressable>
                            )}
                            <Pressable style={[styles.btn, styles.btnEdit]} onPress={onEdit}>
                                <Text style={styles.btnEditText}>Editar</Text>
                            </Pressable>
                        </View>
                    )}
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        width: "50%",
        padding: 6,
    },
    card: {
        flex: 1,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        overflow: "hidden",
    },
    // Resalta la tarjeta cuando el producto ya está en el carrito
    cardSelected: {
        borderColor: colors.accent,
    },
    imageBox: {
        height: 130,
        backgroundColor: colors.surface2,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },
    dim: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(11,15,20,0.65)",
    },
    sizeChip: {
        position: "absolute",
        top: 8,
        right: 8,
        minWidth: 28,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        alignItems: "center",
        backgroundColor: "rgba(11,15,20,0.8)",
    },
    sizeText: {
        fontSize: 11,
        fontWeight: "800",
        color: colors.text,
    },
    priceChip: {
        position: "absolute",
        left: 8,
        bottom: 8,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 10,
        backgroundColor: colors.accent,
    },
    priceText: {
        fontSize: 13,
        fontWeight: "800",
        color: colors.bg,
    },
    body: {
        flex: 1,
        padding: 12,
    },
    category: {
        marginBottom: 2,
        fontSize: 11,
        fontWeight: "600",
        color: colors.accent,
    },
    title: {
        fontSize: 15,
        fontWeight: "700",
        color: colors.text,
    },
    sku: {
        marginTop: 2,
        fontSize: 11,
        color: colors.muted,
    },
    stockRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginTop: 8,
    },
    dot: {
        width: 7,
        height: 7,
        borderRadius: 4,
    },
    stockText: {
        fontSize: 12,
        fontWeight: "600",
    },
    spacer: {
        flex: 1,
        minHeight: 12,
    },
    actions: {
        flexDirection: "row",
        gap: 8,
    },
    btn: {
        flex: 1,
        height: 34,
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
    },
    btnEdit: {
        backgroundColor: colors.accent,
    },
    btnEditText: {
        fontSize: 12,
        fontWeight: "800",
        color: colors.bg,
    },
    btnDelete: {
        borderWidth: 1,
        borderColor: colors.danger,
    },
    btnDeleteText: {
        fontSize: 12,
        fontWeight: "700",
        color: colors.danger,
    },
})