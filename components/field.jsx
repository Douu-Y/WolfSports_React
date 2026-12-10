import { StyleSheet, Text, TextInput } from "react-native"
import { colors, common } from "../src/styles/common"

export function FieldError({ message }) {
    if (!message) return null
    return <Text style={styles.error}>{message}</Text>
}

// Etiqueta + campo de texto + mensaje de error opcional
export default function Field({ label, error, ...props }) {
    return (
        <>
            <Text style={common.label}>{label}</Text>
            <TextInput
                style={[common.input, error ? styles.inputError : null]}
                placeholderTextColor={colors.muted}
                {...props}
            />
            <FieldError message={error} />
        </>
    )
}

const styles = StyleSheet.create({
    inputError: {
        borderColor: colors.danger,
    },
    error: {
        marginTop: 5,
        fontSize: 12,
        color: colors.danger,
    },
})