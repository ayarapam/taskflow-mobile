import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from './src/telas/Login';

export default function App() {
  return (
    <SafeAreaProvider>
      <Login />
      <StatusBar style="dark" />
    </SafeAreaProvider>

    // <View style={styles.container}>
    //   <Text style={styles.logo}>TaskFlow</Text>
    //   <Text style={styles.subtitulo}>Suas tarefas no
    //     bolso</Text>
    //   <View style={styles.card}>
    //     <Text style={styles.cardTitulo}>Dia 1 concluído</Text>
    //     <Text style={styles.cardTexto}>
    //       "App da Ayara, rodando no celular!"
    //     </Text>
    //   </View>
    //   <View style={styles.card2}>
    //     <Text style={styles.cardTitulo}>Desafio dia 1</Text>
    //     <Text style={styles.cardTexto}>
    //       "Desafio do dia 1 concluído, com sucesso!"
    //     </Text>
    //   </View>
    //   <StatusBar style="auto" />
    // </View>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8FAFC',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 24,
//   },

//   logo: {
//     fontSize: 36,
//     fontWeight: 'bold',
//     color: '#1B5E9A',
//   },

//   subtitulo: {
//     fontSize: 16,
//     color: '#64748B',
//     marginBottom: 32,
//   },

//   card: {
//     width: '100%',
//     backgroundColor: '#FFFFFF',
//     borderRadius: 12,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//   },

//   card2: {
//     width: '100%',
//     backgroundColor: '#cff3d5',
//     borderRadius: 12,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     marginTop: 16,
//   },

//   cardTitulo: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#1E293B',
//     marginBottom: 4,
//   },

//   cardTexto: {
//     fontSize: 15,
//     color: '#475569',
//   },
// });
