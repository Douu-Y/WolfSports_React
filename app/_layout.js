import { Stack } from "expo-router"
import { AuthProvider, AuthSession } from "../context/authProvider"
import { colors } from "../src/styles/common"

export default function Layout() {
    return (
        <AuthProvider>
            <RootLayout />
        </AuthProvider>
    )
}

function RootLayout() {
    const { isSession, loading } = AuthSession()

    // Espera a saber si había sesión guardada
    if (loading) return null

    return (
        <Stack screenOptions={{ contentStyle: { backgroundColor: colors.bg } }}>
            <Stack.Protected guard={!!isSession}>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack.Protected>
            <Stack.Protected guard={!isSession}>
                <Stack.Screen name="login" options={{ headerShown: false }} />
            </Stack.Protected>
        </Stack>
    )
}