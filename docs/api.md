
# TripInsight — Documentação da API

## Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Documentação da API |
| Identificação | API-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |
| Arquivo de referência | backend/main.py |

---

## Sumário

- [Introdução](#1-introdução)
- [Características da API](#2-características-da-api)
- [Arquitetura de comunicação](#3-arquitetura-de-comunicação)
- [Autenticação e autorização](#4-autenticação-e-autorização)
- [Métodos HTTP](#5-métodos-http)
- [Códigos de resposta](#6-códigos-de-resposta)
- [Catálogo de endpoints](#7-catálogo-de-endpoints)
- [Modelos de dados](#8-modelos-de-dados)
- [Parâmetros e filtros](#9-parâmetros-e-filtros)
- [Exemplos de integração](#10-exemplos-de-integração)
- [Regras de negócio](#11-regras-de-negócio)
- [Segurança da API](#12-segurança-da-api)
- [Tratamento de erros](#13-tratamento-de-erros)
- [Integrações externas](#14-integrações-externas)
- [Testes e validação](#15-testes-e-validação)
- [Manutenção e versionamento](#16-manutenção-e-versionamento)

---

## 1. Introdução

Este documento apresenta a especificação técnica da API do TripInsight, descrevendo os endpoints, métodos HTTP, mecanismos de autenticação, permissões de acesso, modelos de dados, regras de negócio e integrações utilizadas pela aplicação.

A API é responsável pela comunicação entre a interface web e o backend, permitindo que as informações sejam processadas, validadas, armazenadas e recuperadas do banco de dados.

A documentação foi elaborada com base no arquivo main.py disponibilizado pela equipe, considerando as funcionalidades presentes na versão analisada do sistema.

Foram identificadas 68 operações HTTP declaradas diretamente no backend.

A identificação das operações por análise de código não representa, isoladamente, a aprovação de testes funcionais.

---

## 2. Características da API

| Característica | Descrição |
|---|---|
| Nome | TripInsight API |
| Estilo arquitetural | API baseada em REST |
| Linguagem | Python |
| Framework | FastAPI |
| Servidor de aplicação | Uvicorn |
| ORM | SQLAlchemy |
| Validação de dados | Pydantic |
| Protocolo | HTTP ou HTTPS, conforme ambiente |
| Formato principal | JSON |
| Envio de arquivos | Multipart/form-data |
| Autenticação | Sessões autenticadas |
| Proteção adicional | CSRF |
| Autenticação social | OAuth com Google e Facebook |
| Serviço de e-mail | SMTP |
| Documentação interativa | Swagger UI |
| Especificação | OpenAPI |

### 2.1. Endereço base

Ambiente local:

```text
http://127.0.0.1:8000
```

### 2.2. Documentação interativa

| Recurso | Endereço local |
|---|---|
| API | http://127.0.0.1:8000 |
| Swagger UI | http://127.0.0.1:8000/docs |
| ReDoc | http://127.0.0.1:8000/redoc |
| OpenAPI | http://127.0.0.1:8000/openapi.json |

O Swagger permite consultar os endpoints, visualizar os modelos de dados e realizar requisições diretamente pelo navegador.

Na configuração de produção identificada pelo sistema, Swagger, ReDoc e OpenAPI são desativados.

### 2.3. Inicialização

Durante a inicialização da aplicação, são realizadas operações relacionadas à configuração do ambiente, aos middlewares de segurança, aos diretórios de arquivos estáticos e às migrações do banco de dados.

O backend também pode disponibilizar os arquivos do frontend quando os respectivos diretórios estão presentes.

---

## 3. Arquitetura de comunicação

A API funciona como intermediária entre o frontend e a camada de persistência.

O frontend não realiza consultas diretamente ao banco de dados.

```mermaid
flowchart LR
    U["Usuário"]
    F["Frontend HTML, CSS e JavaScript"]
    A["API FastAPI"]
    S["Autenticação e segurança"]
    V["Validação de dados"]
    R["Regras de negócio"]
    O["SQLAlchemy"]
    B[("Banco de dados")]
    E["Serviço SMTP"]
    P["Google e Facebook"]

    U <--> F
    F <-->|"HTTP / JSON"| A
    A --> S
    A --> V
    S --> R
    V --> R
    R --> O
    O <--> B
    R --> E
    A <--> P
```

### 3.1. Fluxo de uma requisição

1. O usuário realiza uma ação na interface.
2. O JavaScript envia uma requisição ao backend.
3. A API recebe a solicitação.
4. Os parâmetros são validados.
5. Quando necessário, a autenticação e as permissões são verificadas.
6. As regras de negócio são executadas.
7. O banco de dados é consultado ou atualizado, quando aplicável.
8. A API retorna uma resposta HTTP.
9. O frontend interpreta a resposta e atualiza a interface.

### 3.2. Gerenciamento da conexão com o banco

A função get_db disponibiliza uma sessão do SQLAlchemy para as operações que necessitam de acesso ao banco de dados.

Ao final da requisição, a sessão é encerrada.

Esse procedimento contribui para o gerenciamento dos recursos utilizados pela aplicação.

---

## 4. Autenticação e autorização

O TripInsight utiliza mecanismos de autenticação para identificar os usuários e controlar o acesso às funcionalidades privadas.

### 4.1. Autenticação por sessão

Após a validação das credenciais, o backend cria uma sessão autenticada e retorna informações do usuário e um token CSRF.

A sessão permite identificar o usuário nas requisições posteriores.

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API
    participant S as Segurança
    participant B as Banco de dados

    U->>F: Informa e-mail e senha
    F->>A: POST /login
    A->>B: Consulta usuário
    B-->>A: Retorna registro
    A->>S: Verifica credenciais

    alt Credenciais válidas
        A->>S: Cria sessão autenticada
        S->>B: Registra sessão
        A-->>F: Cookie, usuário e token CSRF
        F-->>U: Permite acesso
    else Credenciais inválidas
        A-->>F: HTTP 401
        F-->>U: Exibe mensagem de erro
    end
```

### 4.2. Verificação de sessão

A rota GET /auth/me permite consultar a sessão atual e recuperar informações do usuário autenticado.

### 4.3. Autorização

A autorização determina quais operações podem ser realizadas pelo usuário identificado.

As rotas privadas utilizam mecanismos como:

- obter_usuario_autenticado.
- obter_sessao_e_usuario.
- garantir_mesmo_usuario.
- Consultas filtradas pelo proprietário do registro.

O identificador informado na URL não é suficiente para conceder acesso a informações privadas.

O backend deve verificar a identidade do usuário e sua relação com o recurso solicitado.

### 4.4. Proteção CSRF

O sistema utiliza tokens CSRF como mecanismo adicional de proteção contra requisições indevidas realizadas em nome de usuários autenticados.

Nas operações protegidas que exigem essa validação, o frontend envia o token pelo cabeçalho:

```http
X-CSRF-Token: TOKEN_DA_SESSAO
```

Os detalhes de geração, expiração e validação dos tokens são definidos no módulo de segurança.

### 4.5. Encerramento de sessão

A rota POST /logout solicita a revogação da sessão atual.

A alteração de senha revoga as demais sessões do usuário.

A redefinição de senha revoga todas as sessões vinculadas à conta.

### 4.6. Autenticação social

A API possui integração com os provedores:

- Google.
- Facebook.

O fluxo utiliza OAuth e redirecionamentos entre a aplicação e os provedores externos.

A disponibilidade da autenticação social depende das credenciais e configurações de cada provedor.

---

## 5. Métodos HTTP

| Método | Finalidade |
|---|---|
| GET | Consultar informações e recursos. |
| POST | Criar registros ou solicitar operações. |
| PUT | Atualizar registros existentes. |
| DELETE | Excluir registros ou recursos. |
| OPTIONS | Permitir verificações de comunicação entre origens. |

O middleware CORS também permite o método PATCH, embora o catálogo apresentado considere somente as operações declaradas diretamente no main.py.

---

## 6. Códigos de resposta

| Código | Significado | Aplicação |
|---|---|---|
| 200 | OK | Operação concluída com sucesso. |
| 201 | Created | Registro criado com sucesso. |
| 302 | Found | Redirecionamento, utilizado nos fluxos OAuth. |
| 400 | Bad Request | Solicitação inválida ou regra de negócio não atendida. |
| 401 | Unauthorized | Credenciais inválidas ou autenticação necessária. |
| 403 | Forbidden | Operação não autorizada, quando aplicável. |
| 404 | Not Found | Recurso não encontrado. |
| 409 | Conflict | Conflito ou duplicidade de registros. |
| 422 | Unprocessable Content | Dados incompatíveis com as validações. |
| 429 | Too Many Requests | Limite de requisições excedido, conforme módulo de segurança. |
| 500 | Internal Server Error | Falha interna do servidor. |
| 503 | Service Unavailable | Serviço temporariamente indisponível. |

Os códigos apresentados representam respostas utilizadas ou aplicáveis aos mecanismos da API.

Os códigos específicos de cada operação são apresentados no catálogo de endpoints.

---

## 7. Catálogo de endpoints

### Legenda

- Público: operação que não exige sessão autenticada.
- Privado: operação que exige autenticação ou autorização.
- Opcional: operação que pode utilizar a sessão para personalizar a resposta.
- Proprietário: operação restrita ao usuário responsável pelo recurso.
- Os valores entre chaves representam parâmetros de caminho.
- Os códigos indicados correspondem às respostas de sucesso identificadas no código.

### 7.1. Disponibilidade da API

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-001 | GET | `/` | Público | 200 |

A rota principal permite verificar se a aplicação está respondendo.

Resposta:

```json
{
    "mensagem": "TripInsight API funcionando!"
}
```

---

### 7.2. Cadastro e autenticação

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-002 | POST | `/usuarios` | Público | 201 |
| API-003 | POST | `/login` | Público | 200 |
| API-004 | GET | `/auth/me` | Privado | 200 |
| API-005 | POST | `/logout` | Sessão/revogação | 200 |
| API-006 | PUT | `/auth/senha` | Privado | 200 |
| API-007 | DELETE | `/auth/conta` | Privado | 200 |

#### Modelos de entrada

| Operação | Modelo |
|---|---|
| Cadastro | UsuarioCreate |
| Login | LoginSchema |
| Alteração de senha | AlterarSenhaSchema |
| Exclusão de conta | ExcluirContaSchema |

#### Regras de funcionamento

- Normalização do endereço de e-mail.
- Verificação de duplicidade no cadastro.
- Validação da política de senha.
- Armazenamento de senha por hash.
- Registro de consentimento de privacidade no cadastro.
- Criação de sessão após autenticação válida.
- Registro de eventos relacionados à segurança.
- Limitação de tentativas de autenticação.
- Revogação de sessões.
- Confirmação de senha para operações sensíveis.

A exclusão de conta exige a confirmação textual EXCLUIR e uma senha local válida.

Contas exclusivamente sociais precisam definir uma senha local antes de solicitar a exclusão.

---

### 7.3. Autenticação social

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-008 | GET | `/auth/sociais/status` | Público | 200 |
| API-009 | GET | `/auth/identidades` | Privado | 200 |
| API-010 | DELETE | `/auth/identidades/{provedor}` | Privado | 200 |
| API-011 | GET | `/auth/{provedor}` | Público | 302 |
| API-012 | GET | `/auth/{provedor}/vincular` | Privado | 302 |
| API-013 | GET | `/auth/{provedor}/callback` | Opcional | 302 |

#### Finalidades

| Endpoint | Finalidade |
|---|---|
| `/auth/sociais/status` | Consultar disponibilidade dos provedores. |
| `/auth/identidades` | Consultar identidades sociais vinculadas à conta. |
| `/auth/identidades/{provedor}` | Desvincular uma identidade social. |
| `/auth/{provedor}` | Iniciar autenticação social. |
| `/auth/{provedor}/vincular` | Vincular um provedor à conta existente. |
| `/auth/{provedor}/callback` | Processar o retorno do provedor OAuth. |

#### Provedores

```text
google
facebook
```

#### Parâmetros de consulta

| Parâmetro | Aplicação |
|---|---|
| redirect_to | Destino solicitado após autenticação. |
| code | Código retornado pelo provedor OAuth. |
| state | Estado associado ao fluxo OAuth. |
| error | Informação de erro retornada pelo provedor. |

#### Fluxo de autenticação social

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as TripInsight API
    participant P as Provedor OAuth
    participant B as Banco de dados

    U->>F: Seleciona login social
    F->>A: GET /auth/provedor
    A-->>F: Redirecionamento HTTP 302
    F->>P: Solicita autenticação
    U->>P: Autoriza acesso
    P-->>A: Callback OAuth
    A->>A: Processa retorno
    A->>B: Consulta ou registra identidade
    A-->>F: Redirecionamento
    F-->>U: Apresenta resultado
```

O sistema impede a desvinculação do único método de acesso quando o usuário não possui senha local nem outro provedor vinculado.

---

### 7.4. Recuperação de senha

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-014 | POST | `/recuperar-senha` | Público | 200 |
| API-015 | POST | `/redefinir-senha` | Público | 200 |

#### Modelos de entrada

| Operação | Modelo |
|---|---|
| Solicitar recuperação | RecuperarSenhaSchema |
| Redefinir senha | RedefinirSenhaSchema |

#### Solicitação de recuperação

```json
{
    "email": "usuario@example.com"
}
```

#### Resposta padrão

```json
{
    "mensagem": "Se o e-mail estiver cadastrado, você receberá as instruções para recuperar sua senha."
}
```

#### Redefinição

Exemplo ilustrativo dos campos utilizados:

```json
{
    "token": "TOKEN_RECEBIDO_POR_EMAIL",
    "nova_senha": "NOVA_SENHA_DE_TESTE"
}
```

#### Regras de segurança

- Geração de token aleatório.
- Armazenamento do hash SHA-256 do token.
- Validade de 15 minutos.
- Utilização única.
- Invalidação de solicitações anteriores.
- Validação da nova senha.
- Revogação das sessões após redefinição.
- Envio de e-mail por SMTP com STARTTLS.

O sistema não envia a senha original ao usuário.

Caso o serviço SMTP não consiga realizar o envio, a API pode retornar HTTP 503.

---

### 7.5. Perfil do usuário

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-016 | PUT | `/usuarios/{usuario_id}` | Proprietário | 200 |
| API-017 | POST | `/usuarios/{usuario_id}/foto` | Proprietário | 200 |
| API-018 | DELETE | `/usuarios/{usuario_id}/foto` | Proprietário | 200 |

#### Atualização de perfil

A atualização utiliza campos de formulário.

| Campo | Tipo | Finalidade |
|---|---|---|
| nome | String | Nome atualizado do usuário. |
| email | String | E-mail atualizado do usuário. |

#### Validações identificadas

- Nome entre 2 e 100 caracteres.
- E-mail com formato válido.
- E-mail com até 150 caracteres.
- Verificação de duplicidade.
- Verificação de titularidade da conta.

#### Atualização de foto

A operação utiliza multipart/form-data.

| Campo | Tipo |
|---|---|
| foto | UploadFile |

O arquivo é encaminhado ao mecanismo de validação e armazenamento seguro de imagens.

Quando uma nova foto substitui a anterior, o backend solicita a remoção do arquivo antigo.

Os limites e formatos permitidos são definidos no módulo de segurança.

---

### 7.6. Dashboard — Meu TripInsight

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-019 | GET | `/usuarios/{usuario_id}/dashboard` | Proprietário | 200 |

O dashboard reúne informações relacionadas à utilização da plataforma pelo usuário.

Entre os dados processados estão:

- Planejamentos de viagem.
- Indicadores financeiros.
- Experiências publicadas.
- Favoritos de experiências.
- Favoritos de destinos.
- Informações relacionadas às avaliações.

O total de favoritos considera os registros de destinos e experiências.

---

### 7.7. Controle financeiro anterior

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-020 | GET | `/usuarios/{usuario_id}/viagens` | Proprietário | 200 |
| API-021 | POST | `/usuarios/{usuario_id}/viagens` | Proprietário | 200 |
| API-022 | PUT | `/viagens/{viagem_id}` | Proprietário | 200 |
| API-023 | DELETE | `/viagens/{viagem_id}` | Proprietário | 200 |

#### Modelo de entrada

```text
ControleFinanceiroCreate
```

As operações de edição e exclusão aceitam o parâmetro de consulta opcional usuario_id.

A autorização continua dependendo da identidade autenticada.

Esse conjunto de endpoints utiliza a estrutura de controle financeiro anterior à implementação ampliada dos planejamentos de viagem.

---

### 7.8. Planejamentos de viagem

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-024 | GET | `/usuarios/{usuario_id}/planejamentos` | Proprietário | 200 |
| API-025 | GET | `/usuarios/{usuario_id}/planejamentos/resumo` | Proprietário | 200 |
| API-026 | POST | `/usuarios/{usuario_id}/planejamentos` | Proprietário | 201 |
| API-027 | POST | `/usuarios/{usuario_id}/planejamentos/importar` | Proprietário | 200 |
| API-028 | PUT | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}` | Proprietário | 200 |
| API-029 | GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}` | Proprietário | 200 |
| API-030 | DELETE | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}` | Proprietário | 200 |

#### Modelos de entrada

| Operação | Modelo |
|---|---|
| Criação | PlanejamentoViagemCreate |
| Atualização | PlanejamentoViagemUpdate |
| Importação | PlanejamentoViagemImport |

#### Modelos de resposta

| Modelo | Finalidade |
|---|---|
| PlanejamentoViagemResponse | Representação de planejamento. |
| PlanejamentoViagemDetalheResponse | Informações detalhadas do planejamento. |
| ResumoPlanejamentosResponse | Indicadores gerais dos planejamentos. |

#### Informações processadas

- Nome da viagem.
- Destino.
- Identificador do destino.
- Cidade de origem.
- Data de ida.
- Data de volta.
- Quantidade de viajantes.
- Perfil da viagem.
- Estilo da viagem.
- Orçamento planejado.
- Observações.
- Status.
- Duração em dias.
- Duração em noites.
- Resumo financeiro.
- Estimativas vinculadas.
- Datas de criação e atualização.

#### Status dos planejamentos

| Valor | Significado |
|---|---|
| planejada | Viagem planejada. |
| em_andamento | Viagem em andamento. |
| concluida | Viagem concluída. |
| cancelada | Viagem cancelada. |

Cada usuário pode gerenciar múltiplos planejamentos, mantendo os registros individualmente associados à sua conta.

---

### 7.9. Despesas e resumo financeiro

| ID | Método | Endpoint | Sucesso |
|---|---|---|---|
| API-031 | GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas` | 200 |
| API-032 | POST | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas` | 201 |
| API-033 | PUT | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas/{despesa_id}` | 200 |
| API-034 | DELETE | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas/{despesa_id}` | 200 |
| API-035 | GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/financeiro` | 200 |

Todas as operações deste módulo são privadas e dependem da verificação de titularidade do planejamento.

#### Modelos

| Modelo | Finalidade |
|---|---|
| DespesaViagemCreate | Cadastro de despesa. |
| DespesaViagemUpdate | Atualização de despesa. |
| DespesaViagemResponse | Representação de despesa. |
| DespesasPorCategoriaResponse | Distribuição das despesas. |
| ResumoFinanceiroViagemResponse | Resumo financeiro individual. |

#### Categorias de despesas

| Identificador | Categoria |
|---|---|
| hospedagem | Hospedagem |
| alimentacao | Alimentação |
| transporte | Transporte |
| passeios | Passeios |
| compras | Compras |
| documentacao | Documentação |
| saude | Saúde |
| outros | Outros |

#### Indicadores financeiros

- Orçamento planejado.
- Gasto total.
- Saldo disponível.
- Percentual utilizado.
- Quantidade de despesas.
- Gasto por pessoa.
- Gasto por dia.
- Orçamento por pessoa.
- Orçamento por dia.
- Situação do orçamento.
- Distribuição das despesas por categoria.
- Comparação com estimativas.

Os valores monetários são processados utilizando Decimal e arredondamento para duas casas decimais.

---

### 7.10. Experiências de viagem

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-036 | GET | `/experiencias` | Opcional | 200 |
| API-037 | GET | `/experiencias/comunidade` | Opcional | 200 |
| API-038 | GET | `/usuarios/{usuario_id}/experiencias` | Proprietário | 200 |
| API-039 | POST | `/usuarios/{usuario_id}/experiencias` | Proprietário | 201 |
| API-040 | GET | `/experiencias/{experiencia_id}` | Opcional | 200 |
| API-041 | PUT | `/experiencias/{experiencia_id}` | Proprietário | 200 |
| API-042 | POST | `/experiencias/{experiencia_id}/foto` | Proprietário | 200 |
| API-043 | DELETE | `/experiencias/{experiencia_id}/foto` | Proprietário | 200 |
| API-044 | POST | `/experiencias/{experiencia_id}/denuncias` | Privado | 201 |
| API-045 | DELETE | `/experiencias/{experiencia_id}` | Proprietário | 200 |

#### Modelos de entrada

| Operação | Modelo |
|---|---|
| Publicação | ExperienciaCreate |
| Atualização | ExperienciaCreate |
| Denúncia | DenunciaExperienciaCreate |
| Envio de imagem | UploadFile |

#### Informações das experiências

| Campo | Descrição |
|---|---|
| id | Identificador da experiência. |
| usuario_id | Identificador do autor. |
| nome_usuario | Nome do autor. |
| foto_perfil_usuario | Foto do autor. |
| destino | Destino da viagem. |
| destino_slug | Identificador do destino. |
| titulo | Título da publicação. |
| relato | Descrição da experiência. |
| gasto_total | Valor informado pelo viajante. |
| avaliacao | Avaliação atribuída à experiência. |
| periodo_viagem | Período da viagem. |
| duracao_dias | Duração informada. |
| quantidade_viajantes | Quantidade de participantes. |
| tipo_viagem | Tipo da viagem. |
| categorias_despesas | Categorias relacionadas aos gastos. |
| o_que_inclui | Informações sobre os gastos apresentados. |
| imagem_url | Endereço da imagem. |
| data_publicacao | Data da publicação. |
| data_atualizacao | Data da atualização. |
| total_comentarios | Quantidade de comentários. |
| total_favoritos | Quantidade de favoritos. |
| favoritada_pelo_usuario | Indicação de favorito para o usuário atual. |

Os gastos publicados representam valores informados pelos usuários, não preços auditados ou garantidos pela plataforma.

#### Denúncias

A API possui uma operação destinada ao registro de denúncias relacionadas às experiências publicadas.

Essa funcionalidade contribui para o tratamento de conteúdo inadequado na comunidade.

A existência da rota de denúncia não implica a existência de um painel administrativo completo de moderação.

---

### 7.11. Favoritos de experiências

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-046 | GET | `/usuarios/{usuario_id}/favoritos` | Proprietário | 200 |
| API-047 | POST | `/usuarios/{usuario_id}/favoritos` | Proprietário | 201 |
| API-048 | DELETE | `/usuarios/{usuario_id}/favoritos/{experiencia_id}` | Proprietário | 200 |

#### Modelo de entrada

```text
FavoritoCreate
```

Exemplo:

```json
{
    "experiencia_id": 1
}
```

#### Regras

- O usuário deve estar autenticado.
- A experiência deve existir.
- O favorito deve estar associado ao usuário.
- Registros duplicados devem ser impedidos.
- A remoção deve respeitar a titularidade do registro.

A tentativa de criação de um favorito duplicado pode retornar HTTP 409.

---

### 7.12. Favoritos de destinos

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-049 | GET | `/usuarios/{usuario_id}/favoritos-destinos` | Proprietário | 200 |
| API-050 | POST | `/usuarios/{usuario_id}/favoritos-destinos` | Proprietário | 201 |
| API-051 | DELETE | `/usuarios/{usuario_id}/favoritos-destinos/{destino_slug}` | Proprietário | 200 |

#### Modelos

- FavoritoDestinoCreate.
- FavoritoDestinoResponse.

Exemplo de solicitação:

```json
{
    "destino_slug": "gramado"
}
```

#### Regras

- Validação do identificador do destino.
- Associação do favorito ao usuário autenticado.
- Prevenção de duplicidade.
- Separação dos registros entre usuários.
- Persistência das informações.

---

### 7.13. Avaliações de destinos

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-052 | GET | `/destinos/{destino_slug}/avaliacoes` | Público | 200 |
| API-053 | GET | `/usuarios/{usuario_id}/avaliacoes-destinos` | Proprietário | 200 |
| API-054 | POST | `/usuarios/{usuario_id}/avaliacoes-destinos` | Proprietário | 201 |
| API-055 | PUT | `/usuarios/{usuario_id}/avaliacoes-destinos/{avaliacao_id}` | Proprietário | 200 |
| API-056 | DELETE | `/usuarios/{usuario_id}/avaliacoes-destinos/{avaliacao_id}` | Proprietário | 200 |

#### Modelos

| Modelo | Finalidade |
|---|---|
| AvaliacaoDestinoCreate | Criação de avaliação. |
| AvaliacaoDestinoUpdate | Atualização de avaliação. |
| AvaliacaoDestinoResponse | Representação da avaliação. |
| ResumoAvaliacoesDestinoResponse | Resumo das avaliações do destino. |

#### Informações retornadas

- Identificador da avaliação.
- Identificador do usuário.
- Identificador do destino.
- Nota.
- Comentário.
- Data da avaliação.
- Data da atualização.
- Nome do usuário.
- Foto de perfil.

O módulo permite consultar avaliações relacionadas aos destinos e gerenciar as avaliações pertencentes ao usuário autenticado.

---

### 7.14. Comentários

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-057 | GET | `/experiencias/{experiencia_id}/comentarios` | Público | 200 |
| API-058 | GET | `/experiencias/{experiencia_id}/comentarios/total` | Público | 200 |
| API-059 | POST | `/experiencias/{experiencia_id}/comentarios/{usuario_id}` | Privado | 201 |
| API-060 | DELETE | `/comentarios/{comentario_id}` | Privado | 200 |

#### Modelos

- ComentarioCreate.
- ComentarioResponse.

#### Informações retornadas

| Campo | Descrição |
|---|---|
| id | Identificador do comentário. |
| experiencia_id | Experiência relacionada. |
| usuario_id | Autor do comentário. |
| comentario | Conteúdo publicado. |
| data_comentario | Data do registro. |
| nome_usuario | Nome do autor. |
| foto_perfil_usuario | Foto do autor. |

A operação de exclusão aceita o parâmetro opcional usuario_id.

As permissões são verificadas pelo backend.

---

### 7.15. Preços e informações de destinos

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-061 | GET | `/destinos/precos` | Público | 200 |
| API-062 | GET | `/destinos/{destino_slug}/precos` | Público | 200 |

Essas operações disponibilizam informações utilizadas como referência para os cálculos de estimativas de viagem.

Os dados são obtidos por meio do módulo precos_destinos.py.

As estimativas não representam reservas, cotações garantidas ou confirmação de disponibilidade comercial.

Os valores podem variar conforme período, fornecedores, quantidade de viajantes e características da viagem.

---

### 7.16. Calculadora de estimativas

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-063 | POST | `/estimativas/calcular` | Público | 200 |
| API-064 | POST | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/estimativas/calcular` | Proprietário | 200 |
| API-065 | POST | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/estimativas` | Proprietário | 201 |
| API-066 | GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/estimativas` | Proprietário | 200 |
| API-067 | GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/comparacao-financeira` | Proprietário | 200 |

#### Modelos

| Modelo | Finalidade |
|---|---|
| EstimativaViagemCreate | Informações utilizadas no cálculo. |
| EstimativaViagemResponse | Resultado do cálculo. |
| EstimativaViagemSalvaResponse | Representação da estimativa persistida. |
| HistoricoEstimativasResponse | Histórico de estimativas. |
| ComparacaoEstimativasResponse | Comparação financeira. |

#### Responsabilidades

- Calcular estimativas de gastos.
- Utilizar informações de preços dos destinos.
- Relacionar estimativas aos planejamentos.
- Armazenar estimativas.
- Preservar o histórico.
- Identificar a estimativa original.
- Identificar a estimativa atual.
- Comparar valores estimados com despesas registradas.
- Identificar estimativas parciais ou incompatíveis.

#### Fluxo de cálculo

```mermaid
flowchart TD
    A["Usuário informa características da viagem"]
    B["Frontend envia solicitação"]
    C["API valida informações"]
    D["Consulta referências de preços"]
    E["Calculadora processa valores"]
    F["Retorna estimativa"]
    G{"Salvar no planejamento?"}
    H["Persiste estimativa"]
    I["Mantém histórico"]
    J["Compara estimativas e despesas"]
    K["Exibe resultado"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G -->|"Sim"| H
    H --> I
    I --> J
    J --> K
    G -->|"Não"| K
```

A calculadora representa uma das principais funcionalidades do TripInsight, contribuindo para a comparação entre expectativas financeiras e gastos registrados durante a viagem.

---

### 7.17. Contato

| ID | Método | Endpoint | Acesso | Sucesso |
|---|---|---|---|---|
| API-068 | POST | `/contato` | Público | 200 |

#### Modelos

- ContatoCreate.
- ContatoResponse.

A operação permite encaminhar mensagens de contato por meio do serviço SMTP.

O backend possui mecanismos relacionados à limitação de solicitações e ao gerenciamento do envio de mensagens.

Caso o serviço esteja indisponível, a API pode retornar HTTP 503.

---

### 7.18. Resumo quantitativo

| Módulo | Operações |
|---|---:|
| Disponibilidade da API | 1 |
| Cadastro e autenticação | 6 |
| Autenticação social | 6 |
| Recuperação de senha | 2 |
| Perfil | 3 |
| Dashboard | 1 |
| Controle financeiro anterior | 4 |
| Planejamentos | 7 |
| Despesas e resumo financeiro | 5 |
| Experiências | 10 |
| Favoritos de experiências | 3 |
| Favoritos de destinos | 3 |
| Avaliações de destinos | 5 |
| Comentários | 4 |
| Preços de destinos | 2 |
| Calculadora de estimativas | 5 |
| Contato | 1 |
| **Total** | **68** |

A contagem considera cada combinação de método HTTP e caminho declarado no main.py como uma operação.

Não estão incluídas as rotas automáticas de documentação ou os diretórios de arquivos estáticos.

---

### 7.19. Erros explicitamente declarados nas operações

A tabela apresenta códigos de erro identificados diretamente nas respectivas funções.

| Operações | Códigos |
|---|---|
| API-002 | 400 |
| API-003 | 401 |
| API-006 | 400, 401 |
| API-007 | 400, 401, 422 |
| API-010 | 400, 404 |
| API-013 | 400 |
| API-014 | 503 |
| API-015 | 400 |
| API-016 | 400, 422 |
| API-022 e API-023 | 404 |
| API-026 a API-028 | 409 |
| API-044 | 400, 409 |
| API-047 | 409 |
| API-048 | 404 |
| API-050 | 409, 500 |
| API-051 | 404 |
| API-054 | 409, 500 |
| API-059 | 400, 500 |
| API-060 | 404 |
| API-062 | 404 |
| API-063 e API-064 | 422 |
| API-065 | 409 |
| API-068 | 503 |

Outras respostas podem ser produzidas pelas dependências de autenticação, funções auxiliares, middlewares e validações automáticas do FastAPI.

A ausência de uma operação nesta tabela não significa que ela esteja livre de possíveis erros.

---

## 8. Modelos de dados

Os modelos utilizados pela API são definidos no arquivo schemas.py.

O Pydantic permite representar e validar os dados recebidos e retornados pela aplicação.

### 8.1. Modelos de entrada

| Modelo | Responsabilidade |
|---|---|
| UsuarioCreate | Cadastro de usuário. |
| LoginSchema | Autenticação local. |
| AlterarSenhaSchema | Alteração de senha. |
| ExcluirContaSchema | Exclusão de conta. |
| RecuperarSenhaSchema | Solicitação de recuperação. |
| RedefinirSenhaSchema | Redefinição de senha. |
| ExperienciaCreate | Criação e atualização de experiência. |
| DenunciaExperienciaCreate | Registro de denúncia. |
| FavoritoCreate | Favorito de experiência. |
| FavoritoDestinoCreate | Favorito de destino. |
| AvaliacaoDestinoCreate | Criação de avaliação. |
| AvaliacaoDestinoUpdate | Atualização de avaliação. |
| ComentarioCreate | Criação de comentário. |
| ControleFinanceiroCreate | Controle financeiro anterior. |
| PlanejamentoViagemCreate | Criação de planejamento. |
| PlanejamentoViagemUpdate | Atualização de planejamento. |
| PlanejamentoViagemImport | Importação de planejamento. |
| DespesaViagemCreate | Criação de despesa. |
| DespesaViagemUpdate | Atualização de despesa. |
| EstimativaViagemCreate | Cálculo de estimativa. |
| ContatoCreate | Envio de mensagem de contato. |

### 8.2. Modelos de resposta

| Modelo | Responsabilidade |
|---|---|
| FavoritoDestinoResponse | Representação de favorito de destino. |
| AvaliacaoDestinoResponse | Representação de avaliação. |
| ResumoAvaliacoesDestinoResponse | Resumo das avaliações. |
| ComentarioResponse | Representação de comentário. |
| PlanejamentoViagemResponse | Representação de planejamento. |
| PlanejamentoViagemDetalheResponse | Detalhamento de planejamento. |
| DespesaViagemResponse | Representação de despesa. |
| DespesasPorCategoriaResponse | Distribuição de despesas. |
| ResumoFinanceiroViagemResponse | Indicadores financeiros da viagem. |
| ResumoPlanejamentosResponse | Indicadores gerais. |
| EstimativaViagemResponse | Resultado de estimativa. |
| EstimativaViagemSalvaResponse | Estimativa persistida. |
| HistoricoEstimativasResponse | Histórico de estimativas. |
| ComparacaoEstimativasResponse | Comparação financeira. |
| ContatoResponse | Resultado da solicitação de contato. |

Algumas operações retornam dicionários Python convertidos em JSON, sem um modelo de resposta explicitamente declarado no decorador da rota.

Os campos obrigatórios, tipos e restrições completas dos modelos devem ser consultados no schemas.py ou na especificação OpenAPI.

---

## 9. Parâmetros e filtros

### 9.1. Parâmetros de caminho

| Parâmetro | Tipo | Finalidade |
|---|---|---|
| usuario_id | Integer | Identificar usuário. |
| experiencia_id | Integer | Identificar experiência. |
| viagem_id | Integer | Identificar viagem. |
| planejamento_id | Integer | Identificar planejamento. |
| despesa_id | Integer | Identificar despesa. |
| avaliacao_id | Integer | Identificar avaliação. |
| comentario_id | Integer | Identificar comentário. |
| destino_slug | String | Identificar destino. |
| provedor | String | Identificar provedor OAuth. |

### 9.2. Filtros de experiências

As rotas de consulta de experiências permitem filtrar e ordenar as publicações.

| Parâmetro | Tipo | Finalidade |
|---|---|---|
| busca | String | Pesquisar conteúdo. |
| destino | String | Filtrar por destino. |
| nota_min | Integer | Definir avaliação mínima. |
| gasto_max | Decimal | Definir gasto máximo. |
| ordenar | String | Definir ordenação. |

A avaliação mínima aceita valores entre 1 e 5.

O gasto máximo deve ser maior ou igual a zero.

### 9.3. Ordenação

| Valor | Finalidade |
|---|---|
| recentes | Publicações mais recentes. |
| antigas | Publicações mais antigas. |
| melhores | Melhores avaliações. |
| favoritos | Ordenação por favoritos. |
| menor_gasto | Menores gastos. |
| maior_gasto | Maiores gastos. |

A ordenação padrão é recentes.

### 9.4. Paginação

A rota /experiencias/comunidade possui parâmetros adicionais de paginação.

| Parâmetro | Valor padrão | Restrição |
|---|---:|---|
| pagina | 1 | Mínimo de 1 |
| limite | 12 | Entre 1 e 50 |

Exemplo:

```http
GET /experiencias/comunidade?pagina=1&limite=12
```

Exemplo com filtros:

```http
GET /experiencias/comunidade?destino=gramado&nota_min=4&ordenar=recentes
```

A busca utiliza normalização de texto para facilitar consultas, considerando diferenças de capitalização e acentuação.

---

## 10. Exemplos de integração

Os exemplos utilizam informações fictícias e devem ser executados em ambiente de desenvolvimento.

### 10.1. Verificar disponibilidade

```bash
curl http://127.0.0.1:8000/
```

### 10.2. Consultar preços

```bash
curl http://127.0.0.1:8000/destinos/precos
```

### 10.3. Consultar experiências

```bash
curl "http://127.0.0.1:8000/experiencias/comunidade?pagina=1&limite=12"
```

### 10.4. Realizar login

```bash
curl -c cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@example.com","senha":"SENHA_DE_TESTE"}' \
  http://127.0.0.1:8000/login
```

O exemplo pressupõe uma conta de teste existente.

### 10.5. Consultar sessão

```bash
curl -b cookies.txt http://127.0.0.1:8000/auth/me
```

O arquivo cookies.txt contém informações de sessão e não deve ser publicado.

### 10.6. Consultar experiências com JavaScript

```javascript
async function consultarExperiencias() {

    const resposta = await fetch(
        "http://127.0.0.1:8000/experiencias",
        {
            method: "GET",
            credentials: "include"
        }
    );

    if (!resposta.ok) {
        throw new Error(
            "Não foi possível consultar as experiências."
        );
    }

    const dados = await resposta.json();

    return dados;
}
```

### 10.7. Requisição autenticada

Exemplo ilustrativo de inclusão de favorito:

```javascript
async function favoritarExperiencia(
    usuarioId,
    experienciaId,
    csrfToken
) {

    const resposta = await fetch(
        `http://127.0.0.1:8000/usuarios/${usuarioId}/favoritos`,
        {
            method: "POST",

            credentials: "include",

            headers: {
                "Content-Type": "application/json",
                "X-CSRF-Token": csrfToken
            },

            body: JSON.stringify({
                experiencia_id: experienciaId
            })
        }
    );

    if (!resposta.ok) {
        throw new Error(
            "Não foi possível favoritar a experiência."
        );
    }

    return await resposta.json();
}
```

O exemplo depende de uma sessão válida, de um token CSRF válido, da existência da experiência e da configuração das origens permitidas.

Os exemplos demonstram o formato de integração e não representam uma reprodução integral dos arquivos JavaScript do projeto.

---

## 11. Regras de negócio

### RN-API-001 — Identificação do usuário

Operações privadas devem utilizar a identidade autenticada para determinar as permissões de acesso.

### RN-API-002 — Unicidade de e-mail

O sistema verifica a existência de registros com o mesmo endereço de e-mail durante o cadastro e a atualização de perfil.

### RN-API-003 — Recuperação temporária

O token de recuperação possui validade de 15 minutos e não pode ser reutilizado após sua invalidação.

### RN-API-004 — Proteção de registros

Os planejamentos, despesas e demais recursos privados devem ser associados ao usuário responsável.

### RN-API-005 — Favoritos

O sistema deve impedir a duplicação de favoritos para o mesmo usuário e recurso.

### RN-API-006 — Avaliações

O usuário pode gerenciar suas avaliações respeitando as validações e permissões estabelecidas.

### RN-API-007 — Múltiplos planejamentos

O usuário pode manter diferentes planejamentos de viagem associados à sua conta.

### RN-API-008 — Cálculo de duração

A duração em noites corresponde à diferença entre a data de volta e a data de ida.

A duração em dias corresponde à quantidade de noites acrescida de um dia.

```text
Noites = Data de volta - Data de ida

Dias = Noites + 1
```

Quando as datas não estão disponíveis ou apresentam uma diferença negativa, a função não retorna uma duração calculada.

### RN-API-009 — Cálculo de despesas

O gasto total corresponde à soma dos valores das despesas registradas.

```text
Gasto total = Soma das despesas
```

### RN-API-010 — Saldo disponível

```text
Saldo disponível = Orçamento planejado - Gasto total
```

O saldo é calculado quando existe um orçamento informado.

### RN-API-011 — Percentual utilizado

```text
Percentual utilizado =
(Gasto total / Orçamento planejado) × 100
```

O percentual é calculado quando o orçamento é superior a zero.

### RN-API-012 — Gasto por pessoa

```text
Gasto por pessoa =
Gasto total / Quantidade de viajantes
```

### RN-API-013 — Gasto por dia

```text
Gasto por dia =
Gasto total / Duração da viagem
```

O cálculo depende da disponibilidade da duração da viagem.

### RN-API-014 — Situação do orçamento

| Condição | Situação |
|---|---|
| Orçamento não informado | sem_orcamento |
| Gasto inferior a 80% do orçamento | dentro_do_limite |
| Gasto igual ou superior a 80%, mas inferior ao orçamento | proximo_do_limite |
| Gasto igual ao orçamento | limite_atingido |
| Gasto superior ao orçamento | orcamento_ultrapassado |

### RN-API-015 — Histórico de estimativas

As estimativas vinculadas aos planejamentos são preservadas, permitindo identificar a estimativa original e a estimativa mais recente.

### RN-API-016 — Comparação financeira

As comparações financeiras consideram a compatibilidade entre as estimativas e as características do planejamento.

Estimativas parciais, incompatíveis ou relacionadas a viagens canceladas são desconsideradas nos cálculos agregados de comparação quando não atendem às condições estabelecidas.

### RN-API-017 — Valores monetários

Os cálculos financeiros utilizam Decimal e arredondamento para duas casas decimais com ROUND_HALF_UP.

Essa decisão contribui para a precisão dos cálculos monetários.

### RN-API-018 — Desvinculação social

O sistema impede que o usuário remova seu único método de autenticação quando não possui uma senha local ou outro provedor vinculado.

### RN-API-019 — Exclusão de conta

A exclusão exige confirmação explícita e validação da senha local.

O backend solicita a revogação das sessões, a exclusão do usuário e a remoção dos arquivos de imagem associados.

### RN-API-020 — Denúncias

As denúncias devem estar relacionadas a uma experiência existente e a um usuário identificado.

---

## 12. Segurança da API

### 12.1. Mecanismos identificados

| Mecanismo | Finalidade |
|---|---|
| Hash de senha | Proteger credenciais armazenadas. |
| Sessões autenticadas | Identificar usuários. |
| CSRF | Proteger operações autenticadas. |
| Rate limiting | Limitar solicitações e tentativas repetidas. |
| CORS | Controlar origens permitidas. |
| Validação de origem | Verificar a origem das requisições. |
| Autorização | Restringir operações privadas. |
| Validação de entrada | Impedir dados incompatíveis. |
| Tokens temporários | Proteger a recuperação de senha. |
| Validação de imagens | Controlar arquivos enviados. |
| Revogação de sessões | Encerrar acessos autenticados. |
| Eventos de segurança | Registrar acontecimentos relevantes. |
| Variáveis de ambiente | Separar configurações privadas do código. |

### 12.2. Limitação de requisições

O backend utiliza mecanismos de rate limiting em operações sensíveis.

Entre as operações protegidas estão:

- Cadastro.
- Login.
- Recuperação de senha.
- Redefinição de senha.
- Envio de foto de perfil.

Os limites e janelas de tempo são definidos nas chamadas ao módulo de segurança.

### 12.3. CORS

A configuração identificada permite os métodos:

```text
GET
POST
PUT
PATCH
DELETE
OPTIONS
```

Cabeçalhos permitidos:

```text
Content-Type
X-CSRF-Token
Accept
```

A comunicação com credenciais está habilitada.

As origens permitidas são obtidas pela função obter_origens_permitidas.

O CORS não substitui os mecanismos de autenticação e autorização.

### 12.4. Middlewares

A aplicação utiliza:

- MiddlewareLimiteRequisicao.
- MiddlewareCabecalhosSeguranca.
- CORSMiddleware.

Esses componentes contribuem para o tratamento das requisições e para a aplicação de controles de segurança.

### 12.5. Proteção de configurações

Credenciais e configurações privadas devem ser mantidas fora do código-fonte público.

Não devem ser publicados:

- Arquivos .env com valores reais.
- Senhas de banco de dados.
- Credenciais SMTP.
- Segredos OAuth.
- Cookies de autenticação.
- Tokens de recuperação.
- Bancos de dados contendo informações pessoais.

### 12.6. Ambiente de produção

A comunicação em produção deve utilizar HTTPS.

A configuração de produção também desativa os recursos automáticos de documentação da API.

A implementação detalhada dos controles de segurança será apresentada no documento seguranca.md.

---

## 13. Tratamento de erros

O backend utiliza HTTPException para retornar respostas relacionadas a falhas de validação, autenticação, conflitos e regras de negócio.

### 13.1. Exemplo de erro

```json
{
    "detail": "E-mail ou senha incorretos."
}
```

### 13.2. Recurso não encontrado

```json
{
    "detail": "Planejamento não encontrado."
}
```

### 13.3. Conflitos de integridade

A função confirmar_alteracoes utiliza tratamento de IntegrityError.

Quando ocorre uma falha de integridade durante a confirmação de uma operação, a função executa rollback e retorna uma resposta HTTP 409.

Esse tratamento contribui para evitar a confirmação de alterações incompatíveis com as restrições do banco de dados.

### 13.4. Erros de validação

O FastAPI e o Pydantic realizam validações dos parâmetros e modelos declarados.

Dados incompatíveis podem resultar em HTTP 422.

### 13.5. Falhas de serviços externos

Operações que dependem do serviço SMTP podem retornar HTTP 503 quando o envio não pode ser realizado.

### 13.6. Fluxo de tratamento

```mermaid
flowchart TD
    A["Receber requisição"]
    B{"Dados válidos?"}
    C{"Autorização necessária?"}
    D{"Acesso autorizado?"}
    E["Executar operação"]
    F{"Operação concluída?"}
    G["Retornar sucesso"]
    H["Retornar erro de validação"]
    I["Retornar erro de autenticação ou autorização"]
    J["Tratar falha"]
    K["Retornar código HTTP adequado"]
    L["Frontend apresenta resultado"]

    A --> B
    B -->|"Não"| H
    B -->|"Sim"| C
    C -->|"Não"| E
    C -->|"Sim"| D
    D -->|"Não"| I
    D -->|"Sim"| E
    E --> F
    F -->|"Sim"| G
    F -->|"Não"| J
    J --> K
    H --> L
    I --> L
    G --> L
    K --> L
```

---

## 14. Integrações externas

### 14.1. Serviço SMTP

O SMTP é utilizado para o envio de mensagens relacionadas à recuperação de senha e ao contato com a plataforma.

Configurações identificadas:

| Variável | Finalidade |
|---|---|
| SMTP_HOST | Endereço do servidor SMTP. |
| SMTP_PORT | Porta de comunicação. |
| SMTP_USER | Usuário do serviço. |
| SMTP_PASSWORD | Credencial do serviço. |
| EMAIL_FROM | Endereço remetente. |

A recuperação de senha utiliza STARTTLS para proteger a comunicação com o servidor de e-mail.

### 14.2. Google OAuth

Integração destinada à autenticação e vinculação de identidades sociais.

### 14.3. Facebook OAuth

Integração destinada à autenticação e vinculação de identidades sociais.

A utilização dos provedores depende das configurações externas, credenciais e endereços de callback autorizados.

### 14.4. Calculadora de viagem

A API utiliza módulos internos especializados no processamento de estimativas.

| Arquivo | Responsabilidade |
|---|---|
| precos_destinos.py | Disponibilizar referências de preços. |
| calculadora_viagem.py | Processar cálculos e informações das estimativas. |
| auth_social.py | Processar fluxos de autenticação social. |
| seguranca.py | Implementar mecanismos de segurança. |
| migracoes.py | Executar operações de atualização da estrutura do banco. |

---

## 15. Testes e validação

A documentação interativa do FastAPI permite realizar verificações das operações da API em ambiente de desenvolvimento.

### 15.1. Ferramentas

- Swagger UI.
- Navegador.
- Ferramentas de desenvolvedor do navegador.
- Terminal.
- cURL.
- Consultas ao banco de dados.

### 15.2. Categorias de testes

| Categoria | Objetivo |
|---|---|
| Testes funcionais | Verificar o comportamento dos endpoints. |
| Testes de validação | Verificar entradas válidas e inválidas. |
| Testes de autenticação | Verificar credenciais e sessões. |
| Testes de autorização | Verificar restrições de acesso. |
| Testes de integração | Verificar comunicação entre componentes. |
| Testes de persistência | Verificar armazenamento dos registros. |
| Testes de segurança | Verificar controles de proteção. |
| Testes de regressão | Identificar impactos de alterações. |

### 15.3. Cenários recomendados

| ID | Cenário | Resultado esperado |
|---|---|---|
| TA-001 | Consultar rota principal | HTTP 200. |
| TA-002 | Cadastrar usuário válido | HTTP 201. |
| TA-003 | Cadastrar e-mail duplicado | HTTP 400. |
| TA-004 | Realizar login válido | Sessão criada. |
| TA-005 | Realizar login inválido | HTTP 401. |
| TA-006 | Consultar sessão válida | Informações retornadas. |
| TA-007 | Acessar recurso de outro usuário | Acesso impedido. |
| TA-008 | Criar planejamento | Registro persistido. |
| TA-009 | Registrar despesa | Resumo financeiro atualizado. |
| TA-010 | Editar despesa | Valores recalculados. |
| TA-011 | Excluir despesa | Registro removido. |
| TA-012 | Calcular estimativa | Resultado apresentado. |
| TA-013 | Salvar estimativa | Histórico atualizado. |
| TA-014 | Publicar experiência | Registro criado. |
| TA-015 | Favoritar experiência | Favorito registrado. |
| TA-016 | Duplicar favorito | HTTP 409. |
| TA-017 | Favoritar destino | Favorito registrado. |
| TA-018 | Publicar avaliação | Avaliação registrada. |
| TA-019 | Publicar comentário | Comentário registrado. |
| TA-020 | Solicitar recuperação de senha | Solicitação processada. |
| TA-021 | Utilizar token expirado | HTTP 400. |
| TA-022 | Reutilizar token de recuperação | HTTP 400. |
| TA-023 | Encerrar sessão | Sessão revogada. |
| TA-024 | Enviar imagem inválida | Arquivo rejeitado. |
| TA-025 | Realizar operação protegida sem CSRF válido | Operação impedida. |
| TA-026 | Excluir conta sem confirmação válida | Operação rejeitada. |
| TA-027 | Exceder limite de requisições | Solicitação limitada. |
| TA-028 | Realizar autenticação social | Fluxo processado quando configurado. |

Os cenários apresentados constituem um roteiro de validação.

A aprovação individual deve ser registrada mediante execução e evidência correspondente.

Os resultados efetivamente obtidos serão apresentados na documentação de testes do projeto.

---

## 16. Manutenção e versionamento

A manutenção da API deve considerar a compatibilidade entre:

- Rotas do backend.
- Modelos de validação.
- Modelos do banco de dados.
- Requisições do frontend.
- Configurações de segurança.
- Integrações externas.
- Documentação técnica.

### 16.1. Organização dos arquivos

```text
backend/
├── main.py
├── models.py
├── schemas.py
├── database.py
├── seguranca.py
├── auth_social.py
├── migracoes.py
├── precos_destinos.py
├── calculadora_viagem.py
└── requirements.txt
```

A estrutura representa os principais arquivos relacionados à API, não necessariamente todos os arquivos do backend.

### 16.2. Controle de versão

O Git e o GitHub são utilizados para acompanhar a evolução do código-fonte.

Alterações em endpoints, parâmetros, modelos e regras de negócio devem ser acompanhadas pela atualização desta documentação.

### 16.3. Versionamento futuro

A versão analisada utiliza rotas sem um prefixo explícito de versionamento.

Em futuras evoluções, poderá ser considerada uma estratégia como:

```text
/api/v1/
```

Essa estrutura representa uma possibilidade de evolução e não uma configuração atualmente declarada.

### 16.4. Verificação de consistência

A documentação deve ser comparada periodicamente com:

- Código-fonte do main.py.
- Modelos definidos no schemas.py.
- Especificação OpenAPI.
- Implementação dos módulos de segurança.
- Resultados dos testes.

---

## 17. Limitações da documentação

Esta documentação foi elaborada por meio da análise estática do arquivo main.py.

A descrição dos endpoints considera as operações identificadas diretamente no código.

Os seguintes aspectos dependem de verificações complementares:

- Restrições completas dos modelos Pydantic.
- Configurações detalhadas dos cookies.
- Validade das sessões autenticadas.
- Implementação integral dos controles CSRF.
- Configurações dos provedores OAuth.
- Disponibilidade dos serviços SMTP.
- Correspondência entre os modelos e o banco em execução.
- Resultados dos testes da versão final.
- Configuração efetiva do ambiente de produção.

A existência de uma funcionalidade no código não representa, isoladamente, a comprovação de seu funcionamento em todos os ambientes.

---

## 18. Referências técnicas

- [FastAPI](https://fastapi.tiangolo.com/)
- [Python](https://docs.python.org/3/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [Pydantic](https://docs.pydantic.dev/)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [OWASP API Security](https://owasp.org/www-project-api-security/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [OAuth 2.0 — RFC 6749](https://datatracker.ietf.org/doc/html/rfc6749)
- [HTTP Semantics — RFC 9110](https://datatracker.ietf.org/doc/html/rfc9110)
- [Mermaid](https://mermaid.js.org/)

---

## 19. Documentos relacionados

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados e DER](banco-de-dados.md)
- [Segurança e LGPD](seguranca.md)
- [Documentação de testes](testes.md)
- [Instalação e implantação](implantacao.md)
- [Manual do usuário](manual-usuario.md)

---

## 20. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Documentação das 68 operações HTTP, modelos, integrações, mecanismos de segurança e regras de negócio identificados no backend. |

---

## 21. Considerações finais

A API do TripInsight representa o núcleo de processamento da aplicação, integrando as funcionalidades disponibilizadas pelo frontend aos mecanismos de autenticação, validação, persistência e processamento de informações.

Sua estrutura permite gerenciar usuários, planejamentos, despesas, estimativas, experiências, favoritos, avaliações e comentários, além de realizar integrações com serviços externos.

A documentação contribui para a compreensão do funcionamento técnico da plataforma, a manutenção do código-fonte, a realização de testes e a avaliação do projeto como uma solução integrada de software.

---

[Retornar ao README principal](../README.md)

**TripInsight — SENAI | 2026**
