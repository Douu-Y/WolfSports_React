import { Pressable, Text, View } from "react-native"
import { common } from "../src/styles/common"

// Opciones tipo botón. options = [{ value, label }]
export default function Chips({ label, options, value, onChange }) {
    return (
        <>
            <Text style={common.label}>{label}</Text>
            <View style={common.options}>
                {options.map((o) => (
                    <Pressable
                        key={String(o.value)}
                        onPress={() => onChange(o.value)}
                        style={[common.option, value === o.value && common.optionSelected]}
                    >
                        <Text style={[common.optionText, value === o.value && common.optionTextSelected]}>
                            {o.label}
                        </Text>
                    </Pressable>
                ))}
            </View>
        </>
    )
}