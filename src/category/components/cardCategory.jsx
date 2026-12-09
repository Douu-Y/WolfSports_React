import GridCard from "../../../components/gridCard"
import { useCart } from "../../../context/cartProvider"

export default function CardCategory({ item, canEdit, canDelete, showBuy, FunctionDelete, FunctionEdit }) {
    const { addItem } = useCart()

    return (
        <GridCard
            uri={item.imagen}
            icon="pricetags-outline"
            title={item.nombre}
            lines={[{ label: "Descripcion", value: item.descripcion || "Sin descripcion" }]}
            canEdit={canEdit}
            canDelete={canDelete}
            showBuy={showBuy}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
            onBuy={() =>
                addItem({
                    tipo: "categoria",
                    itemId: item.id,
                    nombre: item.nombre,
                    imagen: item.imagen,
                })
            }
        />
    )
}