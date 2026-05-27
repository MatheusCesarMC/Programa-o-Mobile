import {View, Text, StyleSheet, Image} from 'react-native'
import {Link} from 'expo-router'

export default function Index(){
    return(
            <View style={styles.principal}>
                <View style={styles.header}>
                    <Text style={{fontSize: 17}}>Meu App Rotas</Text>
                    <View style={styles.nav}>
                        <Link style={styles.link} href={'/criar_conta'}>Criar Conta</Link>
                        <Link style={styles.link} href={'/contatos'}>Contatos</Link>
                        <Link style={styles.link} href={'/produtos'}>Produtos</Link>
                        <Link style={styles.link} href={'/sobre'}>Sobre</Link>
                    </View>
                </View>
                <View style={styles.body}>
                    <Image style={styles.imagem} source={require("../../assets/images/GreatTeacherOnizuka.png")}/>
                </View>
                <View style={styles.footer}>
                    <Text style={styles.texto}>copyright @2026</Text>
                </View>
            </View>
    )
}

const styles = StyleSheet.create({
    principal : {
        flex : 1
    },
    header : {
        height : 60,
        backgroundColor : "#c47f01",
        justifyContent : 'center',
        alignItems : 'center'
    },
    body : {
        flex : 1,
        justifyContent : 'center',
        alignItems : 'center',
        backgroundColor : "#633c03",
        gap : 16
    },
    footer : {
        height : 50,
        backgroundColor: "#9e6700",
        justifyContent : 'center',
        alignItems : 'center'
    },
    nav : {
        flexDirection : 'row',
        gap : 36,
        marginTop : 6
    },
    link : {
        fontSize: 20,
        color: "#000000"
    },
    imagem :{
        width: 550,  
        height: 500,  
        resizeMode: 'contain',
    },
    texto : {
        color: "#000000",
        fontSize: 15
    }
})