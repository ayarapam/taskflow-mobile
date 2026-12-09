import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Login from './src/telas/Login';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AuthProvider, useAuth } from './src/contextos/AuthContext';
import Tarefas from './src/telas/Tarefas';

export default function App() {

  function Telas() {
    const { logado, carregando } = useAuth();
    if (carregando) {
      return (
        <View style={styles.carregando}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      );
    }
    return logado ? <Tarefas /> : <Login />;
  }


  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Telas />
        <StatusBar style="dark" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
});


