# 🛡️ SentinelJS

Plataforma defensiva de monitoramento de segurança (mini-SIEM).

Objetivo: receber eventos de segurança de aplicações externas, identificar comportamentos suspeitos por regras de detecção e apresentar alertas em um dashboard em tempo real. As funcionalidades descritas são planejadas, ainda não demonstradas no repositório.

> **⚠️ Aviso:** Este projeto é destinado exclusivamente para aprendizado, defesa e testes autorizados em ambiente local ou controlado. Não deve ser utilizado em produção sem avaliação profissional de segurança.

## 🚧 Status

Em desenvolvimento — Fase 2 (Preparação do Ambiente)

## 🛠️ Tecnologias

- **Backend:** NestJS + TypeScript
- **Frontend:** Next.js + TypeScript
- **Banco de dados:** PostgreSQL
- **ORM:** Prisma
- **Infraestrutura:** Docker + Docker Compose
- **Tempo real:** WebSocket
- **Testes:** Jest + Playwright
- **Documentação:** Swagger/OpenAPI

## Arquitetura proposta

```mermaid
flowchart LR
    A[Aplicações de laboratório] -->|Eventos fictícios| B[API NestJS]
    B --> C[Validação e normalização]
    C --> D[(PostgreSQL)]
    C --> E[Motor de regras defensivas]
    E -->|Alertas| D
    E --> F[WebSocket autenticado]
    F --> G[Dashboard Next.js]
    G -->|Consulta autorizada| B
```

## Caminho de implementação

- [ ] Inicializar monorepo TypeScript e ambiente Docker local.
- [ ] Definir um esquema de eventos validado, sem dados pessoais reais.
- [ ] Criar ingestão autenticada e isolamento por origem.
- [ ] Implementar regras de detecção sobre eventos sintéticos.
- [ ] Exibir alertas no painel e registrar decisões do analista.
- [ ] Adicionar testes de autorização, validação e regras, com CI.
- [ ] Registrar demonstração reproduzível de ponta a ponta.

> Diagrama e backlog representam uma proposta de MVP, não evidência de execução.

## 👥 Equipe

Projeto desenvolvido em dupla para fins de aprendizado e portfólio.

## 📄 Licença

MIT (intenção declarada; arquivo LICENSE ainda não incluído).
