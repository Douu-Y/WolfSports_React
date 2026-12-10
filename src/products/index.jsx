import { useEffect, useState } from "react"
import { Pressable, Text, View } from "react-native"
import Chips from "../../components/chips"
import Field, { FieldError } from "../../components/field"
import FormModal from "../../components/formModal"
import GridList from "../../components/gridList"
import useConfirm from "../../components/useConfirm"
import { AuthSession } from "../../context/authProvider"
import api, { getErrorMessage } from "../services/api"
import { notify } from "../services/notify"
import { isNonNegativeInt, isPositiveInt, isUrl } from "../services/validators"
import { common } from "../styles/common"
import CardProduct from "./components/cardProduct"

const TALLAS = ["XS", "S", "M", "L", "XL", "XXL", "UNICA"].map((t) => ({ value: t, label: t }))

export default function ProductsModule() {
    const { isAdmin } = AuthSession()
    const { ask, dialog } = useConfirm()

    const [dataList, setDataList] = useState([])
    // Categorias para escoger en el formulario
    const [categories, setCategories] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)
    const [saving, setSaving] = useState(false)
    const [errors, setErrors] = useState({})

    const [Sku, setSku] = useState("")
    const [Nombre, setNombre] = useState("")
    const [Descripcion, setDescripcion] = useState("")
    const [Talla, setTalla] = useState("M")
    const [Precio, setPrecio] = useState("")
    const [Stock, setStock] = useState("")
    const [CategoriaId, setCategoriaId] = useState(null)
    const [Imagen, setImagen] = useState("")

    // Escribe en el campo y limpia su error
    const change = (setter, key) => (value) => {
        setter(value)
        if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
    }

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/productos")
            setDataList(response.data)
        } catch (error) {
            notify.error("Error", getErrorMessage(error))
        }
    }

    const FunctionsCategories = async () => {
        try {
            const response = await api.get("/categorias")
            setCategories(response.data)
        } catch (error) {
            notify.error("Error", getErrorMessage(error))
        }
    }

    useEffect(() => {
        FunctionsDataList()
    }, [])

    const deleteItem = async (id) => {
        try {
            await api.delete("/productos/" + id)
            await FunctionsDataList()
            notify.success("Producto eliminado")
        } catch (error) {
            notify.error("No se pudo eliminar", getErrorMessage(error))
        }
    }

    const FunctionDelete = (id) => {
        const item = dataList.find((d) => d.id === id)
        ask({
            title: "Eliminar producto",
            message: `¿Eliminar "${item?.nombre}"? Esta acción no se puede deshacer.`,
            confirmText: "Eliminar",
            danger: true,
            onConfirm: () => deleteItem(id),
        })
    }

    const FunctionEdit = (product) => {
        FunctionsCategories()
        setErrors({})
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
        setErrors({})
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

    const validate = () => {
        const e = {}
        if (!Sku.trim()) e.sku = "El SKU es obligatorio"
        if (!Nombre.trim()) e.nombre = "El nombre es obligatorio"
        if (!Precio.trim()) e.precio = "El precio es obligatorio"
        else if (!isPositiveInt(Precio)) e.precio = "Debe ser un número entero mayor a 0"
        if (!Stock.trim()) e.stock = "El stock es obligatorio"
        else if (!isNonNegativeInt(Stock)) e.stock = "Debe ser un número entero (0 o más)"
        if (!CategoriaId) e.categoria = "Selecciona una categoría"
        if (Imagen.trim() && !isUrl(Imagen)) e.imagen = "Escribe una URL válida (https://...)"
        setErrors(e)
        return Object.keys(e).length === 0
    }

    const persist = async () => {
        setSaving(true)
        try {
            const body = {
                sku: Sku.trim(),
                nombre: Nombre.trim(),
                descripcion: Descripcion.trim() || null,
                talla: Talla,
                precio: Number(Precio), // la API espera un entero (pesos COP)
                stock: Number(Stock),
                categoria_id: CategoriaId,
                imagen: Imagen.trim() || null,
            }

            if (editId) {
                await api.put("/productos/" + editId, body)
            } else {
                await api.post("/productos", body)
            }

            await FunctionsDataList()
            setIsVisible(false)
            notify.success(editId ? "Producto actualizado" : "Producto creado")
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
                message: `¿Actualizar el producto "${Nombre.trim()}"?`,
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
                saving={saving}
                extra={dialog}
            >
                <Field
                    label="SKU"
                    value={Sku}
                    onChangeText={change(setSku, "sku")}
                    placeholder="CAM-001"
                    autoCapitalize="characters"
                    error={errors.sku}
                />
                <Field
                    label="Nombre"
                    value={Nombre}
                    onChangeText={change(setNombre, "nombre")}
                    placeholder="Nombre del producto"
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
                <Field
                    label="Precio (COP)"
                    value={Precio}
                    onChangeText={change(setPrecio, "precio")}
                    placeholder="59900"
                    keyboardType="numeric"
                    error={errors.precio}
                />
                <Field
                    label="Stock"
                    value={Stock}
                    onChangeText={change(setStock, "stock")}
                    placeholder="20"
                    keyboardType="numeric"
                    error={errors.stock}
                />

                <Chips label="Talla" options={TALLAS} value={Talla} onChange={setTalla} />
                <Chips
                    label="Categoria"
                    options={categories.map((c) => ({ value: c.id, label: c.nombre }))}
                    value={CategoriaId}
                    onChange={change(setCategoriaId, "categoria")}
                />
                <FieldError message={errors.categoria} />
                        </FormModal>

            {!isVisible && dialog}
        </View>
    )
}