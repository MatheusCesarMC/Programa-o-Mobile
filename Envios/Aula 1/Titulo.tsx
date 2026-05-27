import React from "react"; //opcional
import { View, Text, StyleSheet} from 'react-native';

const titulo = () => {
    return <View style={styles.container}>
        <Text style={styles.titulo}>Tela de login</Text>
        </View>
}

export default titulo


const styles = StyleSheet.create({
    titulo : {
        fontFamily : "Arial, sans-serif",
        fontSize : 50,
        margin : 10,
        textAlign : "center",
        color : "#f5f5f5",
    },

    container : {
        backgroundColor : "#084ca5",
        marginBottom : 10,
        borderRadius : 6
    }
})