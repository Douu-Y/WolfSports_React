import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import Field from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { common } from "../styles/common"
import CardCategory from "./components/cardCategory"

export default function CategoryModule() {
    const { isAdmin } = AuthSession()

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    // null = creando, con id = editando
    const [editId, setEditId] = useState(null)

    const [Nombre, setNombre] = useState("")
    const [Descripcion, setDescripcion] = useState("")
    const [Imagen, setImagen] = useState("")

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/categorias")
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
            await api.delete("/categorias/" + id)
            FunctionsDataList()
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    const FunctionEdit = (category) => {
        setEditId(category.id)
        setNombre(category.nombre)
        setDescripcion(category.descripcion || "")
        setImagen(category.imagen || "")
        setIsVisible(true)
    }

    const openNew = () => {
        setEditId(null)
        setNombre("")
        setDescripcion("")
        setImagen("")
        setIsVisible(true)
    }

    const saveData = async () => {
        try {
            const body = { nombre: Nombre, descripcion: Descripcion || null, imagen: Imagen || null }

            if (editId) {
                await api.put("/categorias/" + editId, body)
            } else {
                await api.post("/categorias", body)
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
                emptyText="No hay categorias"
                renderItem={({ item }) => (
                    <CardCategory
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
                title={editId ? "Editar categoria" : "Nueva categoria"}
                onClose={() => setIsVisible(false)}
                onSave={saveData}
                saveText={editId ? "ACTUALIZAR" : "GUARDAR"}
            >
                <Field label="Nombre" value={Nombre} onChangeText={setNombre} placeholder="Nombre de la categoria" />
                <Field label="Descripcion" value={Descripcion} onChangeText={setDescripcion} placeholder="Opcional" />
                <Field
                    label="Imagen (URL)"
                    value={Imagen}
                    onChangeText={setImagen}
                    placeholder="https://..."
                    autoCapitalize="none"
                />
            </FormModal>
        </View>
    )
}