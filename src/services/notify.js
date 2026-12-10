import { Alert, Platform } from "react-native"

// Alert.alert no funciona en la web, por eso se usa window.alert allí
const show = (title, message) => {
    if (Platform.OS === "web") {
        window.alert(message ? title + ": " + message : title)
    } else {
        Alert.alert(title, message)
    }
}

// Se puede usar como notify(titulo, mensaje), notify.success(...) o notify.error(...)
export const notify = (title, message) => show(title, message)
notify.success = (title, message) => show(title, message)
notify.error = (title, message) => show(title, message)