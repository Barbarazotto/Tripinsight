
# TripInsight — Arquitetura e Modelagem do Sistema

## Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Arquitetura e Modelagem do Sistema |
| Identificação | AMS-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## Sumário

- [Introdução](#1-introdução)
- [Visão arquitetural](#2-visão-arquitetural)
- [Diagrama de contexto](#3-diagrama-de-contexto)
- [Arquitetura em camadas](#4-arquitetura-em-camadas)
- [Diagrama de componentes](#5-diagrama-de-componentes)
- [Modelagem de casos de uso](#6-modelagem-de-casos-de-uso)
- [Diagramas de sequência](#7-diagramas-de-sequência)
- [Diagrama de atividades](#8-diagrama-de-atividades)
- [Comunicação e protocolos](#9-comunicação-e-protocolos)
- [Organização dos módulos](#10-organização-dos-módulos)
- [Decisões arquiteturais](#11-decisões-arquiteturais)
- [Segurança arquitetural](#12-segurança-arquitetural)
- [Tratamento de erros](#13-tratamento-de-erros)
- [Persistência de dados](#14-persistência-de-dados)
- [Arquitetura de implantação](#15-arquitetura-de-implantação)
- [Qualidade e manutenção](#16-qualidade-e-manutenção)
- [Limitações e evolução](#17-limitações-e-evolução)

---

## 1. Introdução

Este documento descreve a arquitetura de software do TripInsight, apresentando sua organização estrutural, componentes, responsabilidades, integrações, protocolos de comunicação e principais decisões técnicas.

A documentação tem como finalidade facilitar a compreensão do funcionamento da aplicação, apoiar sua manutenção e demonstrar a aplicação dos conhecimentos de engenharia de software adquiridos durante o curso Técnico em Desenvolvimento de Sistemas.

Os diagramas representam a visão lógica da aplicação. Eles não implicam necessariamente que cada componente corresponda a um arquivo, classe ou serviço independente.

---

## 2. Visão arquitetural

O TripInsight utiliza uma arquitetura cliente-servidor, na qual a interface web é responsável pela interação com o usuário, enquanto o backend realiza o processamento das solicitações, a aplicação das regras de negócio e a comunicação com o banco de dados.

A aplicação é organizada logicamente em três camadas principais:

- Camada de apresentação.
- Camada de aplicação.
- Camada de persistência.

Além dessas camadas, o sistema utiliza um serviço externo de e-mail para recuperação de senha.

A comunicação entre o frontend e o backend ocorre por meio de uma API desenvolvida com FastAPI.

A arquitetura busca promover a separação de responsabilidades, a organização do código e a manutenção das funcionalidades.

---

## 3. Diagrama de contexto

O diagrama de contexto apresenta o TripInsight como um sistema central, identificando os atores e serviços externos que interagem com a aplicação.

```mermaid
flowchart LR
    V["Visitante"]
    U["Usuário autenticado"]
    T["TripInsight"]
    E["Serviço de e-mail SMTP"]
    B[("Banco de dados")]

    V -->|"Cadastro, login e consulta pública"| T
    U -->|"Planejamentos, experiências e favoritos"| T
    T -->|"Informações e resultados"| U
    T -->|"Informações públicas"| V
    T <-->|"Persistência e consultas"| B
    T -->|"Solicitação de envio"| E
    E -->|"E-mail de recuperação"| U

    classDef sistema fill:#2563eb,color:#fff,stroke:#1d4ed8
    class T sistema
```

### Elementos do contexto

| Elemento | Responsabilidade |
|---|---|
| Visitante | Acessar informações públicas e solicitar cadastro ou autenticação. |
| Usuário autenticado | Utilizar as funcionalidades privadas da plataforma. |
| TripInsight | Processar as operações e disponibilizar os recursos do sistema. |
| Banco de dados | Armazenar e recuperar informações persistentes. |
| Serviço SMTP | Enviar mensagens relacionadas à recuperação de senha. |

---

## 4. Arquitetura em camadas

```mermaid
flowchart TD
    U["Usuário"]

    subgraph AP["Camada de apresentação"]
        H["HTML5"]
        C["CSS3"]
        J["JavaScript"]
        F["Fetch API"]

        H --- C
        H --- J
        J --> F
    end

    subgraph APP["Camada de aplicação"]
        A["FastAPI"]
        P["Validação de dados - Pydantic"]
        R["Regras de negócio"]
        S["Autenticação e segurança"]

        A --> P
        P --> R
        R --> S
    end

    subgraph PER["Camada de persistência"]
        O["SQLAlchemy ORM"]
        B[("Banco de dados relacional")]

        O <--> B
    end

    E["Serviço SMTP"]

    U <--> AP
    F <-->|"HTTP / JSON"| A
    R --> O
    R --> E
```

### 4.1. Camada de apresentação

A camada de apresentação é responsável pela interface visual e pela interação entre o usuário e o sistema.

Tecnologias utilizadas:

- HTML5.
- CSS3.
- JavaScript.
- Fetch API.

Responsabilidades:

- Apresentar informações.
- Receber dados por meio de formulários.
- Controlar interações da interface.
- Enviar requisições ao backend.
- Exibir mensagens de sucesso e erro.
- Atualizar elementos visuais.
- Adaptar a interface a diferentes dispositivos.

A camada de apresentação não deve ser considerada a única responsável pela segurança ou validação das operações.

### 4.2. Camada de aplicação

A camada de aplicação é responsável pelo processamento das operações solicitadas pelo frontend.

Tecnologias utilizadas:

- Python.
- FastAPI.
- Pydantic.

Responsabilidades:

- Receber requisições HTTP.
- Validar informações.
- Processar regras de negócio.
- Gerenciar operações de autenticação.
- Controlar operações relacionadas aos usuários.
- Solicitar consultas e alterações no banco de dados.
- Retornar respostas e códigos HTTP.
- Integrar serviços externos.

### 4.3. Camada de persistência

A camada de persistência é responsável pelo armazenamento e recuperação das informações.

Tecnologias utilizadas:

- SQLAlchemy.
- Banco de dados relacional.

Responsabilidades:

- Criar registros.
- Consultar informações.
- Atualizar registros.
- Excluir informações.
- Gerenciar relacionamentos.
- Preservar a integridade dos dados.

---

## 5. Diagrama de componentes

O diagrama apresenta os principais componentes lógicos e suas dependências.

```mermaid
flowchart TB
    subgraph FRONT["Frontend"]
        HOME["Página inicial"]
        AUTH["Cadastro e login"]
        PERFIL["Perfil"]
        DASH["Dashboard"]
        DEST["Destinos"]
        EXP["Experiências"]
        DICAS["Dicas"]
        CLIENT["Cliente HTTP / sessão"]
    end

    subgraph BACK["Backend"]
        API["API FastAPI"]
        USU["Gerenciamento de usuários"]
        AUT["Autenticação"]
        REC["Recuperação de senha"]
        PLAN["Planejamento financeiro"]
        EXPERI["Gerenciamento de experiências"]
        FAV["Gerenciamento de favoritos"]
        VAL["Validação de dados"]
        ORM["SQLAlchemy"]
    end

    BD[("Banco de dados")]
    SMTP["Servidor SMTP"]

    HOME --> CLIENT
    AUTH --> CLIENT
    PERFIL --> CLIENT
    DASH --> CLIENT
    DEST --> CLIENT
    EXP --> CLIENT

    DICAS -.-> CLIENT

    CLIENT <-->|"Requisições HTTP"| API

    API --> VAL
    API --> USU
    API --> AUT
    API --> REC
    API --> PLAN
    API --> EXPERI
    API --> FAV

    USU --> ORM
    AUT --> ORM
    REC --> ORM
    PLAN --> ORM
    EXPERI --> ORM
    FAV --> ORM

    ORM <--> BD
    REC --> SMTP
```

A ligação pontilhada representa uma integração opcional ou dependente da implementação do módulo.

As funcionalidades são apresentadas como componentes lógicos, mesmo quando implementadas em um mesmo arquivo Python.

---

## 6. Modelagem de casos de uso

O modelo de casos de uso representa as principais interações entre os atores e o sistema.

```mermaid
flowchart LR
    V["Visitante"]
    U["Usuário autenticado"]
    E["Serviço SMTP"]

    subgraph T["Sistema TripInsight"]
        UC01(["Cadastrar conta"])
        UC02(["Realizar login"])
        UC03(["Recuperar senha"])
        UC04(["Consultar destinos"])
        UC05(["Gerenciar perfil"])
        UC06(["Criar planejamento"])
        UC07(["Gerenciar viagens"])
        UC08(["Consultar informações financeiras"])
        UC09(["Publicar experiência"])
        UC10(["Consultar experiências"])
        UC11(["Gerenciar favoritos"])
        UC12(["Consultar dicas"])
        UC13(["Consultar dashboard"])
        UC14(["Encerrar sessão"])
        UC15(["Enviar e-mail de recuperação"])
    end

    V --> UC01
    V --> UC02
    V --> UC03
    V --> UC04

    U --> UC04
    U --> UC05
    U --> UC06
    U --> UC07
    U --> UC08
    U --> UC09
    U --> UC10
    U --> UC11
    U --> UC12
    U --> UC13
    U --> UC14

    UC03 -.->|"Quando aplicável"| UC15
    E --- UC15
```

O diagrama utiliza uma representação visual de casos de uso em Mermaid. Não corresponde a uma implementação integral da notação UML formal.

A especificação detalhada dos casos de uso está disponível no documento de requisitos.

[Consultar especificação de requisitos](requisitos.md)

---

## 7. Diagramas de sequência

Os diagramas de sequência apresentam a ordem lógica das interações realizadas entre os componentes durante determinadas operações.

### 7.1. Cadastro de usuário

```mermaid
sequenceDiagram
    actor U as Visitante
    participant F as Frontend
    participant A as API FastAPI
    participant S as Serviço de segurança
    participant O as SQLAlchemy
    participant B as Banco de dados

    U->>F: Preenche formulário de cadastro
    F->>A: POST /usuarios
    A->>A: Valida informações
    A->>O: Consulta e-mail informado
    O->>B: Consulta registro
    B-->>O: Resultado
    O-->>A: Resultado da consulta

    alt Cadastro válido
        A->>S: Gera hash da senha
        S-->>A: Hash da senha
        A->>O: Solicita criação do usuário
        O->>B: Persiste informações
        B-->>O: Resultado da operação
        O-->>A: Registro criado
        A-->>F: Resposta de sucesso
        F-->>U: Informa conclusão
    else Dados inválidos ou duplicados
        A-->>F: Resposta de erro
        F-->>U: Exibe mensagem
    end
```

### 7.2. Autenticação

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant B as Banco de dados
    participant S as Mecanismo de autenticação

    U->>F: Informa e-mail e senha
    F->>A: POST /login
    A->>B: Consulta usuário
    B-->>A: Retorna registro
    A->>S: Verifica senha informada

    alt Credenciais válidas
        S-->>A: Autenticação aprovada
        A-->>F: Resposta de autenticação
        F-->>U: Acesso à área privada
    else Credenciais inválidas
        S-->>A: Autenticação rejeitada
        A-->>F: Resposta de erro
        F-->>U: Exibe mensagem
    end
```

A forma específica de manutenção da sessão deve corresponder à implementação presente na versão final do backend.

### 7.3. Recuperação de senha

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant B as Banco de dados
    participant E as Serviço SMTP

    U->>F: Solicita recuperação
    F->>A: POST /recuperar-senha
    A->>B: Consulta conta

    opt Conta elegível para recuperação
        A->>A: Gera token temporário
        A->>A: Calcula hash do token
        A->>B: Armazena hash e validade
        A->>E: Solicita envio de e-mail
        E-->>U: Envia link de recuperação
    end

    A-->>F: Resposta da solicitação

    U->>F: Acessa link recebido
    U->>F: Informa nova senha
    F->>A: POST /redefinir-senha
    A->>B: Consulta token

    alt Token válido
        A->>A: Gera hash da nova senha
        A->>B: Atualiza credencial
        A->>B: Invalida token utilizado
        A-->>F: Resposta de sucesso
        F-->>U: Informa alteração
    else Token inválido ou expirado
        A-->>F: Resposta de erro
        F-->>U: Exibe mensagem
    end
```

### 7.4. Criação de planejamento

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant O as SQLAlchemy
    participant B as Banco de dados

    U->>F: Preenche planejamento
    F->>A: Solicita criação da viagem
    A->>A: Valida dados e condições de acesso

    alt Informações válidas
        A->>O: Cria registro
        O->>B: Persiste planejamento
        B-->>O: Resultado
        O-->>A: Planejamento criado
        A-->>F: Resposta de sucesso
        F-->>U: Exibe planejamento
    else Informações inválidas
        A-->>F: Resposta de erro
        F-->>U: Exibe mensagem
    end
```

### 7.5. Publicação de experiência

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant B as Banco de dados

    U->>F: Preenche relato de viagem
    U->>F: Informa avaliação e gastos
    F->>A: Solicita publicação
    A->>A: Valida informações

    alt Publicação válida
        A->>B: Armazena experiência
        B-->>A: Registro criado
        A-->>F: Retorna resultado
        F-->>U: Exibe publicação
    else Publicação inválida
        A-->>F: Retorna erro
        F-->>U: Exibe mensagem
    end
```

### 7.6. Gerenciamento de favoritos

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant B as Banco de dados

    U->>F: Seleciona opção de favoritar
    F->>A: Solicita inclusão do favorito
    A->>B: Verifica registro existente

    alt Favorito ainda não registrado
        A->>B: Cria favorito
        B-->>A: Registro criado
        A-->>F: Resposta de sucesso
        F-->>U: Atualiza ícone e mensagem
    else Registro duplicado
        A-->>F: Resposta de erro
        F-->>U: Informa situação
    end

    U->>F: Seleciona remover favorito
    F->>A: Solicita exclusão
    A->>B: Remove registro
    B-->>A: Resultado
    A-->>F: Resposta da operação
    F-->>U: Atualiza estado visual
```

### 7.7. Atualização de perfil

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant B as Banco de dados

    U->>F: Abre edição de perfil
    U->>F: Altera informações
    F->>A: Solicita atualização
    A->>A: Valida dados e condições de acesso

    alt Atualização válida
        A->>B: Atualiza registro
        B-->>A: Informações atualizadas
        A-->>F: Retorna resultado
        F-->>U: Exibe perfil atualizado
    else Atualização inválida
        A-->>F: Retorna erro
        F-->>U: Exibe mensagem
    end
```

---

## 8. Diagrama de atividades

O diagrama de atividades representa um fluxo possível de utilização da plataforma.

```mermaid
flowchart TD
    A([Início]) --> B["Acessar TripInsight"]
    B --> C{"Possui conta?"}

    C -->|"Não"| D["Realizar cadastro"]
    C -->|"Sim"| E["Realizar login"]
    D --> E

    E --> F{"Autenticação válida?"}

    F -->|"Não"| G["Exibir mensagem de erro"]
    G --> E

    F -->|"Sim"| H["Acessar área autenticada"]
    H --> I{"Selecionar funcionalidade"}

    I --> J["Explorar destinos"]
    I --> K["Planejar viagem"]
    I --> L["Consultar experiências"]
    I --> M["Consultar dicas"]
    I --> N["Gerenciar perfil"]

    J --> O["Consultar informações ou favoritar"]
    K --> P["Registrar planejamento"]
    L --> Q["Consultar ou publicar relatos"]
    M --> R["Consultar orientações"]
    N --> S["Atualizar informações"]

    O --> T["Retornar à navegação"]
    P --> T
    Q --> T
    R --> T
    S --> T

    T --> V{"Continuar utilizando?"}

    V -->|"Sim"| I
    V -->|"Não"| W["Encerrar sessão"]
    W --> X([Fim])
```

---

## 9. Comunicação e protocolos

### 9.1. API REST

A API permite que a interface web solicite operações ao backend sem acessar diretamente o banco de dados.

Essa comunicação utiliza requisições HTTP e respostas estruturadas.

### 9.2. Métodos HTTP

| Método | Responsabilidade | Exemplo de aplicação |
|---|---|---|
| GET | Consultar informações. | Listar experiências. |
| POST | Criar registros ou solicitar operações. | Cadastrar usuário. |
| PUT | Atualizar registros. | Editar perfil. |
| DELETE | Excluir registros. | Remover favoritos. |

### 9.3. Formatos de comunicação

O formato JSON é utilizado na troca de informações estruturadas entre frontend e backend.

Exemplo ilustrativo de uma requisição de cadastro:

```json
{
    "nome": "Usuario Exemplo",
    "email": "usuario@example.com",
    "senha": "SenhaExemplo123!"
}
```

Os campos apresentados são ilustrativos. A estrutura efetivamente aceita deve ser consultada na documentação da API.

Operações de envio de arquivos, como fotos de perfil, podem utilizar o formato multipart/form-data, conforme a implementação da rota.

### 9.4. SMTP

O protocolo SMTP é utilizado para integração com o serviço de envio de e-mails.

Sua principal aplicação no TripInsight está relacionada à recuperação de senha.

### 9.5. HTTP e HTTPS

O HTTP é utilizado na comunicação em ambiente local de desenvolvimento.

Em ambiente de produção, recomenda-se a utilização de HTTPS para proteger as informações durante sua transmissão.

A disponibilidade de HTTPS depende da configuração do ambiente de implantação.

### 9.6. CORS

O CORS controla quais origens podem realizar determinadas requisições ao backend por meio do navegador.

Quando frontend e backend são executados em origens diferentes, a configuração deve permitir a comunicação necessária sem liberar acessos indevidos.

O CORS não substitui mecanismos de autenticação e autorização.

---

## 10. Organização dos módulos

| Módulo | Responsabilidade | Arquivos de referência |
|---|---|---|
| Página inicial | Apresentação da plataforma. | index.html |
| Autenticação | Cadastro e login. | cadastro.html e login.html |
| Perfil | Gerenciamento de informações pessoais. | perfil.html |
| Dashboard | Indicadores e planejamentos. | dashboard.html |
| Destinos | Consulta de informações turísticas. | destinos.html e destino-detalhe.html |
| Experiências | Consulta e compartilhamento de relatos. | experiencias.html |
| Dicas | Consulta de orientações. | dicas.html |
| API | Processamento das requisições. | backend/main.py |
| Persistência | Configuração da conexão com o banco. | backend/database.py |
| Dependências | Bibliotecas necessárias ao backend. | requirements.txt |

Os arquivos HTML possuem recursos JavaScript e CSS associados, responsáveis pelo comportamento e pela apresentação das interfaces.

A relação acima apresenta arquivos de referência e não constitui uma listagem completa do repositório.

---

## 11. Decisões arquiteturais

### ADR-001 — Arquitetura cliente-servidor

**Decisão:** Utilizar uma arquitetura cliente-servidor com separação entre frontend e backend.

**Justificativa:** Permitir que a interface e o processamento das operações possuam responsabilidades distintas.

**Benefícios:**

- Organização do sistema.
- Facilidade de manutenção.
- Separação das responsabilidades.
- Possibilidade de evolução independente das interfaces.

**Consequências:**

- Necessidade de comunicação entre as camadas.
- Dependência da disponibilidade do backend.
- Necessidade de tratamento de falhas de comunicação.

### ADR-002 — Utilização de FastAPI

**Decisão:** Utilizar FastAPI para desenvolvimento da API.

**Justificativa:** Disponibilizar uma estrutura adequada para criação de endpoints, validação de dados e documentação interativa.

**Benefícios:**

- Integração com Pydantic.
- Documentação automática baseada em OpenAPI.
- Organização das operações HTTP.
- Facilidade para realização de testes pelo Swagger.

**Consequências:**

- Necessidade de configuração do ambiente Python.
- Gerenciamento das dependências do backend.

### ADR-003 — Utilização de SQLAlchemy

**Decisão:** Utilizar SQLAlchemy como ferramenta de comunicação com o banco de dados.

**Justificativa:** Facilitar o mapeamento das entidades e as operações de persistência.

**Benefícios:**

- Integração entre objetos Python e registros relacionais.
- Organização das consultas.
- Gerenciamento de sessões de banco de dados.
- Possibilidade de configuração de diferentes bancos compatíveis.

**Consequências:**

- Necessidade de compreender o funcionamento do ORM.
- Necessidade de configurar corretamente as sessões e transações.
- Eventuais diferenças entre mecanismos de banco de dados.

### ADR-004 — Utilização de tecnologias web nativas

**Decisão:** Desenvolver o frontend utilizando HTML, CSS e JavaScript.

**Justificativa:** Aplicar os conhecimentos de desenvolvimento web adquiridos durante o curso, mantendo controle direto sobre a estrutura, apresentação e comportamento das páginas.

**Benefícios:**

- Menor dependência de frameworks frontend.
- Controle sobre os elementos da interface.
- Compatibilidade com navegadores modernos.
- Facilidade de inspeção do código.

**Consequências:**

- Necessidade de implementar manualmente determinados comportamentos.
- Necessidade de padronização dos componentes compartilhados.
- Maior atenção à organização dos arquivos JavaScript e CSS.

### ADR-005 — Banco de dados relacional

**Decisão:** Utilizar um banco de dados relacional.

**Justificativa:** Representar informações estruturadas e relacionamentos entre usuários, experiências, favoritos e planejamentos.

**Benefícios:**

- Organização dos registros.
- Utilização de chaves primárias e estrangeiras.
- Possibilidade de aplicação de restrições de integridade.
- Consultas relacionadas entre entidades.

**Consequências:**

- Necessidade de modelagem adequada.
- Necessidade de manutenção da estrutura das tabelas.
- Cuidados com alterações de esquema.

### ADR-006 — Proteção de senhas com Argon2

**Decisão:** Utilizar Argon2 para geração de hashes de senhas.

**Justificativa:** Evitar o armazenamento de senhas em texto puro e dificultar tentativas de descoberta de credenciais a partir dos hashes armazenados.

**Benefícios:**

- Proteção das credenciais armazenadas.
- Utilização de um algoritmo específico para hash de senhas.
- Redução dos riscos associados à exposição de registros.

**Consequências:**

- Necessidade de bibliotecas compatíveis.
- Consumo computacional durante geração e verificação dos hashes.

O hash de senha é uma operação unidirecional e não deve ser confundido com criptografia reversível.

### ADR-007 — Configurações por variáveis de ambiente

**Decisão:** Separar configurações sensíveis do código-fonte.

**Justificativa:** Evitar a publicação de credenciais e permitir configurações específicas para diferentes ambientes.

**Benefícios:**

- Proteção de informações sensíveis.
- Flexibilidade de configuração.
- Facilidade de adaptação entre ambientes.

**Consequências:**

- Necessidade de configuração inicial.
- Dependência de documentação das variáveis utilizadas.

### ADR-008 — Recuperação de senha por token temporário

**Decisão:** Utilizar tokens temporários associados à recuperação de senha.

**Justificativa:** Permitir a redefinição de credenciais sem transmitir a senha original.

**Benefícios:**

- Limitação temporal da operação.
- Possibilidade de invalidação do token.
- Separação entre recuperação e autenticação convencional.

**Consequências:**

- Dependência do serviço de e-mail.
- Necessidade de armazenamento e validação dos tokens.
- Necessidade de tratamento de expiração e reutilização.

---

## 12. Segurança arquitetural

A segurança deve ser aplicada em diferentes pontos da arquitetura.

```mermaid
flowchart TD
    U["Usuário"] --> F["Interface web"]

    F -->|"HTTP / HTTPS conforme ambiente"| A["API FastAPI"]

    A --> V["Validação de entrada"]
    V --> AUT["Autenticação"]
    AUT --> AZ["Autorização"]
    AZ --> R["Regras de negócio"]

    R --> O["SQLAlchemy"]
    O --> B[("Banco de dados")]

    R --> H["Hash de credenciais"]
    R --> T["Tokens temporários"]

    ENV["Variáveis de ambiente"] -.-> A
    ENV -.-> O
```

O diagrama apresenta os controles previstos para a arquitetura segura. A efetividade de cada controle deve ser verificada na implementação e nos testes.

### Controles considerados

- Validação de informações no backend.
- Hash de senhas.
- Proteção de configurações sensíveis.
- Recuperação de senha mediante token temporário.
- Autenticação de usuários.
- Autorização das operações privadas.
- Proteção de sessão.
- Prevenção de operações indevidas entre contas.
- Configuração adequada das origens permitidas.
- Comunicação HTTPS em produção.

A utilização de cookies de sessão e mecanismos de proteção contra CSRF deve ser documentada de acordo com a implementação final.

A documentação específica de segurança apresentará os controles implementados e suas limitações.

---

## 13. Tratamento de erros

O tratamento de erros permite que o sistema apresente respostas adequadas diante de informações inválidas, operações não permitidas ou falhas de comunicação.

### Fluxo de tratamento

```mermaid
flowchart TD
    A["Receber requisição"] --> B{"Dados válidos?"}

    B -->|"Não"| C["Retornar erro de validação"]
    B -->|"Sim"| D["Processar operação"]

    D --> E{"Operação bem-sucedida?"}

    E -->|"Sim"| F["Retornar resposta de sucesso"]
    E -->|"Não"| G["Identificar falha"]

    G --> H["Retornar resposta de erro"]

    C --> I["Frontend interpreta resposta"]
    F --> I
    H --> I

    I --> J["Atualizar interface e apresentar mensagem"]
```

### Principais códigos HTTP

| Código | Significado | Aplicação esperada |
|---|---|---|
| 200 | OK | Operação realizada com sucesso. |
| 201 | Created | Registro criado. |
| 400 | Bad Request | Solicitação inválida. |
| 401 | Unauthorized | Autenticação necessária ou inválida. |
| 403 | Forbidden | Operação não autorizada. |
| 404 | Not Found | Recurso não encontrado. |
| 409 | Conflict | Conflito com registros existentes. |
| 422 | Unprocessable Content | Erro de validação dos dados. |
| 500 | Internal Server Error | Falha interna do servidor. |

Os códigos apresentados representam convenções HTTP aplicáveis à arquitetura. A utilização efetiva de cada código depende da rota implementada.

Durante o desenvolvimento, foram identificadas diferenças no tratamento de duplicidade entre determinados módulos. Essas diferenças devem ser consideradas na documentação da API e na avaliação de padronização.

---

## 14. Persistência de dados

A persistência das informações é realizada por meio de um banco de dados relacional, acessado pelo backend através do SQLAlchemy.

### Fluxo de persistência

```mermaid
flowchart LR
    F["Frontend"]
    A["API FastAPI"]
    V["Validação"]
    O["SQLAlchemy"]
    B[("Banco de dados")]

    F -->|"Requisição"| A
    A --> V
    V --> O
    O -->|"Operação de persistência"| B
    B -->|"Resultado"| O
    O --> A
    A -->|"Resposta"| F
```

### Principais grupos de informações

- Dados de usuários.
- Experiências compartilhadas.
- Favoritos de experiências.
- Favoritos de destinos.
- Planejamentos e informações financeiras.
- Tokens de recuperação de senha.
- Estruturas relacionadas aos comentários.

A modelagem detalhada será apresentada no documento de banco de dados, incluindo entidades, atributos, relacionamentos e restrições.

---

## 15. Arquitetura de implantação

### 15.1. Ambiente de desenvolvimento

Durante o desenvolvimento, a aplicação pode ser executada localmente, utilizando um servidor para o frontend e o Uvicorn para execução do backend.

```mermaid
flowchart LR
    subgraph PC["Computador de desenvolvimento"]
        N["Navegador"]
        L["Live Server - porta 5500"]
        U["Uvicorn - porta 8000"]
        A["Aplicação FastAPI"]
        B[("Banco de dados")]

        N -->|"Carrega interface"| L
        N <-->|"Requisições HTTP"| U
        U --> A
        A <--> B
    end

    E["Serviço SMTP externo"]

    A --> E
```

### Componentes locais

| Componente | Configuração de referência |
|---|---|
| Frontend | Live Server |
| Backend | Uvicorn |
| API | FastAPI |
| Porta habitual do frontend | 5500 |
| Porta habitual do backend | 8000 |
| Banco de dados | Conforme configuração da aplicação |
| Serviço externo | SMTP |

### 15.2. Arquitetura de produção prevista

```mermaid
flowchart TD
    U["Usuário / navegador"]
    W["Servidor web / hospedagem"]
    A["Backend FastAPI"]
    B[("Banco de dados persistente")]
    E["Serviço SMTP"]
    C["Configurações privadas"]

    U <-->|"HTTPS"| W
    W <-->|"Comunicação com a API"| A
    A <--> B
    A --> E
    C -.-> A
```

O diagrama representa uma arquitetura de referência para implantação.

A hospedagem, os endereços públicos, a infraestrutura e a configuração efetivamente utilizados devem ser registrados no manual de implantação após confirmação do ambiente final.

---

## 16. Qualidade e manutenção

A organização arquitetural considera características relacionadas à qualidade do software.

| Característica | Aplicação no projeto |
|---|---|
| Modularidade | Organização das funcionalidades em módulos lógicos. |
| Manutenibilidade | Separação de responsabilidades e organização dos arquivos. |
| Usabilidade | Desenvolvimento de interfaces destinadas à interação com o usuário. |
| Segurança | Aplicação de controles de proteção de informações. |
| Integridade | Utilização de banco de dados relacional. |
| Interoperabilidade | Comunicação por API e formatos estruturados. |
| Testabilidade | Disponibilidade de documentação interativa da API. |
| Portabilidade | Configuração de ambiente e gerenciamento de dependências. |

A qualidade efetivamente alcançada deve ser avaliada por meio da revisão do código, dos testes e da utilização do sistema.

### Controle de versão

O Git e o GitHub são utilizados para registrar alterações e acompanhar a evolução do código-fonte.

### Gerenciamento de dependências

As bibliotecas do backend são organizadas no arquivo requirements.txt.

A utilização de ambiente virtual contribui para o isolamento das dependências.

### Documentação da API

O FastAPI disponibiliza documentação interativa baseada na especificação OpenAPI.

Endereços de referência em ambiente local:

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

---

## 17. Limitações e evolução

Como projeto acadêmico, o TripInsight possui possibilidades de evolução relacionadas à arquitetura, infraestrutura e manutenção.

Entre os aspectos que podem ser avaliados em versões futuras, destacam-se:

- Ampliação da cobertura de testes automatizados.
- Monitoramento de disponibilidade.
- Centralização de registros de erros.
- Estratégias de backup e recuperação.
- Padronização adicional das respostas da API.
- Ampliação das verificações de acessibilidade.
- Otimização de desempenho mediante medições.
- Automatização de processos de integração e implantação.
- Ampliação da modularização do backend, quando necessária.
- Revisões periódicas dos controles de segurança.

Esses itens representam possibilidades de evolução e não funcionalidades declaradas como implementadas.

---

## 18. Referências técnicas

- [Documentação oficial do FastAPI](https://fastapi.tiangolo.com/)
- [Documentação oficial do Python](https://docs.python.org/3/)
- [Documentação oficial do SQLAlchemy](https://docs.sqlalchemy.org/)
- [Documentação oficial do Pydantic](https://docs.pydantic.dev/)
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [Especificação OpenAPI](https://spec.openapis.org/oas/latest.html)
- [Documentação Mermaid](https://mermaid.js.org/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [Documentação do Git](https://git-scm.com/doc)

---

## 19. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Consolidação da arquitetura, diagramas e decisões técnicas para a entrega final. |

---

## 20. Considerações finais

A arquitetura do TripInsight foi estruturada para integrar interface web, processamento de informações, regras de negócio e persistência de dados.

A utilização de tecnologias como FastAPI, SQLAlchemy, Python e JavaScript permite organizar a comunicação entre os componentes e disponibilizar funcionalidades relacionadas ao planejamento de viagens.

A documentação arquitetural contribui para a compreensão das decisões técnicas, a manutenção do código e a avaliação do sistema como um produto de software integrado.


**TripInsight — SENAI | 2026**
