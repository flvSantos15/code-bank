# CodeBank

[English](README.md) · **Português**

O CodeBank é um projeto de estudo que simula como um backend processa pagamentos com cartão de crédito. O objetivo é praticar a criação de um serviço em Go que integra uma API de pagamentos, um banco de dados e um sistema de mensageria usando transações fictícias.

## Como funciona

O serviço recebe uma solicitação de pagamento, consulta o cartão e aplica as regras da transação. Em seguida, registra a transação no PostgreSQL e publica uma mensagem no Apache Kafka para que outros serviços possam reagir à transação.

![Animação do fluxo de pagamento do CodeBank e do estado atual do checkout](docs/codebank-flow-pt-BR.gif)

A animação acompanha um pagamento fictício enviado diretamente ao serviço Go via gRPC. No código do checkout, os handlers de produtos e pedidos do NestJS ainda retornam respostas provisórias, e o módulo da aplicação importa um resolver de produtos ausente no repositório.

## Tecnologias

| Tecnologia | Papel no projeto |
| --- | --- |
| Go | Implementa o serviço de pagamentos e as regras de transação. |
| gRPC e Protocol Buffers | Definem a API de pagamentos e os dados que ela troca. |
| PostgreSQL e pgAdmin | Armazenam os registros de cartões e transações e oferecem uma interface de administração do banco. |
| Apache Kafka | Entrega mensagens de transação a outros serviços. |
| Kafka Connect, Elasticsearch e Kibana | Oferecem um ambiente local para explorar como os dados do Kafka podem ser indexados, pesquisados e visualizados. |
| Docker e Docker Compose | Executam localmente o backend e os serviços de apoio. |

## Estrutura do repositório

| Diretório | Finalidade |
| --- | --- |
| [`codebank/`](codebank/) | Serviço de pagamentos em Go com API gRPC. |
| [`apache-kafka/`](apache-kafka/) | Ambiente local com Kafka, Kafka Connect, Elasticsearch e Kibana. |
| [`checkout-app-next/`](checkout-app-next/README.md) | Loja em Next.js para navegar pelo catálogo, criar pedidos e consultar o status. Usa uma API HTTP da loja e pode exibir um catálogo de exemplo quando a API está indisponível. |
| [`checkout-api-nest/`](checkout-api-nest/README.md) | Estrutura inicial da API HTTP em NestJS para produtos e pedidos. |

Consulte o [guia de execução local](COMO-RODAR.md) para iniciar o serviço de pagamentos e testar uma transação. Para executar o checkout e configurar a API da loja, consulte o [README do checkout](checkout-app-next/README.md).
