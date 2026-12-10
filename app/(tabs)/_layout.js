import { Tabs } from "expo-router"
import { Pressable, StyleSheet, Text, View } from "react-native"
import CartButton from "../../components/cartButton"
import { IconCategory, IconHome, IconMachines, IconProducts, IconUsers } from "../../components/icon"
import useConfirm from "../../components/useConfirm"
import { AuthSession } from "../../context/authProvider"
import { notify } from "../../src/services/notify"
import { colors } from "../../src/styles/common"

export default function TabsLayout() {
    const { logout, isAdmin } = AuthSession()
    const { ask, dialog } = useConfirm()

    // Pide confirmación antes de cerrar la sesión
    const confirmLogout = () =>
        ask({
            title: "Cerrar sesión",
            message: "¿Seguro que quieres cerrar tu sesión?",
            confirmText: "Cerrar sesión",
            danger: true,
            onConfirm: async () => {
                await logout()
                notify.success("Sesión cerrada", "Vuelve pronto")
            },
        })

    return (
        <>
            <Tabs
                screenOptions={{
                    // Header
                    headerStyle: styles.header,
                    headerShadowVisible: false,
                    headerTintColor: colors.text,
                    headerTitleStyle: styles.headerTitle,
                    headerRight: () => (
                        <View style={styles.headerRight}>
                            {/* El carrito solo lo ve el cliente */}
                            {!isAdmin && <CartButton />}
                            <Pressable onPress={confirmLogout} style={styles.btnLogout}>
                                <Text style={styles.btnLogoutText}>Cerrar sesión</Text>
                            </Pressable>
                        </View>
                    ),

                    // Navbar: el cliente (4 pestañas) lleva píldora, el admin lleva línea ámbar
                    tabBarStyle: isAdmin ? styles.tabBarAdmin : styles.tabBarClient,
                    tabBarItemStyle: isAdmin ? undefined : styles.tabItemClient,
                    tabBarActiveBackgroundColor: isAdmin ? undefined : colors.surface2,
                    tabBarActiveTintColor: isAdmin ? colors.amber : colors.accent,
                    tabBarInactiveTintColor: colors.muted,
                    tabBarLabelStyle: styles.tabLabel,
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{ title: "Inicio", tabBarIcon: ({ color }) => <IconHome color={color} /> }}
                />
                <Tabs.Screen
                    name="category"
                    options={{ title: "Categorias", tabBarIcon: ({ color }) => <IconCategory color={color} /> }}
                />
                <Tabs.Screen
                    name="products"
                    options={{ title: "Productos", tabBarIcon: ({ color }) => <IconProducts color={color} /> }}
                />
                <Tabs.Screen
                    name="machines"
                    options={{ title: "Maquinas", tabBarIcon: ({ color }) => <IconMachines color={color} /> }}
                />
                <Tabs.Screen
                    name="users"
                    options={{
                        title: "Usuarios",
                        // Solo el admin ve esta pestaña
                        href: isAdmin ? "/users" : null,
                        tabBarIcon: ({ color }) => <IconUsers color={color} />,
                    }}
                />
            </Tabs>
            {dialog}
        </>
    )
}

const styles = StyleSheet.create({
    // Header
    header: {
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: colors.text,
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
    },
    btnLogout: {
        marginRight: 14,
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.danger,
    },
    btnLogoutText: {
        fontSize: 12,
        fontWeight: "700",
        color: colors.danger,
    },

    // Navbar cliente
    tabBarClient: {
        height: 66,
        paddingTop: 6,
        paddingHorizontal: 8,
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    tabItemClient: {
        marginHorizontal: 4,
        borderRadius: 14,
    },

    // Navbar admin
    tabBarAdmin: {
        height: 62,
        paddingTop: 6,
        backgroundColor: colors.surface,
        borderTopWidth: 2,
        borderTopColor: colors.amber,
    },

    tabLabel: {
        fontSize: 10,
        fontWeight: "700",
        letterSpacing: 0.5,
        textTransform: "uppercase",
    },
})