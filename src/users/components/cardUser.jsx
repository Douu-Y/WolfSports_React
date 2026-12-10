import GridCard from "../../../components/gridCard"
import { colors } from "../../styles/common"

export default function CardUser({ item, canEdit, canDelete, FunctionDelete, FunctionEdit }) {
    return (
        <GridCard
            showImage={false}
            badge={item.rol}
            badgeColor={item.rol === "admin" ? colors.amber : colors.accent}
            title={item.nombres + " " + item.apellidos}
            lines={[
                { label: "Correo", value: item.email },
                { label: "Estado", value: item.activo ? "Activo" : "Inactivo" },
            ]}
            canEdit={canEdit}
            canDelete={canDelete}
            onDelete={() => FunctionDelete(item.id)}
            onEdit={() => FunctionEdit(item)}
        />
    )
}  