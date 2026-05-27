import{Text, TouchableOpacity, StyleSheet} from "react-native"

const Botaop =(props:any) => {
    return(
        <TouchableOpacity style={styles.botao}>
            <Text style={styles.texto}>{props.textop}</Text>
        </TouchableOpacity>
    )
}

export default Botaop

const styles = StyleSheet.create({
    botao : {
        width : 300,
        height  : 50,
        backgroundColor : "#084ca5",
        borderRadius : 6,
        borderColor : "#ff00f2",
        borderWidth : 1.5,
        shadowRadius : 2,
        alignItems : "center",
        justifyContent : "center",
        marginBottom : 3,
    },

    texto : {
        color : "#f1f1f1",
        fontSize : 20
    }
})