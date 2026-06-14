const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');
const WebSocket = require('ws');

const app = express();
app.use(express.json());
app.use(cors());

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'smart_city_health';
let db;


// Conexão com o Banco
async function conectarBanco() {
    await client.connect();
    db = client.db(dbName);
    console.log("🍃 Conectado com sucesso ao MongoDB!");
}
conectarBanco();

// ROTA DE INGESTÃO: O Sensor (ESP32) envia dados para cá
app.post('/api/telemetria', async (req, res) => {
    const { geladeira_id, temperatura } = req.body;
    const agora = new Date();

    // Criando a chave do Bucket baseada no início da hora atual (Ex: 20:00:00)
    const inicioDaHora = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate(), agora.getHours());

    try {
        const colecao = db.collection('historico_vacinas');

        // A Mágica do NoSQL: Atualiza o bucket existente ou cria um novo se não existir (Upsert)
        await colecao.updateOne(
            { 
                geladeira_id: geladeira_id, 
                data_hora_bucket: inicioDaHora 
            },
            {
                $inc: { quantidade_leituras: 1 }, // Incrementa o contador
                $push: { 
                    leituras: { 
                        timestamp: agora, 
                        temperatura: parseFloat(temperatura) 
                    } 
                } // Adiciona a leitura ao array
            },
            { upsert: true } // Se não achar o documento com essa hora/geladeira, cria um novo
        );
        const payload = JSON.stringify({
  geladeira_id,
  temperatura: parseFloat(temperatura),
  timestamp: agora
});

console.log('Enviando WS para', wss.clients.size, 'clientes');

wss.clients.forEach((client) => {
  if (client.readyState === WebSocket.OPEN) {
    client.send(payload);
  }
});

        res.status(201).json({ status: "Sucesso", mensagem: "Dado persistido no Bucket." });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ error: "Erro interno ao salvar no MongoDB." });
    }
});

// ROTA DE BUSCA: O Dashboard consome daqui para montar o gráfico
app.get('/api/historico/:geladeira_id', async (req, res) => {
    const { geladeira_id } = req.params;
    
    try {
        const colecao = db.collection('historico_vacinas');
        // Busca os últimos buckets daquela geladeira
        const dados = await colecao.find({ geladeira_id }).sort({ data_hora_bucket: -1 }).limit(5).toArray();
        res.json(dados);
    } catch (erro) {
        res.status(500).json({ error: "Erro ao buscar histórico." });
    }
});

const server = app.listen(3000, '0.0.0.0', () =>
  console.log('API IoT rodando na porta 3000')
);

const wss = new WebSocket.Server({ server });

wss.on('connection', () => {
  console.log('Cliente conectado ao WebSocket');
});

wss.on('connection', () => {
  console.log('Cliente conectado ao WebSocket');
});