import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function TarefasScreen() {
  // Lista simples de tarefas
  const tarefas = [
    'Entregar atividade de lógica',
    'Revisar navegação do Drawer',
    'Estudar componentes de lista',
    'Finalizar layout da Disciplinas'
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.emoji}>📝</Text>
      <Text style={styles.text}>Tarefas</Text>

      <View style={styles.lista}>
        {tarefas.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.itemText}>• {item}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f4ff',
    paddingVertical: 50,
  },
  emoji: {
    fontSize: 48,
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 20,
  },
  lista: {
    width: '80%',
  },
  item: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  itemText: {
    fontSize: 18,
    color: '#334155',
  },
});