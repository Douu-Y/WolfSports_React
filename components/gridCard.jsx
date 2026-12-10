import { Ionicons } from "@expo/vector-icons"
import { useEffect, useState } from "react"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"
import { colors } from "../src/styles/common"
import BuyButton from "./buyButton"

export default function GridCard({
    uri,
    icon = "image-outline",
    showImage = true,
    badge,
    badgeColor = colors.accent,
    title,
    lines = [],
    canEdit,
    canDelete,
    showBuy = false,
    buyLabel,
    buyIcon,
    quantity = 0,
    maxReached = false,
    onDelete,
    onEdit,
    onBuy,
    onIncrease,
    onDecrease,
}) {
    // Si la imagen no carga, se muestra el ícono
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        setFailed(false)
    }, [uri])

    return (
        <View style={styles.wrapper}>
            <View style={[styles.card, quantity > 0 && styles.cardSelected]}>
                {showImage && (
                    <View style={styles.imageBox}>
                        {uri && !failed ? (
                            <Image
                                source={{ uri }}
                                style={styles.image}
                                resizeMode="cover"
                                onError={() => setFailed(true)}
                            />
                        ) : (
                            <Ionicons name={icon} size={32} color={colors.muted} />
                        )}
                    </View>
                )}

                <View style={styles.body}>
                    {badge ? (
                        <Text style={[styles.badge, { color: badgeColor, borderColor: badgeColor }]}>{badge}</Text>
                    ) : null}

                    <Text style={styles.title} numberOfLines={2}>
                        {title}
                    </Text>

                    {lines.map((line) => (
                        <View key={line.label}>
                            <Text style={styles.label}>{line.label}</Text>
                            <Text style={styles.value} numberOfLines={2}>
                                {line.value}
                            </Text>
                        </View>
                    ))}

                    <View style={styles.spacer} />

                    {/* Botón principal: agregar al carrito (con contador) o ver productos */}
                    {showBuy && (
                        <View style={canEdit ? styles.buyGap : null}>
                            <BuyButton
                                label={buyLabel}
                                icon={buyIcon}
                                quantity={quantity}
                                maxReached={maxReached}
                                onPress={onBuy}
                                onIncrease={onIncrease}
                                onDecrease={onDecrease}
                            />
                        </View>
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
    // 50% del ancho: si queda una sola tarjeta en la fila, ocupa la mitad
    wrapper: {
        width: "50%",
        padding: 6,
    },
    card: {
        flex: 1,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        overflow: "hidden",
    },
    // Resalta la tarjeta cuando ya está en el carrito
    cardSelected: {
        borderColor: colors.accent,
    },
    imageBox: {
        height: 110,
        backgroundColor: colors.surface2,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },
    image: {
        ...StyleSheet.absoluteFillObject,
    },
    body: {
        flex: 1,
        padding: 12,
    },
    badge: {
        alignSelf: "flex-start",
        marginBottom: 6,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        borderWidth: 1,
        overflow: "hidden",
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
    title: {
        fontSize: 15,
        fontWeight: "700",
        color: colors.text,
    },
    label: {
        marginTop: 8,
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 1,
        textTransform: "uppercase",
        color: colors.muted,
    },
    value: {
        marginTop: 1,
        fontSize: 13,
        color: colors.text,
    },
    spacer: {
        flex: 1,
        minHeight: 12,
    },
    buyGap: {
        marginBottom: 8,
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