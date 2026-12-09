import GridCard from "../../../components/gridCard"
import { useCart } from "../../../context/cartProvider"

export default function CardProduct({ item, canEdit, canDelete, showBuy, FunctionDelete, FunctionEdit }) {
    const { addItem } = useCart()

    return (
        <GridCard
            uri={item.imagen}
            icon="shirt-outline"
            badge={"$" + Number(item.precio).toLocaleString("es-CO")}
            title={item.nombre}
            lines={[
                { label: "SKU", value: item.sku },
                { label: "Talla / Stock", value: item.talla + " · " + item.stock + " und" },
                { label: "Categoria", value: item.categoria },
            ]}
            canEdit={canEdit}
            canDelete={canDelete}
            showBuy={showBuy}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
            onBuy={() =>
                addItem({
                    tipo: "producto",
                    itemId: item.id,
                    nombre: item.nombre,
                    precio: Number(item.precio),
                    imagen: item.imagen,
                    max: Number(item.stock), // no deja pedir más del stock
                })
            }
        />
    )
}