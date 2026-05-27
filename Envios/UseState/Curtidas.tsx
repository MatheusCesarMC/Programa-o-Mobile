import { use, useState } from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

export default function Curtidas() {
  const [curtidas, setCurtidas] = useState (0)
  const [curtiu, setCurtiu] = useState (false)

  function handlerCurtiu() {
    if (curtiu){
        setCurtidas(curtidas -1)
        setCurtiu(false)
    }
   else {
        setCurtidas(curtidas +1)
        setCurtiu(true)
   }
}

  return (
    //<View style={{justifyContent:"center",alignItems:"center"}}>
    <View style={styles.container}>
      <Text style={{fontSize:50}}>@matheuscesarTI</Text>
        <TouchableOpacity onPress={handlerCurtiu}>
            <Text style={{fontSize:80}}>{curtiu ? "👊" : "👀"}</Text>
        </TouchableOpacity>
      <Text>{curtidas} Curtir</Text>
            <Text style={{fontSize:20}}>{curtiu ? "Tamo junto!" : "AYUDA"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
