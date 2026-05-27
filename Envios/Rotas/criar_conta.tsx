import {View, Text, StyleSheet} from 'react-native'
import {Link} from 'expo-router'

export default function Criar_Conta(){

     return(
          <View style={styles.container}>
              <Text style={styles.titulo}>Crie sua Conta</Text>
              <Link href={'/'}>
                    <Text style={styles.titulo}>Voltar</Text>
              </Link> 
          </View>
     )
}

const styles = StyleSheet.create({
    container : {
     justifyContent: "center",
     alignItems : "center",
     backgroundColor : "#8b6702",
    },
    titulo : {
     fontSize : 42,
     color : "#d6d6d6"
    }
})