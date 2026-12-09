# CodeBank

**English** · [Português](README.pt-BR.md)

CodeBank is a study project that simulates how a backend processes credit card payments. Its goal is to practice building a Go service that connects a payment API, a database, and a messaging system using fictitious transactions.

## How it works

The service receives a payment request, looks up the card, and applies the transaction rules. It then records the transaction in PostgreSQL and publishes a message to Apache Kafka so other services can react to the transaction.

![Animated walkthrough of the CodeBank payment flow and current checkout status](docs/codebank-flow-en.gif)

The animation follows a fictitious payment sent directly to the Go service over gRPC. In the checkout code, the NestJS product and order handlers still return placeholder responses, and the application module imports a product resolver that is missing from the repository.

## Technologies

| Technology | Role in the project |
| --- | --- |
| Go | Implements the payment service and transaction rules. |
| gRPC and Protocol Buffers | Define the payment API and the data it exchanges. |
| PostgreSQL and pgAdmin | Store card and transaction records and provide a database administration interface. |
| Apache Kafka | Delivers transaction messages to other services. |
| Kafka Connect, Elasticsearch, and Kibana | Provide a local environment for exploring how Kafka data can be indexed, searched, and visualized. |
| Docker and Docker Compose | Run the backend and its supporting services locally. |

## Repository structure

| Directory | Purpose |
| --- | --- |
| [`codebank/`](codebank/) | Go payment service with a gRPC API. |
| [`apache-kafka/`](apache-kafka/) | Local Kafka, Kafka Connect, Elasticsearch, and Kibana environment. |
| [`checkout-app-next/`](checkout-app-next/README.md) | Next.js storefront for browsing products, placing orders, and viewing order status. It uses an HTTP store API and can display a sample catalog when the API is unavailable. |
| [`checkout-api-nest/`](checkout-api-nest/README.md) | NestJS HTTP API scaffold for products and orders. |

See the [local setup guide (Portuguese)](COMO-RODAR.md) to run the payment service and test a transaction. For checkout setup and API configuration, see the [checkout README (Portuguese)](checkout-app-next/README.md).
