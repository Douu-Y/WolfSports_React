import GridCard from "../../../components/gridCard"

export default function CardCategory({ item, canEdit, canDelete, FunctionDelete, FunctionEdit }) {
    return (
        <GridCard
            uri={item.imagen}
            icon="pricetags-outline"
            title={item.nombre}
            lines={[{ label: "Descripcion", value: item.descripcion || "Sin descripcion" }]}
            canEdit={canEdit}
            canDelete={canDelete}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
        />
    )
}