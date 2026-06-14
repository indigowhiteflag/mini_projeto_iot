# Mini Projeto IoT - Monitoramento de Temperatura para Armazenamento de Vacinas

## Descrição

Este projeto consiste em um sistema de monitoramento de temperatura para ambientes de armazenamento de vacinas utilizando conceitos de Internet das Coisas (IoT).

O sistema recebe leituras de temperatura enviadas por dispositivos sensores, armazena os dados em um banco de dados MongoDB utilizando o padrão Bucket e disponibiliza as informações em um dashboard desenvolvido com React Native. A atualização dos dados ocorre em tempo real por meio de WebSocket.

## Objetivos

* Monitorar a temperatura de geladeiras utilizadas para armazenamento de vacinas.
* Armazenar leituras históricas de forma eficiente.
* Permitir visualização das informações em tempo real.
* Aplicar conceitos de IoT, bancos de dados NoSQL e comunicação em tempo real.

---

## Tecnologias Utilizadas

### Backend

* Node.js
* Express
* MongoDB
* WebSocket (ws)

### Frontend

* React Native
* Expo SDK 54
* TypeScript

---

## Estrutura do Projeto

```text
mini_projeto_iot/
├── backend/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── assets/
│   ├── package.json
│   └── app.json
│
└── README.md
```

---

## Arquitetura do Sistema

```text
Sensor IoT
     │
     ▼
POST /api/telemetria
     │
     ▼
MongoDB
     │
     ▼
WebSocket
     │
     ▼
Dashboard React Native
```

O sensor envia periodicamente leituras de temperatura para a API. Os dados são armazenados no MongoDB e, sempre que uma nova leitura é recebida, o servidor notifica os clientes conectados via WebSocket para atualização automática da interface.

---

## Instalação e Execução

### Backend

Acesse a pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Execute o servidor:

```bash
node server.js
```

O servidor será iniciado na porta 3000.

---

### Frontend

Acesse a pasta do frontend:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o projeto Expo:

```bash
npx expo start
```

Após iniciar o Expo, utilize o aplicativo Expo Go para acessar o projeto através do QR Code gerado.

---

## Banco de Dados

### Banco

```text
smart_city_health
```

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

## Utilização do Padrão Bucket

O sistema utiliza o padrão Bucket para armazenamento dos dados.

Em vez de criar um documento para cada leitura recebida, múltiplas leituras são agrupadas em um único documento com base em:

* Identificador da geladeira;
* Hora da leitura.

Essa abordagem reduz a quantidade de documentos armazenados, melhora o desempenho das consultas e otimiza o uso do banco de dados.

---

## Endpoints da API

### Registrar Telemetria

```http
POST /api/telemetria
```

#### Corpo da Requisição

```json
{
  "geladeira_id": "posto_centro_01",
  "temperatura": 4.5
}
```

#### Resposta

```json
{
  "status": "Sucesso",
  "mensagem": "Dado persistido no Bucket."
}
```

---

### Consultar Histórico

```http
GET /api/historico/{geladeira_id}
```

#### Exemplo

```http
GET /api/historico/posto_centro_01
```

Retorna os últimos registros armazenados para a geladeira informada.

---

## Atualização em Tempo Real

O sistema utiliza WebSocket para comunicação em tempo real entre o servidor e o dashboard.

Sempre que uma nova leitura é registrada:

1. O dado é armazenado no MongoDB.
2. O servidor envia uma notificação via WebSocket.
3. O frontend realiza uma nova consulta à API.
4. Os dados são atualizados automaticamente na interface.

Dessa forma, não é necessário atualizar a página manualmente para visualizar novas leituras.

---

## Autor

**William dos Reis**
**Ciência da Computação - Quinto Semestre**