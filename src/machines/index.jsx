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
import CardMachine from "./components/cardMachine"

const ESTADOS = ["operativa", "mantenimiento", "fuera_servicio"].map((e) => ({
    value: e,
    label: e.replace("_", " "),
}))

export default function MachinesModule() {
    const { isAdmin } = AuthSession()

    const [dataList, setDataList] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [editId, setEditId] = useState(null)

    const [Codigo, setCodigo] = useState("")
    const [Nombre, setNombre] = useState("")
    const [Tipo, setTipo] = useState("")
    const [Marca, setMarca] = useState("")
    const [Modelo, setModelo] = useState("")
    const [Estado, setEstado] = useState("operativa")
    const [Fecha, setFecha] = useState("")
    const [Ubicacion, setUbicacion] = useState("")
    const [Imagen, setImagen] = useState("")

    const FunctionsDataList = async () => {
        try {
            const response = await api.get("/maquinas")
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
            await api.delete("/maquinas/" + id)
            FunctionsDataList()
        } catch (error) {
            notify("Error", getErrorMessage(error))
        }
    }

    const FunctionEdit = (machine) => {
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

    const saveData = async () => {
        try {
            const body = {
                codigo: Codigo,
                nombre: Nombre,
                tipo: Tipo,
                marca: Marca,
                modelo: Modelo || null,
                estado: Estado,
                fecha_adquisicion: Fecha || null, // formato AAAA-MM-DD
                ubicacion: Ubicacion || null,
                imagen: Imagen || null,
            }

            if (editId) {
                await api.put("/maquinas/" + editId, body)
            } else {
                await api.post("/maquinas", body)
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
            >
                <Field label="Codigo" value={Codigo} onChangeText={setCodigo} placeholder="MAQ-010" autoCapitalize="characters" />
                <Field label="Nombre" value={Nombre} onChangeText={setNombre} placeholder="Nombre de la maquina" />
                <Field label="Tipo" value={Tipo} onChangeText={setTipo} placeholder="Bordadora" />
                <Field label="Marca" value={Marca} onChangeText={setMarca} placeholder="Juki" />
                <Field label="Modelo" value={Modelo} onChangeText={setModelo} placeholder="Opcional" />
                <Field label="Fecha de adquisicion" value={Fecha} onChangeText={setFecha} placeholder="AAAA-MM-DD (opcional)" />
                <Field label="Ubicacion" value={Ubicacion} onChangeText={setUbicacion} placeholder="Planta 1 (opcional)" />
                <Field
                    label="Imagen (URL)"
                    value={Imagen}
                    onChangeText={setImagen}
                    placeholder="https://..."
                    autoCapitalize="none"
                />

                <Chips label="Estado" options={ESTADOS} value={Estado} onChange={setEstado} />
            </FormModal>
        </View>
    )
}