# Checkout App

[Voltar ao README do CodeBank](../README.pt-BR.md)

Interface de loja em Next.js e TypeScript para navegar pelo catálogo, enviar um pedido com cartão de crédito e acompanhar seu status. O catálogo pode usar produtos de exemplo quando a API da loja estiver indisponível. A criação e a consulta de pedidos exigem a API HTTP da loja.

## Executar com Docker Compose

A partir da raiz do repositório, execute:

```bash
cd checkout-app-next
docker compose up --build
```

Acesse [http://localhost:3001](http://localhost:3001). Na primeira execução, o serviço copia `.env.example` para `.env`, caso o arquivo ainda não exista, e instala as dependências com `npm ci`.

## Executar com npm

Use Node.js 24, a mesma versão principal da imagem Docker. A partir da raiz do repositório, execute:

```bash
cd checkout-app-next
npm ci
npm run dev -- --port 3001
```

Acesse [http://localhost:3001](http://localhost:3001). O comando usa a porta 3001 para deixar a porta 3000 livre para a API da loja.

## Configurar a API da loja

Defina `NEXT_PUBLIC_STORE_API_URL` no arquivo `.env` do checkout e reinicie o servidor Next.js. Para executar o checkout com npm e a API na porta 3000 da mesma máquina, use:

```dotenv
NEXT_PUBLIC_STORE_API_URL=http://localhost:3000
```

No Docker Compose, o arquivo de exemplo usa `http://host.docker.internal:3000`. Para completar uma compra, escolha uma URL acessível pelo servidor Next.js e pelo navegador. Se o navegador não resolver o endereço do exemplo, use um endereço da máquina que os dois consigam acessar. Quando a API estiver em outra origem, configure o CORS da API para aceitar requisições do checkout.

A API HTTP da loja é uma dependência separada do [serviço de pagamentos gRPC](../codebank/README.md). O checkout usa os seguintes endpoints:

| Endpoint | Uso |
| --- | --- |
| `GET /products` | Carrega o catálogo. |
| `GET /products/{slug}` | Carrega os detalhes do produto. |
| `POST /orders` | Cria um pedido e retorna seu identificador. |
| `GET /orders/{id}` | Carrega os itens e o status do pedido. |

Para testar o fluxo, abra um produto, preencha o formulário com dados fictícios e envie o pedido. Após a criação, o checkout abre a página de detalhes do pedido.

## Scripts

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento. |
| `npm run lint` | Executa o ESLint. |
| `npm run build` | Gera o build de produção. |
| `npm start` | Inicia o servidor com o build de produção. |
