import React from "react";
import { View, Text, StyleSheet } from 'react-native';

const subtitulo = () => {
    return <View><Text style = {styles.sTitulo}>Criar conta?</Text></View>
}

export default subtitulo

const styles = StyleSheet.create({
    sTitulo : {
        fontSize : 26,
        color : "#084ca5",
    }
})