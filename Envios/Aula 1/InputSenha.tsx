import React from "react";
import { TextInput, StyleSheet } from "react-native";

const inputSenha = () => {
    return (
        <TextInput placeholder = "Digite sua senha"
        secureTextEntry ={true}
        style = {styles.input}
    />
    )
}

export default inputSenha

const styles = StyleSheet.create({
    input: {
        width: 300,
        height: 40,
        borderWidth: 1.5,
        borderColor: "#ff00f2",
        borderRadius: 6,
        paddingHorizontal: 10,
        backgroundColor: "#f0f0f0",
        fontSize: 15,
        marginBottom: 10,
        color: "#000000",
        shadowRadius : 2
  },
}); 