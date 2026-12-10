import GridCard from "../../../components/gridCard"
import { useCart } from "../../../context/cartProvider"
import { colors } from "../../styles/common"

const COLOR_ESTADO = {
    operativa: colors.ok,
    mantenimiento: colors.amber,
    fuera_servicio: colors.danger,
}

export default function CardMachine({ item, canEdit, canDelete, showBuy, FunctionDelete, FunctionEdit }) {
    const { items, addItem, increase, decrease } = useCart()

    // La llave del carrito es tipo + "-" + id
    const cartKey = "maquina-" + item.id
    const quantity = items.find((p) => p.key === cartKey)?.cantidad || 0

    return (
        <GridCard
            uri={item.imagen}
            icon="construct-outline"
            badge={item.estado.replace("_", " ")}
            badgeColor={COLOR_ESTADO[item.estado]}
            title={item.nombre}
            lines={[
                { label: "Codigo", value: item.codigo },
                { label: "Tipo", value: item.tipo },
                { label: "Marca", value: item.marca + (item.modelo ? " " + item.modelo : "") },
            ]}
            canEdit={canEdit}
            canDelete={canDelete}
            showBuy={showBuy}
            quantity={quantity}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
            onIncrease={() => increase(cartKey)}
            onDecrease={() => decrease(cartKey)}
            onBuy={() =>
                addItem({
                    tipo: "maquina",
                    itemId: item.id,
                    nombre: item.nombre,
                    imagen: item.imagen,
                })
            }
        />
    )
}