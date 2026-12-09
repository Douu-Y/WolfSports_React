import { Ionicons } from "@expo/vector-icons"
import { Modal, Pressable, ScrollView, Text, View } from "react-native"
import { colors, common } from "../src/styles/common"

export default function FormModal({ visible, title, onClose, onSave, saveText, children }) {
    return (
        <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
            <View style={common.modalHeader}>
                <Text style={common.modalTitle}>{title}</Text>
                <Pressable onPress={onClose}>
                    <Ionicons name="close" size={24} color={colors.text} />
                </Pressable>
            </View>

            <ScrollView style={common.modalBody} contentContainerStyle={{ paddingBottom: 40 }}>
                {children}

                <Pressable onPress={onSave} style={common.btnSave}>
                    <Text style={common.btnSaveText}>{saveText}</Text>
                </Pressable>
            </ScrollView>
        </Modal>
    )
}