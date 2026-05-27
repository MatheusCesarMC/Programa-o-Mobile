import { StyleSheet, Text, View, FlatList } from 'react-native';
const frutas =['Banana', 'Maça', 'Uva', 'Abacate', 'Tomate', 'Morango', 'Pitaya', 'Acerola', 'Mamao', 'Laranja', 'Pessego']

export default function Index() {
  return (
    <FlatList
    data={frutas}
    keyExtractor={(item) => item}
    renderItem={({item}) => (
      <View style={styles.container}>
        <Text style={styles.Texto}>{item}</Text>
      </View>
    )}
    ListHeaderComponent={<Text style={styles.Texto}>{frutas.length} Itens na lista</Text>} // conta qtd elementos na lista
    >
    </FlatList> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#dba906e7",
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 3,
    shadowColor: "#fac105",
    shadowRadius: 6,
    textShadowOffset: {width: 0, height: 2},

  },
  Texto: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
