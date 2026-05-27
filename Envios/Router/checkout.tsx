import {View, Text, Button} from 'react-native'
import { router } from 'expo-router'

export default function Checkout(){
    return(
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12}}>
            <Text>Confirmar a compra?</Text>
            <Button title= "Confirmar?" onPress={()=>{alert('Compra realizada!'); router.dismiss()}}></Button>
            <Button title= "Cancelar?" onPress={()=>{router.dismiss()}}></Button>
        </View>
    )   
}