import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import Field from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import useConfirm from "../../components/useConfirm"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { isUrl } from "../services/validators"
import { common } from "../styles/common"
import CardCategory from "./components/cardCategory"
import CategoryProductsModal from "./components/categoryProductsModal"

export default function CategoryModule() {
    const { isAdmin } = AuthSession()
    const { ask, dialog } = useConfirm()

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    // null = creando, con id = editando
    const [editId, setEditId] = useState(null)
    const [saving, setSaving] = useState(false)
    const [errors, setErrors] = useState({})
    // Categoría cuyos productos se están viendo (null = modal cerrado)
    const [viewing, setViewing] = useState(null)

    const [Nombre, setNombre] = useState("")
    const [Descripcion, setDescripcion] = useState("")
    const [Imagen, setImagen] = useState("")

    // Escribe en el campo y limpia su error
    const change = (setter, key) => (text) => {
        setter(text)
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    }

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/categorias")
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
            await api.delete("/categorias/" + id)
            await FunctionsDataList()
            notify.success("Categoría eliminada")
        } catch (error) {
            notify.error("No se pudo eliminar", getErrorMessage(error))
        }
    }

    const FunctionDelete = (id) => {
        const item = dataList.find((d) => d.id === id)
        ask({
            title: "Eliminar categoría",
            message: `¿Eliminar "${item?.nombre}"? Esta acción no se puede deshacer.`,
            confirmText: "Eliminar",
            danger: true,
            onConfirm: () => deleteItem(id),
        })
    }

    const FunctionEdit = (category) => {
        setErrors({})
        setEditId(category.id)
        setNombre(category.nombre)
        setDescripcion(category.descripcion || "")
        setImagen(category.imagen || "")
        setIsVisible(true)
    }

    const openNew = () => {
        setErrors({})
        setEditId(null)
        setNombre("")
        setDescripcion("")
        setImagen("")
        setIsVisible(true)
    }

    const validate = () => {
        const e = {}
        if (!Nombre.trim()) e.nombre = "El nombre es obligatorio"
        else if (Nombre.trim().length < 3) e.nombre = "Mínimo 3 caracteres"
        if (Imagen.trim() && !isUrl(Imagen)) e.imagen = "Escribe una URL válida (https://...)"
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const persist = async () => {
        setSaving(true)
        try {
            const body = {
                nombre: Nombre.trim(),
                descripcion: Descripcion.trim() || null,
                imagen: Imagen.trim() || null,
            }

            if (editId) {
                await api.put("/categorias/" + editId, body)
            } else {
                await api.post("/categorias", body)
            }

            await FunctionsDataList()
            setIsVisible(false)
            notify.success(editId ? "Categoría actualizada" : "Categoría creada")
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
                message: `¿Actualizar la categoría "${Nombre.trim()}"?`,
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
                emptyText="No hay categorias"
                renderItem={({ item }) => (
                    <CardCategory
                        item={item}
                        canEdit={isAdmin}
                        canDelete={isAdmin}
                        FunctionDelete={FunctionDelete}
                        FunctionEdit={FunctionEdit}
                        onView={setViewing}
                    />
                )}
            />

            <FormModal
                visible={isVisible}
                title={editId ? "Editar categoria" : "Nueva categoria"}
                onClose={() => setIsVisible(false)}
                onSave={saveData}
                saveText={editId ? "ACTUALIZAR" : "GUARDAR"}
                saving={saving}
                extra={dialog}
            >
                <Field
                    label="Nombre"
                    value={Nombre}
                    onChangeText={change(setNombre, "nombre")}
                    placeholder="Nombre de la categoria"
                    error={errors.nombre}
                />
                <Field label="Descripcion" value={Descripcion} onChangeText={setDescripcion} placeholder="Opcional" />
                <Field
                    label="Imagen (URL)"
                    value={Imagen}
                    onChangeText={change(setImagen, "imagen")}
                    placeholder="https://..."
                    autoCapitalize="none"
                    error={errors.imagen}
                />
            </FormModal>

            {/* Productos de la categoría seleccionada */}
            <CategoryProductsModal visible={!!viewing} category={viewing} onClose={() => setViewing(null)} />

            {/* Si el formulario está cerrado, el diálogo (eliminar) va aquí */}
            {!isVisible && dialog}
        </View>
    )
}