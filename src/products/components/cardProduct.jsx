import ProductCard from "../../../components/productCard"
import { useCart } from "../../../context/cartProvider"

export default function CardProduct({ item, canEdit, canDelete, showBuy, FunctionDelete, FunctionEdit }) {
    const { items, addItem, increase, decrease } = useCart()

    // La llave del carrito es tipo + "-" + id
    const cartKey = "producto-" + item.id
    const quantity = items.find((p) => p.key === cartKey)?.cantidad || 0

    return (
        <ProductCard
            uri={item.imagen}
            name={item.nombre}
            sku={item.sku}
            price={item.precio}
            size={item.talla}
            stock={Number(item.stock)}
            category={item.categoria}
            quantity={quantity}
            showBuy={showBuy}
            canEdit={canEdit}
            canDelete={canDelete}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
            onIncrease={() => increase(cartKey)}
            onDecrease={() => decrease(cartKey)}
            onAdd={() =>
                addItem({
                    tipo: "producto",
                    itemId: item.id,
                    nombre: item.nombre,
                    precio: Number(item.precio),
                    imagen: item.imagen,
                    detalle: "Talla " + item.talla + " · " + item.sku,
                    max: Number(item.stock), // no deja pedir más del stock
                })
            }
        />
    )
}