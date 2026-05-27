import React from "react";
import{View, StyleSheet} from "react-native"

interface CardProps {
    titulo: string;
    descricao: string;
    backgroundColor?: string;
    borderColor?: string;
}
const Card =({
    titulo,
    descricao,
    backgroundColor = "#f0f0f0",
    borderColor = "#ccc"
}: CardProps) => (
    <View style={[styles.card, { backgroundColor, borderColor }]}>
        <View style = {styles.header}>
           <View style = {[styles.tituloPlaceholder, styles.textPlaceholder]} />
        </View>
        <View style = {[styles.descricaoPlaceholder, styles.textPlaceholder]} />
    </View>
);

const styles = StyleSheet.create({
    card : {
        padding: 16,
        borderRadius: 8,
        borderWidth: 1,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 8},
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2
    }, 

    header: { marginBottom: 12, },
    textPlaceholder: {
        backgroundColor: "#b9ddf4",
        height: 16,
        borderRadius: 4,
    },
    
    tituloPlaceholder: {
        width: '40%',
    },

    descricaoPlaceholder: {
        width: "70%"
    },
})

export default Card;