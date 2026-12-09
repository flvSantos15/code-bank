# Como rodar o CodeBank

[README em português](README.pt-BR.md) · [README in English](README.md)

Você vai precisar do Docker em execução com o Docker Compose e de acesso à internet no primeiro build. A imagem da aplicação já inclui o Go, o compilador do Protocol Buffers e o Evans para Linux AMD64.

Execute os comandos no terminal do host, a partir da raiz do repositório, onde ficam as pastas `apache-kafka/` e `codebank/`. Cada bloco começa nessa pasta, salvo indicação em contrário.

## 1. Subir o Kafka

```bash
(cd apache-kafka && docker compose up -d --wait --wait-timeout 300)
(cd apache-kafka && docker compose exec -T kafka kafka-topics \
  --bootstrap-server kafka:9092 --create --if-not-exists \
  --topic payments --partitions 1 --replication-factor 1)
```

A primeira inicialização pode demorar por causa do download das imagens e do conector do Kafka Connect.

## 2. Subir a aplicação e o banco

Se `codebank/.env` ainda não existir, copie o exemplo. Os valores do exemplo usam o host `db` para o PostgreSQL, `host.docker.internal:9094` para o Kafka e o tópico `payments`.

```bash
test -f codebank/.env || cp codebank/.env.example codebank/.env
(cd codebank && docker compose up -d --build)
(cd codebank && docker compose exec -T db pg_isready -U postgres -d codebank)
```

Quando o banco estiver aceitando conexões, confira as tabelas.

```bash
(cd codebank && docker compose exec -T db psql -U postgres -d codebank -c '\dt public.*')
```

Em um banco novo, se a listagem estiver vazia, aplique o esquema uma vez.

```bash
(cd codebank && docker compose exec -T db psql -v ON_ERROR_STOP=1 -1 \
  -U postgres -d codebank < db.sql)
```

## 3. Iniciar o servidor gRPC

Deixe este comando rodando em um terminal:

```bash
(cd codebank && docker compose exec app go run main.go)
```

A mensagem esperada é `Starting gRPC server on port 50051...`. Se alterar o código ou o `.env`, encerre o processo com `Ctrl+C` e execute o comando novamente.

## 4. Testar um pagamento com o Evans

Em outro terminal, cadastre um cartão fictício para o teste.

```bash
(cd codebank && docker compose exec -T db psql -v ON_ERROR_STOP=1 -U postgres -d codebank) <<'SQL'
INSERT INTO public.credit_cards
  (id, name, number, expiration_month, expiration_year, cvv, balance, balance_limit)
SELECT '00000000-0000-4000-8000-000000000001'::uuid,
       'Cartao Teste', '4111111111111111', '12', '2099', '123', 0, 1000
WHERE NOT EXISTS (
  SELECT 1 FROM public.credit_cards WHERE number = '4111111111111111'
);
SQL
```

Abra o Evans dentro do container:

```bash
(cd codebank && docker compose exec app evans -r repl -p 50051)
```

```text
package payment
service PaymentService
call Payment
```

Informe `Cartao Teste`, número `4111111111111111`, mês `12`, ano `2099`, CVV `123` e valor `30`. Preencha a loja e a descrição com dados fictícios. Em um banco recém-preparado, o pagamento deve ser aprovado e retornar `{}`.

Para conferir o registro no banco:

```bash
(cd codebank && docker compose exec -T db psql -U postgres -d codebank \
  -c 'SELECT amount, status, store, created_at FROM public.transactions ORDER BY created_at DESC LIMIT 10;')
```

## Subir a API do checkout

Com o PostgreSQL do CodeBank em execução, suba o checkout:

```bash
test -f checkout-api-nest/.env || cp checkout-api-nest/.env.example checkout-api-nest/.env
(cd checkout-api-nest && docker compose up -d --build --remove-orphans)
(cd checkout-api-nest && docker compose logs --tail=100 app)
```

O checkout aguarda a porta `5432` do CodeBank em `host.docker.internal`. Se você já tiver um `.env` do checkout com `TYPEORM_HOST=db` e `TYPEORM_DATABASE=store`, atualize esses valores para `host.docker.internal` e `codebank`. A opção `--remove-orphans` remove os contêineres dos antigos serviços do checkout.

## Consultar serviços e logs

| Serviço | Endereço |
| --- | --- |
| gRPC no host | `localhost:50052` |
| gRPC dentro do container da aplicação | `127.0.0.1:50051` |
| pgAdmin | `http://localhost:9000` |
| Confluent Control Center | `http://localhost:9021` |
| Kafka Connect | `http://localhost:8083` |
| Kibana | `http://localhost:5601` |

No pgAdmin, entre com `admin@user.com` e senha `123456`. Para cadastrar o servidor, use host `db`, porta `5432`, banco `codebank`, usuário `postgres` e senha `root`. A versão do PostgreSQL deste projeto é a 9.4. Se o pgAdmin falhar ao navegar pelas tabelas, use `psql` com os comandos acima.

```bash
(cd apache-kafka && docker compose logs -f --tail=100)
```

Use `Ctrl+C` para sair da visualização dos logs.

Se editar o arquivo `.proto`, regenere o código Go antes de reiniciar o servidor:

```bash
(cd codebank && docker compose exec app make gen)
```

## Parar o ambiente

Encerre o `go run` com `Ctrl+C`. Depois, pare os containers:

```bash
(cd checkout-api-nest && docker compose stop)
(cd codebank && docker compose stop)
(cd apache-kafka && docker compose stop)
```
