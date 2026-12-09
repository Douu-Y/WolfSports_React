import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"
import Field from "../../../components/field"
import { AuthSession } from "../../../context/authProvider"
import api, { getErrorMessage } from "../../services/api"
import { colors } from "../../styles/common"

export default function LoginUserModul() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [sending, setSending] = useState(false)

    const { login } = AuthSession()

    const accesUser = async () => {
        if (!email.trim() || !password) {
            setError("Escribe el correo y la contraseña")
            return
        }

        setSending(true)
        setError("")
        try {
            // La API responde { token, tipo, expira_en, usuario }
            const response = await api.post("/auth/login", { email: email.trim(), password })
            await login(response.data)
        } catch (err) {
            setError(getErrorMessage(err))
        } finally {
            setSending(false)
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Image
                    source={require("../../../assets/Captura de pantalla 2026-12-09 071155.png")}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.title}>WolfSports</Text>
                <Text style={styles.subtitle}>Inicia sesión para continuar</Text>

                <Field
                    label="Correo"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="correo@ejemplo.com"
                    autoCapitalize="none"
                    keyboardType="email-address"
                />
                <Field
                    label="Contraseña"
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Contraseña"
                    secureTextEntry
                    autoCapitalize="none"
                />

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <Pressable onPress={accesUser} disabled={sending} style={styles.btn}>
                    <Text style={styles.btnText}>{sending ? "ENTRANDO..." : "ACCEDER"}</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.bg,
    },
    card: {
        width: "88%",
        maxWidth: 400,
        padding: 26,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    logo: {
        alignSelf: "center",
        width: 90,
        height: 90,
        borderRadius: 32,
        borderWidth: 2,
        borderColor: colors.accent,
        backgroundColor: colors.surface2,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    title: {
        textAlign: "center",
        fontSize: 24,
        fontWeight: "800",
        color: colors.text,
    },
    subtitle: {
        textAlign: "center",
        marginTop: 2,
        marginBottom: 8,
        fontSize: 13,
        color: colors.muted,
    },
    error: {
        marginTop: 14,
        textAlign: "center",
        color: colors.danger,
    },
    btn: {
        marginTop: 24,
        height: 48,
        borderRadius: 12,
        backgroundColor: colors.accent,
        justifyContent: "center",
        alignItems: "center",
    },
    btnText: {
        fontWeight: "800",
        letterSpacing: 1,
        color: colors.bg,
    },
})