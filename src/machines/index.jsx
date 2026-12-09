import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import Chips from "../../components/chips"
import Field from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import useConfirm from "../../components/useConfirm"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { isDate, isUrl } from "../services/validators"
import { common } from "../styles/common"
import CardMachine from "./components/cardMachine"

const ESTADOS = ["operativa", "mantenimiento", "fuera_servicio"].map((e) => ({
    value: e,
    label: e.replace("_", " "),
}))

export default function MachinesModule() {
    const { isAdmin } = AuthSession()
    const { ask, dialog } = useConfirm()

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)
    const [saving, setSaving] = useState(false)
    const [errors, setErrors] = useState({})

    const [Codigo, setCodigo] = useState("")
    const [Nombre, setNombre] = useState("")
    const [Tipo, setTipo] = useState("")
    const [Marca, setMarca] = useState("")
    const [Modelo, setModelo] = useState("")
    const [Estado, setEstado] = useState("operativa")
    const [Fecha, setFecha] = useState("")
    const [Ubicacion, setUbicacion] = useState("")
    const [Imagen, setImagen] = useState("")

    // Escribe en el campo y limpia su error
    const change = (setter, key) => (text) => {
        setter(text)
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    }

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/maquinas")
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
            await api.delete("/maquinas/" + id)
            await FunctionsDataList()
            notify.success("Máquina eliminada")
        } catch (error) {
            notify.error("No se pudo eliminar", getErrorMessage(error))
        }
    }

    const FunctionDelete = (id) => {
        const item = dataList.find((d) => d.id === id)
        ask({
            title: "Eliminar máquina",
            message: `¿Eliminar "${item?.nombre}"? Esta acción no se puede deshacer.`,
            confirmText: "Eliminar",
            danger: true,
            onConfirm: () => deleteItem(id),
        })
    }

    const FunctionEdit = (machine) => {
        setErrors({})
        setEditId(machine.id)
        setCodigo(machine.codigo)
        setNombre(machine.nombre)
        setTipo(machine.tipo)
        setMarca(machine.marca)
        setModelo(machine.modelo || "")
        setEstado(machine.estado)
        setFecha(machine.fecha_adquisicion || "")
        setUbicacion(machine.ubicacion || "")
        setImagen(machine.imagen || "")
        setIsVisible(true)
    }

    const openNew = () => {
        setErrors({})
        setEditId(null)
        setCodigo("")
        setNombre("")
        setTipo("")
        setMarca("")
        setModelo("")
        setEstado("operativa")
        setFecha("")
        setUbicacion("")
        setImagen("")
        setIsVisible(true)
    }

    const validate = () => {
        const e = {}
        if (!Codigo.trim()) e.codigo = "El código es obligatorio"
        if (!Nombre.trim()) e.nombre = "El nombre es obligatorio"
        if (!Tipo.trim()) e.tipo = "El tipo es obligatorio"
        if (!Marca.trim()) e.marca = "La marca es obligatoria"
        if (Fecha.trim() && !isDate(Fecha.trim())) e.fecha = "Usa el formato AAAA-MM-DD y una fecha real"
        if (Imagen.trim() && !isUrl(Imagen)) e.imagen = "Escribe una URL válida (https://...)"
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const persist = async () => {
        setSaving(true)
        try {
            const body = {
                codigo: Codigo.trim(),
                nombre: Nombre.trim(),
                tipo: Tipo.trim(),
                marca: Marca.trim(),
                modelo: Modelo.trim() || null,
                estado: Estado,
                fecha_adquisicion: Fecha.trim() || null, // formato AAAA-MM-DD
                ubicacion: Ubicacion.trim() || null,
                imagen: Imagen.trim() || null,
            }

            if (editId) {
                await api.put("/maquinas/" + editId, body)
            } else {
                await api.post("/maquinas", body)
            }

            await FunctionsDataList()
            setIsVisible(false)
            notify.success(editId ? "Máquina actualizada" : "Máquina creada")
        } catch (error) {
            notify.error("Error al guardar", getErrorMessage(error))
        } finally {
            setSaving(false)
        }
    }

    const saveData = () => {
        if (!validate()) {
            notify.error("Revisa el formulario", "Hay campos con errores")
            return
        }
        if (editId) {
            ask({
                title: "Guardar cambios",
                message: `¿Actualizar la máquina "${Nombre.trim()}"?`,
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
                emptyText="No hay maquinas"
                renderItem={({ item }) => (
                    <CardMachine
                        item={item}
                        canEdit={isAdmin}
                        canDelete={isAdmin}
                        showBuy={!isAdmin}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                    />
                )}
            />

            <FormModal
                visible={isVisible}
                title={editId ? "Editar maquina" : "Nueva maquina"}
                onClose={() => setIsVisible(false)}
                onSave={saveData}
                saveText={editId ? "ACTUALIZAR" : "GUARDAR"}
                saving={saving}
                extra={dialog}
            >
                <Field
                    label="Codigo"
                    value={Codigo}
                    onChangeText={change(setCodigo, "codigo")}
                    placeholder="MAQ-010"
                    autoCapitalize="characters"
                    error={errors.codigo}
                />
                <Field
                    label="Nombre"
                    value={Nombre}
                    onChangeText={change(setNombre, "nombre")}
                    placeholder="Nombre de la maquina"
                    error={errors.nombre}
                />
                <Field
                    label="Tipo"
                    value={Tipo}
                    onChangeText={change(setTipo, "tipo")}
                    placeholder="Bordadora"
                    error={errors.tipo}
                />
                <Field
                    label="Marca"
                    value={Marca}
                    onChangeText={change(setMarca, "marca")}
                    placeholder="Juki"
                    error={errors.marca}
                />
                <Field label="Modelo" value={Modelo} onChangeText={setModelo} placeholder="Opcional" />
                <Field
                    label="Fecha de adquisicion"
                    value={Fecha}
                    onChangeText={change(setFecha, "fecha")}
                    placeholder="AAAA-MM-DD (opcional)"
                    error={errors.fecha}
                />
                <Field label="Ubicacion" value={Ubicacion} onChangeText={setUbicacion} placeholder="Planta 1 (opcional)" />
                <Field
                    label="Imagen (URL)"
                    value={Imagen}
                    onChangeText={change(setImagen, "imagen")}
                    placeholder="https://..."
                    autoCapitalize="none"
                    error={errors.imagen}
                />

                <Chips label="Estado" options={ESTADOS} value={Estado} onChange={setEstado} />
            </FormModal>

            {/* Si el formulario está cerrado, el diálogo (eliminar) va aquí */}
            {!isVisible && dialog}
        </View>
    )
}