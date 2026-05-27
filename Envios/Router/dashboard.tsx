import {View, Text} from 'react-native'

export default function Dashboard(){
    return(
        <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
            <Text style={{fontSize: 30}}>Seja bem vindo a tela de DASHBORD</Text>
            <Text style={{fontSize: 20}}>Nao tem como voltar para a loja daqui</Text>
        </View>
    )
}