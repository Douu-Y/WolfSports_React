import GridCard from "../../../components/gridCard"

export default function CardProduct({ item, canEdit, canDelete, FunctionDelete, FunctionEdit }) {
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
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
        />
    )
}