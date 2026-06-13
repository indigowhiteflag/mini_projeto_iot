# Mini Projeto IoT - Monitoramento de Temperatura de Vacinas

## Descrição

Sistema de monitoramento de temperatura para armazenamento de vacinas utilizando:

- Node.js
- Express
- MongoDB
- React Native (Expo)
- WebSocket

O sistema recebe leituras de temperatura enviadas por sensores IoT, armazena os dados em MongoDB utilizando o padrão Bucket e atualiza o dashboard em tempo real através de WebSocket.

---

## Tecnologias Utilizadas

### Backend

- Node.js
- Express
- MongoDB
- ws (WebSocket)

### Frontend

- React Native
- Expo
- TypeScript

---

## Estrutura do Projeto

```text
mini_projeto_iot/
├── backend/
│   ├── server.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   ├── package.json
│
└── README.md
```

---

## Instalação

### Backend

Entrar na pasta:

```bash
cd backend
```

Instalar dependências:

```bash
npm install
```

Executar:

```bash
npm start
```

---

### Frontend

Entrar na pasta:

```bash
cd frontend
```

Instalar dependências:

```bash
npm install
```

Executar:

```bash
npm start
```

---

## Banco de Dados

Foi utilizado MongoDB para armazenamento dos dados.

### Coleção

```text
historico_vacinas
```

### Exemplo de Documento

```json
{
  "geladeira_id": "posto_centro_01",
  "data_hora_bucket": "2026-06-12T23:00:00.000Z",
  "quantidade_leituras": 5,
  "leituras": [
    {
      "timestamp": "2026-06-12T23:10:00.000Z",
      "temperatura": 4.5
    }
  ]
}
```

---

## Padrão Bucket

Os dados não são armazenados em um documento para cada leitura realizada.

As leituras são agrupadas por:

- Geladeira
- Hora

Esse padrão reduz a quantidade de documentos armazenados e melhora a eficiência das consultas realizadas pelo sistema.

---

## Endpoints

### Registrar Telemetria

```http
POST /api/telemetria
```

#### Exemplo de Requisição

```json
{
  "geladeira_id": "posto_centro_01",
  "temperatura": 4.5
}
```

---

### Consultar Histórico

```http
GET /api/historico/posto_centro_01
```

Retorna os últimos buckets armazenados para a geladeira informada.

---

## Atualização em Tempo Real

O sistema utiliza WebSocket para notificar o frontend sempre que uma nova leitura de temperatura é recebida.

### Fluxo de Funcionamento

```text
Sensor
   ↓
POST /api/telemetria
   ↓
MongoDB
   ↓
WebSocket
   ↓
Frontend
```

Dessa forma, os dados são atualizados automaticamente sem necessidade de atualizar a página manualmente.

---

## Autor

William dos Reis