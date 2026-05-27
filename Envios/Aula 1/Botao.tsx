import {TouchableOpacity, Text, StyleSheet} from "react-native"

const botao = () => {
    return (
        <TouchableOpacity style ={styles.bTao}>
            <Text style ={styles.text}>Logar</Text>
        </TouchableOpacity>
    )
}

export default botao

const styles = StyleSheet.create({
    bTao: {
        width : 300,
        height  : 50,
        backgroundColor : "#084ca5",
        borderRadius : 6,
        borderColor : "#ff00f2",
        borderWidth : 1.5,
        shadowRadius : 2,
        alignItems : "center",
        justifyContent : "center"
    },

    text : {
        color : "#f1f1f1",
        fontSize : 20
    }
})