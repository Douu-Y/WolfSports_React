import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"
import Field from "../../../components/field"
import { AuthSession } from "../../../context/authProvider"
import api, { getErrorMessage } from "../../services/api"
import { colors } from "../../styles/common"
import { notify } from "../../services/notify"

export default function LoginUserModul() {
    // Estados del formulario: valores de los campos, mensaje de error y control del envío
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [sending, setSending] = useState(false)

    // Función login del contexto de autenticación (guarda la sesión del usuario)
    const { login } = AuthSession()

    // Función que se ejecuta al presionar ACCEDER:
    // valida los datos, hace la petición de login, valida el token y notifica el resultado
    const accesUser = async () => {
        // Se quitan los espacios al inicio y al final del correo
        const emailLimpio = email.trim()

        // VALIDACIÓN 1: los campos no pueden estar vacíos
        if (!emailLimpio || !password) {
            setError("Escribe el correo y la contraseña")
            // Notificación de error: datos incompletos
            notify("Datos incompletos", "Escribe el correo y la contraseña")
            return
        }

        // VALIDACIÓN 2: el correo debe tener un formato válido (texto@texto.texto)
        if (!/^\S+@\S+\.\S+$/.test(emailLimpio)) {
            setError("El correo no tiene un formato válido")
            // Notificación de error: formato de correo incorrecto
            notify("Correo inválido", "Escribe un correo válido, por ejemplo correo@ejemplo.com")
            return
        }

        // Se bloquea el botón y se limpia el error anterior mientras se envía
        setSending(true)
        setError("")
        try {
            // La API responde { token, tipo, expira_en, usuario }
            const response = await api.post("/auth/login", { email: emailLimpio, password })

            // VALIDACIÓN 3 (token): la respuesta debe traer un token y debe ser texto
            if (!response.data?.token || typeof response.data.token !== "string") {
                throw new Error("No se recibió un token válido del servidor")
            }

            // Se guarda la sesión con los datos recibidos
            await login(response.data)
            // Notificación de éxito
            notify("Bienvenido", "Inicio de sesión exitoso")
        } catch (err) {
            // Si el error es el del token se muestra tal cual; si no, se usa el mensaje de la API
            const mensaje = err?.message === "No se recibió un token válido del servidor"
                ? err.message
                : getErrorMessage(err)
            setError(mensaje)
            // Notificación de error: falló el inicio de sesión
            notify("Error al iniciar sesión", mensaje)
        } finally {
            // Siempre se vuelve a habilitar el botón, haya éxito o error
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