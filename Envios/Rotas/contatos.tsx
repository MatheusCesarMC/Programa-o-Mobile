import {View, Text, StyleSheet} from 'react-native'
import {Link} from 'expo-router'

export default function Contatos(){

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
     backgroundColor : "#45b305",
    },
    titulo : {
     fontSize : 42,
     color : "#b3b3b3"
    }
})