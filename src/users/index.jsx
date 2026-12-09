import { useEffect, useState } from "react"
import { Pressable, Switch, Text, View } from "react-native"
import Chips from "../../components/chips"
import Field from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { colors, common } from "../styles/common"
import CardUser from "./components/cardUser"

const ROLES = ["cliente", "admin"].map((r) => ({ value: r, label: r }))

export default function UsersModule() {
    const { isAdmin } = AuthSession()

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)

    const [Nombres, setNombres] = useState("")
    const [Apellidos, setApellidos] = useState("")
    const [Email, setEmail] = useState("")
    const [Password, setPassword] = useState("")
    const [Rol, setRol] = useState("cliente")
    const [Activo, setActivo] = useState(true)

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/usuarios")
            setDataList(response.data)
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    useEffect(() => {
        FunctionsDataList()
    }, [])

    const FunctionDelete = async (id) => {
        try {
            await api.delete("/usuarios/" + id)
            FunctionsDataList()
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    const FunctionEdit = (user) => {
        setEditId(user.id)
        setNombres(user.nombres)
        setApellidos(user.apellidos)
        setEmail(user.email)
        setPassword("")
        setRol(user.rol)
        setActivo(user.activo)
        setIsVisible(true)
    }

    const openNew = () => {
        setEditId(null)
        setNombres("")
        setApellidos("")
        setEmail("")
        setPassword("")
        setRol("cliente")
        setActivo(true)
        setIsVisible(true)
    }

    const saveData = async () => {
        if (!editId && !Password) {
            notify("Faltan datos", "La contraseña es obligatoria")
            return
        }

        try {
            const body = { nombres: Nombres, apellidos: Apellidos, email: Email, rol: Rol, activo: Activo }

            // Al editar la contraseña es opcional: solo se envía si escribiste una nueva
            if (Password) {
                body.password = Password
            }

            if (editId) {
                // PATCH: la API en PUT exigiría la contraseña siempre
                await api.patch("/usuarios/" + editId, body)
            } else {
                await api.post("/usuarios", body)
            }

            await FunctionsDataList()
            setIsVisible(false)
        } catch (error) {
            notify("Error al guardar", getErrorMessage(error))
        }
    }

    return (
        <View style={common.container}>
            {isAdmin && (
                <Pressable onPress={openNew} style={common.btnNew}>
                    <Text style={common.btnNewText}>+ Nuevo</Text>
                </Pressable>
            )}

            <GridList
                data={dataList}
                emptyText="No hay usuarios"
                renderItem={({ item }) => (
                    <CardUser
                        item={item}
                        canEdit={isAdmin}
                        canDelete={isAdmin}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            <FormModal
                visible={isVisible}
                title={editId ? "Editar usuario" : "Nuevo usuario"}
                onClose={() => setIsVisible(false)}
                onSave={saveData}
                saveText={editId ? "ACTUALIZAR" : "GUARDAR"}
            >
                <Field label="Nombres" value={Nombres} onChangeText={setNombres} placeholder="Nombres" />
                <Field label="Apellidos" value={Apellidos} onChangeText={setApellidos} placeholder="Apellidos" />
                <Field
                    label="Correo"
                    value={Email}
                    onChangeText={setEmail}
                    placeholder="correo@ejemplo.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <Field
                    label={editId ? "Nueva contraseña (opcional)" : "Contraseña"}
                    value={Password}
                    onChangeText={setPassword}
                    placeholder="Minimo 8 caracteres"
                    secureTextEntry
                    autoCapitalize="none"
                />

                <Chips label="Rol" options={ROLES} value={Rol} onChange={setRol} />

                <Text style={common.label}>Activo</Text>
                <Switch
                    value={Activo}
                    onValueChange={setActivo}
                    trackColor={{ false: colors.border, true: colors.accent }}
                    thumbColor={colors.white}
                />
            </FormModal>
        </View>
    )
}