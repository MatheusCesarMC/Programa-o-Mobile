import {View, Text, StyleSheet} from 'react-native'
import {Link} from 'expo-router'

export default function Produtos(){

     return(
          <View style={styles.container}>
              <Text style={styles.titulo}>Sobre a empresa</Text>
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
     backgroundColor : "#0ed450",
    },
    titulo : {
     fontSize : 42,
     color : "#000000"
    }
})