import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';

export default function HomeScreen() {
  const [dados, setDados] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
  carregarDados();

  const socket = new WebSocket('ws://192.168.0.102:3000');

  socket.onopen = () => {
    console.log('WebSocket conectado');
  };

  socket.onmessage = (event) => {
  console.log('WS RECEBEU:', event.data);

  setTimeout(() => {
    carregarDados();
  }, 250);
};

  socket.onerror = (error) => {
    console.log('ERRO WS:', error);
  };

  socket.onclose = (event) => {
    console.log('WS FECHOU:', event.code);
  };

  return () => socket.close();
}, []);

async function carregarDados() {
  try {
    console.log('Buscando dados...');

    setCarregando(true);

    const resposta = await fetch(
      'http://192.168.0.102:3000/api/historico/posto_centro_01'
    );

    const json = await resposta.json();
    setDados(json);
  } catch (erro) {
    console.log('ERRO FETCH:', erro);
    console.log('ERRO FETCH:', JSON.stringify(erro));
  } finally {
    setCarregando(false);
  }
}

  return (
    <ScrollView
      style={styles.tela}
      refreshControl={
        <RefreshControl
          refreshing={carregando}
          onRefresh={carregarDados}
        />
      }
    >
      <Text style={styles.titulo}>🏥 Central de Saúde</Text>

      <Text style={styles.subtitulo}>
        Monitoramento de Temperatura
      </Text>

      {dados.map((bucket, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.geladeira}>
            🧊 {bucket.geladeira_id}
          </Text>

          <Text style={styles.info}>
            Leituras registradas: {bucket.quantidade_leituras}
          </Text>

          <View style={styles.divisor} />

          {bucket.leituras
            .slice()
            .reverse()
            .map((leitura: any, i: number) => (
              <View key={i} style={styles.linhaLeitura}>
                <Text style={styles.hora}>
                  {new Date(leitura.timestamp).toLocaleTimeString()}
                </Text>

                <Text style={styles.temp}>
                  {leitura.temperatura}°C
                </Text>
              </View>
            ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    padding: 20,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 20,
  },

  subtitulo: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,

    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 3,
  },

  geladeira: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  info: {
    marginTop: 5,
    color: '#666',
  },

  divisor: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 12,
  },

  linhaLeitura: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  hora: {
    color: '#666',
  },

  temp: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});