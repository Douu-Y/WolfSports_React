import { Text, TextInput } from "react-native"
import { colors, common } from "../src/styles/common"

// Etiqueta + campo de texto. Recibe las mismas props que un TextInput.
export default function Field({ label, ...props }) {
    return (
        <>
            <Text style={common.label}>{label}</Text>
            <TextInput style={common.input} placeholderTextColor={colors.muted} {...props} />
        </>
    )
}