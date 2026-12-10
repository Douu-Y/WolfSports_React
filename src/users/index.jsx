import { useEffect, useState } from "react"
import { Pressable, Switch, Text, View } from "react-native"
import Chips from "../../components/chips"
import Field from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import useConfirm from "../../components/useConfirm"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { isEmail } from "../services/validators"
import { colors, common } from "../styles/common"
import CardUser from "./components/cardUser"

const ROLES = ["cliente", "admin"].map((r) => ({ value: r, label: r }))

export default function UsersModule() {
    const { isAdmin } = AuthSession()
    const { ask, dialog } = useConfirm()

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)
    const [saving, setSaving] = useState(false)
    const [errors, setErrors] = useState({})

    const [Nombres, setNombres] = useState("")
    const [Apellidos, setApellidos] = useState("")
    const [Email, setEmail] = useState("")
    const [Password, setPassword] = useState("")
    const [Rol, setRol] = useState("cliente")
    const [Activo, setActivo] = useState(true)

    // Escribe en el campo y limpia su error
    const change = (setter, key) => (text) => {
        setter(text)
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    }

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/usuarios")
            setDataList(response.data)
        } catch (error) {
            notify.error("Error", getErrorMessage(error))
        }
    }

    useEffect(() => {
        FunctionsDataList()
    }, [])

    const deleteItem = async (id) => {
        try {
            await api.delete("/usuarios/" + id)
            await FunctionsDataList()
            notify.success("Usuario eliminado")
        } catch (error) {
            notify.error("No se pudo eliminar", getErrorMessage(error))
        }
    }

    const FunctionDelete = (id) => {
        const item = dataList.find((d) => d.id === id)
        ask({
            title: "Eliminar usuario",
            message: `¿Eliminar a "${item?.nombres} ${item?.apellidos}"? Esta acción no se puede deshacer.`,
            confirmText: "Eliminar",
            danger: true,
            onConfirm: () => deleteItem(id),
        })
    }

    const FunctionEdit = (user) => {
        setErrors({})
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
        setErrors({})
        setEditId(null)
        setNombres("")
        setApellidos("")
        setEmail("")
        setPassword("")
        setRol("cliente")
        setActivo(true)
        setIsVisible(true)
    }

    const validate = () => {
        const e = {}
        if (!Nombres.trim()) e.nombres = "Los nombres son obligatorios"
        if (!Apellidos.trim()) e.apellidos = "Los apellidos son obligatorios"
        if (!isEmail(Email)) e.email = "Escribe un correo válido"
        if (!editId && !Password) e.password = "La contraseña es obligatoria"
        else if (Password && Password.length < 8) e.password = "Mínimo 8 caracteres"
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const persist = async () => {
        setSaving(true)
        try {
            const body = {
                nombres: Nombres.trim(),
                apellidos: Apellidos.trim(),
                email: Email.trim(),
                rol: Rol,
                activo: Activo,
            }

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
            notify.success(editId ? "Usuario actualizado" : "Usuario creado")
        } catch (error) {
            notify.error("Error al guardar", getErrorMessage(error))
        } finally {
            setSaving(false)
        }
    }

    const saveData = () => {
        // Los errores se muestran en rojo debajo de cada campo
        if (!validate()) return

        if (editId) {
            ask({
                title: "Guardar cambios",
                message: `¿Actualizar el usuario "${Nombres.trim()} ${Apellidos.trim()}"?`,
                confirmText: "Actualizar",
                onConfirm: persist,
            })
        } else {
            persist()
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
                saving={saving}
                extra={dialog}
            >
                <Field
                    label="Nombres"
                    value={Nombres}
                    onChangeText={change(setNombres, "nombres")}
                    placeholder="Nombres"
                    error={errors.nombres}
                />
                <Field
                    label="Apellidos"
                    value={Apellidos}
                    onChangeText={change(setApellidos, "apellidos")}
                    placeholder="Apellidos"
                    error={errors.apellidos}
                />
                <Field
                    label="Correo"
                    value={Email}
                    onChangeText={change(setEmail, "email")}
                    placeholder="correo@ejemplo.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    error={errors.email}
                />
                <Field
                    label={editId ? "Nueva contraseña (opcional)" : "Contraseña"}
                    value={Password}
                    onChangeText={change(setPassword, "password")}
                    placeholder="Minimo 8 caracteres"
                    secureTextEntry
                    autoCapitalize="none"
                    error={errors.password}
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

            {/* Si el formulario está cerrado, el diálogo (eliminar) va aquí */}
            {!isVisible && dialog}
        </View>
    )
}