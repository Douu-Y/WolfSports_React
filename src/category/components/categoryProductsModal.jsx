import { Ionicons } from "@expo/vector-icons"
import { useEffect, useState } from "react"
import { ActivityIndicator, Modal, Pressable, StyleSheet, Text, View } from "react-native"
import AlertHost from "../../../components/alertHost"
import GridList from "../../../components/gridList"
import { AuthSession } from "../../../context/authProvider"
import CardProduct from "../../products/components/cardProduct"
import api, { getErrorMessage } from "../../services/api"
import { notify } from "../../services/notify"
import { colors, common } from "../../styles/common"

// Muestra los productos de una categoría.
// Cliente: puede agregar al carrito. Admin: solo ver.
export default function CategoryProductsModal({ visible, category, onClose }) {
    const { isAdmin } = AuthSession()

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)

    // Cada vez que se abre, carga los productos de la categoría
    useEffect(() => {
        if (!visible || !category) return

        let cancelled = false

        const loadProducts = async () => {
            setLoading(true)
            setProducts([])
            try {
                const response = await api.get("/productos")
                if (!cancelled) {
                    setProducts(response.data.filter((p) => Number(p.categoria_id) === Number(category.id)))
                }
            } catch (error) {
                if (!cancelled) notify.error("Error", getErrorMessage(error))
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        loadProducts()

        return () => {
            cancelled = true
        }
    }, [visible, category?.id])

    const total = products.length

    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={common.modalHeader}>
                <View style={styles.headerInfo}>
                    <Text style={common.modalTitle} numberOfLines={1}>
                        {category?.nombre}
                    </Text>
                    <Text style={styles.subtitle}>
                        {loading ? "Cargando..." : total + (total === 1 ? " producto" : " productos")}
                    </Text>
                </View>
                <Pressable onPress={onClose} hitSlop={8}>
                    <Ionicons name="close" size={24} color={colors.text} />
                </Pressable>
            </View>

            <View style={common.container}>
                {loading ? (
                    <ActivityIndicator size="large" color={colors.accent} style={styles.loader} />
                ) : (
                    <GridList
                        data={products}
                        emptyText="Esta categoria aun no tiene productos"
                        renderItem={({ item }) => (
                            <CardProduct
                                item={item}
                                canEdit={false}
                                canDelete={false}
                                showBuy={!isAdmin}
                                FunctionDelete={() => {}}
                                FunctionEdit={() => {}}
                            />
                        )}
                    />
                )}
            </View>
            <AlertHost />
        </Modal>
    )
}

const styles = StyleSheet.create({
    headerInfo: {
        flex: 1,
        paddingRight: 12,
    },
    subtitle: {
        marginTop: 1,
        fontSize: 11,
        color: colors.muted,
    },
    loader: {
        marginTop: 48,
    },
})