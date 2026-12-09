import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import Chips from "../../components/chips"
import Field from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { common } from "../styles/common"
import CardProduct from "./components/cardProduct"

const TALLAS = ["XS", "S", "M", "L", "XL", "XXL", "UNICA"].map((t) => ({ value: t, label: t }))

export default function ProductsModule() {
    const { isAdmin } = AuthSession()

    const [dataList, setDataList] = useState([])
    // Categorias para escoger en el formulario
    const [categories, setCategories] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)

    const [Sku, setSku] = useState("")
    const [Nombre, setNombre] = useState("")
    const [Descripcion, setDescripcion] = useState("")
    const [Talla, setTalla] = useState("M")
    const [Precio, setPrecio] = useState("")
    const [Stock, setStock] = useState("")
    const [CategoriaId, setCategoriaId] = useState(null)
    const [Imagen, setImagen] = useState("")

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/productos")
            setDataList(response.data)
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    const FunctionsCategories = async () => {
        try {
            const response = await api.get("/categorias")
            setCategories(response.data)
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    useEffect(() => {
        FunctionsDataList()
    }, [])

    const FunctionDelete = async (id) => {
        try {
            await api.delete("/productos/" + id)
            FunctionsDataList()
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    const FunctionEdit = (product) => {
        FunctionsCategories()
        setEditId(product.id)
        setSku(product.sku)
        setNombre(product.nombre)
        setDescripcion(product.descripcion || "")
        setTalla(product.talla)
        setPrecio(String(product.precio))
        setStock(String(product.stock))
        setCategoriaId(product.categoria_id)
        setImagen(product.imagen || "")
        setIsVisible(true)
    }

    const openNew = () => {
        FunctionsCategories()
        setEditId(null)
        setSku("")
        setNombre("")
        setDescripcion("")
        setTalla("M")
        setPrecio("")
        setStock("")
        setCategoriaId(null)
        setImagen("")
        setIsVisible(true)
    }

    const saveData = async () => {
        if (!CategoriaId) {
            notify("Faltan datos", "Selecciona una categoria")
            return
        }

        try {
            const body = {
                sku: Sku,
                nombre: Nombre,
                descripcion: Descripcion || null,
                talla: Talla,
                precio: Number(Precio), // la API espera un entero (pesos COP)
                stock: Number(Stock),
                categoria_id: CategoriaId,
                imagen: Imagen || null,
            }

            if (editId) {
                await api.put("/productos/" + editId, body)
            } else {
                await api.post("/productos", body)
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
                emptyText="No hay productos"
                renderItem={({ item }) => (
                    <CardProduct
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
                title={editId ? "Editar producto" : "Nuevo producto"}
                onClose={() => setIsVisible(false)}
                onSave={saveData}
                saveText={editId ? "ACTUALIZAR" : "GUARDAR"}
            >
                <Field label="SKU" value={Sku} onChangeText={setSku} placeholder="CAM-001" autoCapitalize="characters" />
                <Field label="Nombre" value={Nombre} onChangeText={setNombre} placeholder="Nombre del producto" />
                <Field label="Descripcion" value={Descripcion} onChangeText={setDescripcion} placeholder="Opcional" />
                <Field
                    label="Imagen (URL)"
                    value={Imagen}
                    onChangeText={setImagen}
                    placeholder="https://..."
                    autoCapitalize="none"
                />
                <Field label="Precio (COP)" value={Precio} onChangeText={setPrecio} placeholder="59900" keyboardType="numeric" />
                <Field label="Stock" value={Stock} onChangeText={setStock} placeholder="20" keyboardType="numeric" />

                <Chips label="Talla" options={TALLAS} value={Talla} onChange={setTalla} />
                <Chips
                    label="Categoria"
                    options={categories.map((c) => ({ value: c.id, label: c.nombre }))}
                    value={CategoriaId}
                    onChange={setCategoriaId}
                />
            </FormModal>
        </View>
    )
}