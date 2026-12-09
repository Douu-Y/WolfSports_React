import { FlatList, Text } from "react-native"
import { common } from "../src/styles/common"

// Lista de tarjetas de 2 en 2
export default function GridList({ data, renderItem, emptyText }) {
    return (
        <FlatList
            data={data}
            numColumns={2}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={common.grid}
            renderItem={renderItem}
            ListEmptyComponent={<Text style={common.empty}>{emptyText}</Text>}
        />
    )
}