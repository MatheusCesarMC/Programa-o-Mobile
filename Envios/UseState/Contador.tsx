import { useState } from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export default function Contador(){
    const  [contador, setContador] = useState(0)

    return(
        <View style={styles.container}>
            <Text>Salve</Text>
            <Text>Voce cliclou {contador} vezes</Text>
            <TouchableOpacity
            onPress={()=>setContador(prev => prev +1)}>
                <Text style={styles.btao}>Clique</Text>
            </TouchableOpacity>
            <TouchableOpacity
            onPress={()=>setContador(0)}>
                <Text style={styles.btaoZerar}>Zerar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',

  }, btao:{
    backgroundColor: "#be3737",
    fontSize: 30

  }, btaoZerar:{
    fontSize: 20,
    backgroundColor: "#f707c3"
  }

});