# CodeBank

[English](README.md) · **Português**

O CodeBank é um projeto de estudo que simula como um backend processa pagamentos com cartão de crédito. O objetivo é praticar a criação de um serviço em Go que integra uma API de pagamentos, um banco de dados e um sistema de mensageria usando transações fictícias.

## Como funciona

O serviço recebe uma solicitação de pagamento, consulta o cartão e aplica as regras da transação. Em seguida, registra a transação no PostgreSQL e publica uma mensagem no Apache Kafka para que outros serviços possam reagir à transação.

## Tecnologias

| Tecnologia | Papel no projeto |
| --- | --- |
| Go | Implementa o serviço de pagamentos e as regras de transação. |
| gRPC e Protocol Buffers | Definem a API de pagamentos e os dados que ela troca. |
| PostgreSQL e pgAdmin | Armazenam os registros de cartões e transações e oferecem uma interface de administração do banco. |
| Apache Kafka | Entrega mensagens de transação a outros serviços. |
| Kafka Connect, Elasticsearch e Kibana | Oferecem um ambiente local para explorar como os dados do Kafka podem ser indexados, pesquisados e visualizados. |
| Docker e Docker Compose | Executam localmente o backend e os serviços de apoio. |

O [backend de pagamentos](codebank/) e o [ambiente Kafka](apache-kafka/) ficam em diretórios separados.

Consulte o [guia de execução local](COMO-RODAR.md) para iniciar os serviços e testar um pagamento.
