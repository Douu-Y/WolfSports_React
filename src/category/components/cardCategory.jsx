import GridCard from "../../../components/gridCard"

export default function CardCategory({ item, canEdit, canDelete, FunctionDelete, FunctionEdit, onView }) {
    return (
        <GridCard
            uri={item.imagen}
            icon="pricetags-outline"
            title={item.nombre}
            lines={[{ label: "Descripcion", value: item.descripcion || "Sin descripcion" }]}
            canEdit={canEdit}
            canDelete={canDelete}
            // El botón "Ver productos" se muestra a todos los roles
            showBuy
            buyLabel="VER PRODUCTOS"
            buyIcon="grid-outline"
            onBuy={() => onView(item)}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
        />
    )
}