import { Ionicons } from "@expo/vector-icons"
import { Modal, Pressable, ScrollView, Text, View } from "react-native"
import { colors, common } from "../src/styles/common"
import AlertHost from "./alertHost"

// saving: bloquea el botón mientras guarda
// extra: elemento que se dibuja dentro del modal (por ejemplo, el diálogo de confirmación)
export default function FormModal({ visible, title, onClose, onSave, saveText, saving = false, extra, children }) {
    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={common.modalHeader}>
                <Text style={common.modalTitle}>{title}</Text>
                <Pressable onPress={onClose}>
                    <Ionicons name="close" size={24} color={colors.text} />
                </Pressable>
            </View>

            <ScrollView
                style={common.modalBody}
                contentContainerStyle={{ paddingBottom: 40 }}
                keyboardShouldPersistTaps="handled"
            >
                {children}

                <Pressable onPress={onSave} disabled={saving} style={[common.btnSave, saving && { opacity: 0.6 }]}>
                    <Text style={common.btnSaveText}>{saving ? "GUARDANDO..." : saveText}</Text>
                </Pressable>
            </ScrollView>

            {extra}
            <AlertHost />
        </Modal>
    )
}