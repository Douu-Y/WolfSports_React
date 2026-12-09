import { Alert, Platform } from "react-native"

// Alert.alert no funciona en la web, por eso se usa window.alert allí
export const notify = (title, message) => {
    if (Platform.OS === "web") {
        window.alert(title + ": " + message)
    } else {
        Alert.alert(title, message)
    }
}