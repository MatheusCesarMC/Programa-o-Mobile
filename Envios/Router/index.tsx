import { StyleSheet, Text, View, Button } from 'react-native';
import { router } from 'expo-router'

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loja</Text>
      <Button title= "Ver Produto?" onPress={()=>{router.push('/produto')}}></Button>
      <Button title= "Ja tenho Conta, ir para DashBoard?" onPress={()=>{router.replace('/dashboard')}}></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
