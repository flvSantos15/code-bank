# CodeBank · Serviço de pagamentos

[Visão geral do repositório](../README.pt-BR.md) · [Guia de execução local](../COMO-RODAR.md)

Serviço de estudo em Go que simula pagamentos com cartão de crédito. A API gRPC recebe os dados do pagamento, consulta o cartão no PostgreSQL e aplica as regras de transação. O serviço registra o resultado no banco e publica uma mensagem JSON no Apache Kafka.

## Executar localmente

Use Docker e Docker Compose. Execute os comandos a partir da raiz do repositório:

```bash
(cd apache-kafka && docker compose up -d --wait --wait-timeout 300)
(cd apache-kafka && docker compose exec -T kafka kafka-topics \
  --bootstrap-server kafka:9092 --create --if-not-exists \
  --topic payments --partitions 1 --replication-factor 1)

test -f codebank/.env || cp codebank/.env.example codebank/.env
(cd codebank && docker compose up -d --build)
(cd codebank && docker compose exec -T db pg_isready -U postgres -d codebank)
```

Quando o PostgreSQL estiver pronto, aplique o esquema uma vez em um banco novo:

```bash
(cd codebank && docker compose exec -T db psql -v ON_ERROR_STOP=1 -1 \
  -U postgres -d codebank < db.sql)
```

Inicie o servidor gRPC em um terminal:

```bash
(cd codebank && docker compose exec app go run main.go)
```

O gRPC fica disponível em `localhost:50052` no host e na porta `50051` no container. O pgAdmin fica em [http://localhost:9000](http://localhost:9000).

## Configuração

O [`.env.example`](.env.example) contém os valores para desenvolvimento com Docker Compose.

| Variáveis | Uso |
| --- | --- |
| `host`, `port`, `user`, `password`, `dbname` | Conexão com o PostgreSQL. O exemplo usa o serviço `db` na porta `5432`. |
| `KafkaBootstrapServers` | Endereço do broker acessível pelo serviço. O exemplo usa `host.docker.internal:9094`. |
| `KafkaTransactionsTopic` | Tópico de publicação. O exemplo usa `payments`. |

## API gRPC

O método `payment.PaymentService/Payment` recebe os dados do cartão, o valor, a loja e a descrição. Um pagamento aprovado retorna `google.protobuf.Empty`. Uma transação rejeitada retorna o status gRPC `FailedPrecondition`.

O contrato está em [`payment.proto`](infrastructure/grpc/protofile/payment.proto). Depois de alterá-lo, regenere o código Go com o container da aplicação em execução:

```bash
(cd codebank && docker compose exec app make gen)
```

O [guia de execução local](../COMO-RODAR.md#4-testar-um-pagamento-com-o-evans) mostra como cadastrar um cartão fictício, chamar o método com o Evans e consultar a transação no PostgreSQL. Use somente dados fictícios no ambiente de estudo.

## Estrutura

| Caminho | Responsabilidade |
| --- | --- |
| [`main.go`](main.go) | Carrega a configuração e inicia o servidor gRPC. |
| [`domain/`](domain/) e [`usecase/`](usecase/) | Definem as regras de negócio e coordenam o processamento da transação. |
| [`infrastructure/grpc/`](infrastructure/grpc/) | Implementa o servidor gRPC e mantém o contrato Protocol Buffers. |
| [`infrastructure/repository/`](infrastructure/repository/) | Consulta cartões e persiste transações no PostgreSQL. |
| [`infrastructure/kafka/`](infrastructure/kafka/) | Publica mensagens no Kafka. |
| [`db.sql`](db.sql) | Define o esquema do banco local. |
