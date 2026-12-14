
# Segurança da Informação e Privacidade — TripInsight

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Segurança da Informação e Privacidade |
| Identificação | SEG-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## 2. Introdução

A segurança da informação é um dos elementos fundamentais do desenvolvimento do TripInsight, considerando que o sistema realiza o armazenamento e o processamento de informações pessoais, credenciais de acesso, planejamentos de viagens, registros financeiros, avaliações e experiências compartilhadas pelos usuários.

Durante o desenvolvimento, foram incorporados mecanismos de proteção com o objetivo de reduzir vulnerabilidades, impedir acessos não autorizados, preservar a integridade das informações e proporcionar maior segurança durante a utilização da plataforma.

As medidas adotadas abrangem diferentes camadas da aplicação, incluindo autenticação, autorização, comunicação entre frontend e backend, armazenamento de informações, validação de dados e gerenciamento de sessões.

Este documento apresenta os mecanismos identificados no código-fonte, suas finalidades, regras de funcionamento, limitações e relação com os princípios da Lei Geral de Proteção de Dados Pessoais (LGPD).

---

## 3. Objetivos de segurança

Os principais objetivos de segurança do TripInsight são:

- Proteger as informações pessoais dos usuários.
- Impedir acessos não autorizados.
- Evitar o armazenamento de novas senhas em texto puro.
- Garantir que operações privadas sejam realizadas por usuários autenticados e autorizados.
- Reduzir tentativas de ataques de força bruta.
- Proteger requisições contra falsificação.
- Validar informações recebidas pelo backend.
- Reduzir riscos associados ao envio de arquivos.
- Proteger credenciais de serviços externos.
- Registrar eventos relevantes de segurança.
- Possibilitar a recuperação segura de contas.
- Adotar práticas relacionadas à privacidade e à proteção de dados pessoais.

---

## 4. Princípios de segurança da informação

O TripInsight considera os três principais pilares da segurança da informação.

### 4.1 Confidencialidade

A confidencialidade busca garantir que informações privadas sejam acessadas somente por pessoas autorizadas.

No sistema, esse princípio está relacionado aos seguintes mecanismos:

- Autenticação de usuários.
- Controle de sessões.
- Verificação de identidade.
- Controle de propriedade dos registros.
- Proteção das credenciais.
- Armazenamento de senhas por meio de hash.

### 4.2 Integridade

A integridade busca preservar a consistência e a confiabilidade das informações armazenadas.

São utilizados mecanismos como:

- Validação de dados com Pydantic.
- Restrições de valores.
- Validação de formatos.
- Verificação de permissões.
- Controle de alterações.
- Proteção CSRF.
- Validação de arquivos enviados.

### 4.3 Disponibilidade

A disponibilidade está relacionada à capacidade de manter os recursos do sistema acessíveis aos usuários autorizados.

Entre os mecanismos que contribuem para esse objetivo estão:

- Limitação de requisições.
- Controle de tentativas excessivas.
- Limitação do tamanho de arquivos.
- Tratamento de erros.
- Rotação dos arquivos de log.

Esses mecanismos reduzem determinados riscos, mas não representam garantia de disponibilidade contínua.

---

## 5. Arquitetura de segurança

A segurança do TripInsight é distribuída entre diferentes componentes da aplicação.

```mermaid
flowchart TD
    A["Usuário"] --> B["Frontend HTML, CSS e JavaScript"]
    B --> C["Requisição HTTP"]
    C --> D["Backend FastAPI"]
    D --> E["Validação de segurança"]
    E --> F["Autenticação"]
    E --> G["Autorização"]
    E --> H["Proteção CSRF"]
    E --> I["Validação Pydantic"]
    E --> J["Limitação de requisições"]
    F --> K["Regras de negócio"]
    G --> K
    H --> K
    I --> K
    J --> K
    K --> L["SQLAlchemy"]
    L --> M[("Banco de dados")]
    E --> N["Registro de eventos"]
    F --> O["Google e Facebook"]
```

O diagrama representa a organização lógica dos mecanismos de segurança. A ordem efetiva de execução depende da rota e das dependências utilizadas pelo backend.

---

## 6. Organização dos componentes

| Componente | Responsabilidade |
|---|---|
| `seguranca.py` | Centralização dos mecanismos de segurança |
| `auth_social.py` | Autenticação e vinculação de contas sociais |
| `schemas.py` | Validação e estruturação dos dados da API |
| `models.py` | Representação das entidades persistidas |
| `database.py` | Configuração da conexão com o banco de dados |
| `main.py` | Rotas, integração dos componentes e regras da aplicação |
| Frontend JavaScript | Comunicação com a API e gerenciamento da interface |
| `.env` | Configuração de variáveis de ambiente e credenciais |

A centralização dos mecanismos de segurança facilita a manutenção e reduz a necessidade de repetir determinadas validações em diferentes funcionalidades.

---

## 7. Tecnologias utilizadas na segurança

| Tecnologia | Finalidade |
|---|---|
| Python | Implementação dos mecanismos de segurança |
| FastAPI | Autenticação, dependências e tratamento de requisições |
| Pydantic | Validação dos dados recebidos |
| SQLAlchemy | Comunicação com o banco de dados |
| Argon2id | Hash de senhas |
| pwdlib | Geração e verificação de hashes de senhas |
| SHA-256 | Hash de tokens |
| secrets | Geração de valores aleatórios e comparação segura |
| HMAC | Geração de prova de autenticação para integração com Facebook |
| OAuth 2.0 | Autorização e integração com provedores externos |
| OpenID Connect | Autenticação e validação de identidade Google |
| PKCE | Proteção adicional do fluxo OAuth do Google |
| HTTPX | Comunicação HTTP com serviços externos |
| Google Auth | Validação dos tokens emitidos pelo Google |
| Pillow | Validação e processamento de imagens |
| Logging | Registro de eventos de segurança |
| Starlette | Implementação de middlewares HTTP |

---

## 8. Segurança das senhas

### 8.1 Política de senhas

O sistema possui uma política de validação de senhas implementada no módulo central de segurança.

As senhas devem atender aos seguintes requisitos:

- Possuir no mínimo 8 caracteres.
- Possuir no máximo 256 caracteres.
- Conter letras.
- Conter pelo menos um número ou caractere especial.
- Não conter exclusivamente espaços.
- Não corresponder às senhas comuns presentes na lista de bloqueio.

Exemplos de senhas bloqueadas pelo sistema:

- `12345678`
- `password`
- `senha123`
- `admin123`
- `tripinsight`

O descumprimento das regras resulta na rejeição da senha e no retorno de uma mensagem de validação.

### 8.2 Hash de senhas

O TripInsight utiliza a biblioteca pwdlib com a configuração recomendada de hash de senhas, identificada no módulo de segurança como Argon2id.

O Argon2id é um algoritmo desenvolvido especificamente para proteção de senhas, utilizando processamento e memória para aumentar o custo de tentativas de descoberta das credenciais.

O sistema não precisa recuperar a senha original para realizar a autenticação.

Durante o cadastro, a senha é transformada em um hash. Durante o login, a senha informada é verificada em relação ao hash armazenado.

É importante destacar que hash não é criptografia reversível.

```mermaid
flowchart LR
    A["Senha informada"] --> B["Validação da política"]
    B --> C["Argon2id"]
    C --> D["Hash da senha"]
    D --> E[("Banco de dados")]
```

### 8.3 Verificação de senhas

A função `verificar_senha()` é responsável por verificar se a senha informada corresponde à credencial armazenada.

A função retorna duas informações:

- Se a senha é válida.
- Se a credencial pertence ao formato legado e necessita de migração.

### 8.4 Compatibilidade com contas legadas

Durante a evolução do projeto, foi incorporado um mecanismo de compatibilidade com credenciais antigas.

Quando uma senha armazenada não possui o formato Argon2, o sistema realiza uma comparação segura e sinaliza a necessidade de migração caso a credencial seja válida.

A finalidade desse mecanismo é permitir a atualização das contas antigas sem exigir necessariamente a criação de uma nova conta.

A substituição efetiva da credencial depende da integração dessa função com o fluxo de autenticação.

A permanência de senhas legadas representa uma limitação que deve ser eliminada após a conclusão da migração.

---

## 9. Autenticação de usuários

A autenticação é responsável por identificar o usuário que está acessando a plataforma.

O TripInsight possui estruturas para os seguintes métodos:

- Autenticação tradicional por e-mail e senha.
- Autenticação por conta Google.
- Autenticação por conta Facebook.

A disponibilidade dos provedores sociais depende da configuração das respectivas credenciais OAuth.

### 9.1 Fluxo de autenticação tradicional

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant S as Segurança
    participant B as Banco de dados

    U->>F: Informa e-mail e senha
    F->>A: Envia solicitação de login
    A->>B: Consulta usuário
    B-->>A: Retorna registro
    A->>S: Verifica senha

    alt Credenciais válidas
        S-->>A: Autenticação aprovada
        A->>S: Cria sessão
        S->>B: Armazena dados da sessão
        A-->>F: Retorna resposta e cookies
        F-->>U: Permite acesso à plataforma
    else Credenciais inválidas
        S-->>A: Autenticação rejeitada
        A-->>F: Retorna mensagem de erro
        F-->>U: Informa falha no acesso
    end
```

---

## 10. Gerenciamento de sessões

O TripInsight utiliza sessões persistidas no banco de dados para identificar usuários autenticados.

Esse mecanismo permite que o backend verifique a identidade do usuário independentemente das informações armazenadas na interface.

### 10.1 Criação da sessão

Após uma autenticação válida, a função `criar_sessao_usuario()` gera:

- Token aleatório de sessão.
- Token de proteção CSRF.
- Data de criação.
- Data de expiração.
- Data do último acesso.
- Identificação do usuário.
- Endereço IP de origem.
- Informações do navegador.

O token de sessão é gerado por meio da biblioteca `secrets`.

O valor original é enviado ao navegador por cookie, enquanto seu hash SHA-256 é armazenado no banco de dados.

Dessa forma, o token original da sessão não precisa ser armazenado diretamente na tabela de sessões.

### 10.2 Duração da sessão

A duração padrão de uma sessão é de 168 horas, equivalente a sete dias.

Esse período pode ser configurado por meio da variável:

```env
SESSION_TTL_HOURS=168
```

A duração mínima aceita pela configuração é de uma hora.

O backend também possui um mecanismo de renovação da expiração registrada no banco de dados quando o tempo restante da sessão é inferior à metade da duração configurada.

Essa renovação não implica, por si só, a renovação automática do prazo do cookie no navegador.

### 10.3 Validação da sessão

A função `buscar_sessao_valida()` verifica:

1. Existência do cookie de sessão.
2. Correspondência do hash do token.
3. Existência do registro no banco de dados.
4. Data de expiração.
5. Existência de revogação.

Uma sessão expirada, inexistente ou revogada não é considerada válida.

### 10.4 Encerramento da sessão

O mecanismo de logout realiza:

- Identificação da sessão atual.
- Validação CSRF, quando aplicável.
- Registro da revogação.
- Registro do evento de logout.
- Remoção dos cookies de sessão.

Também existe uma função destinada à revogação de todas as sessões de determinado usuário.

### 10.5 Ciclo de vida da sessão

```mermaid
stateDiagram-v2
    [*] --> Criada
    Criada --> Ativa
    Ativa --> Ativa: Validação e renovação
    Ativa --> Expirada: Prazo encerrado
    Ativa --> Revogada: Logout ou revogação
    Expirada --> [*]
    Revogada --> [*]
```

---

## 11. Segurança dos cookies

O sistema utiliza três cookies relacionados à segurança.

| Cookie | Finalidade |
|---|---|
| `tripinsight_session` | Identificação da sessão autenticada |
| `tripinsight_csrf` | Disponibilização do token CSRF ao frontend |
| `tripinsight_oauth_ctx` | Validação do contexto da autenticação social |

### 11.1 Configurações dos cookies

| Propriedade | Sessão | CSRF | OAuth |
|---|---|---|---|
| HttpOnly | Sim | Não | Sim |
| Secure | Em produção | Em produção | Em produção |
| SameSite | Lax | Lax | Lax |
| Path | `/` | `/` | `/` |
| Duração padrão | 168 horas | 168 horas | 10 minutos |

### 11.2 HttpOnly

A propriedade HttpOnly impede que o cookie seja acessado diretamente por scripts JavaScript executados no navegador.

Essa configuração é aplicada ao cookie de sessão e ao cookie de contexto OAuth.

O cookie CSRF não utiliza HttpOnly porque o frontend precisa acessar seu valor para enviá-lo no cabeçalho das requisições protegidas.

### 11.3 Secure

A propriedade Secure restringe o envio dos cookies a conexões seguras.

No TripInsight, essa configuração é ativada quando o ambiente é definido como produção.

### 11.4 SameSite

Os cookies utilizam a configuração `SameSite=Lax`, que restringe seu envio em determinados contextos entre sites diferentes.

Essa medida contribui para a redução de riscos relacionados a requisições indevidas, sem substituir a validação CSRF.

---

## 12. Autorização e controle de acesso

A autenticação identifica quem está utilizando o sistema.

A autorização determina quais operações essa pessoa possui permissão para realizar.

O TripInsight possui funções específicas para obtenção do usuário autenticado e verificação de identidade.

| Função | Responsabilidade |
|---|---|
| `obter_sessao_e_usuario()` | Validar sessão e recuperar usuário |
| `obter_usuario_autenticado()` | Exigir usuário autenticado |
| `obter_usuario_opcional()` | Identificar usuário quando houver sessão válida |
| `garantir_mesmo_usuario()` | Verificar correspondência entre usuário autenticado e usuário solicitado |

Esses mecanismos devem ser utilizados nas rotas privadas e nas operações que envolvem propriedade de registros.

Entre os recursos que necessitam desse controle estão:

- Informações do perfil.
- Planejamentos de viagens.
- Registros financeiros.
- Favoritos.
- Alterações de experiências.
- Exclusão de registros.
- Configurações da conta.

A existência dessas funções não comprova isoladamente que todas as rotas utilizam corretamente as verificações. Essa cobertura deve ser analisada e testada.

---

## 13. Proteção contra IDOR

IDOR significa Insecure Direct Object Reference, ou referência direta insegura a objetos.

Essa vulnerabilidade pode ocorrer quando uma aplicação permite que um usuário acesse informações de outra pessoa apenas alterando um identificador enviado em uma requisição.

O TripInsight possui a função `garantir_mesmo_usuario()` para comparar o identificador solicitado com a identidade obtida por meio da sessão autenticada.

Caso os identificadores não correspondam, a função:

- Interrompe a operação.
- Retorna o código HTTP 403.
- Registra uma tentativa de acesso indevido.

```mermaid
flowchart TD
    A["Requisição de recurso privado"] --> B["Validar sessão"]
    B --> C{"Sessão válida?"}
    C -->|Não| D["HTTP 401"]
    C -->|Sim| E["Identificar usuário autenticado"]
    E --> F{"Possui autorização?"}
    F -->|Não| G["HTTP 403"]
    G --> H["Registrar evento"]
    F -->|Sim| I["Permitir operação"]
```

A proteção depende da aplicação dessas verificações em todas as operações que manipulam informações privadas.

---

## 14. Proteção CSRF

CSRF significa Cross-Site Request Forgery, ou falsificação de requisições entre sites.

Esse tipo de ataque busca induzir o navegador de um usuário autenticado a realizar uma operação não autorizada.

### 14.1 Implementação

Durante a criação da sessão, o backend gera um token CSRF aleatório.

Esse token é associado à sessão e disponibilizado ao frontend por cookie.

Nas operações protegidas que modificam informações, o frontend deve enviar o token por meio do cabeçalho:

```http
X-CSRF-Token: TOKEN_DA_SESSAO
```

O backend compara o valor recebido com o token associado à sessão.

A comparação utiliza `secrets.compare_digest()`.

### 14.2 Métodos HTTP

A função de validação CSRF dispensa os seguintes métodos:

- GET
- HEAD
- OPTIONS

Os demais métodos, quando submetidos à validação, precisam apresentar o token correspondente à sessão.

Isso inclui operações como POST, PUT, PATCH e DELETE.

### 14.3 Fluxo de validação

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API
    participant B as Banco de dados

    U->>F: Solicita alteração de dados
    F->>A: Envia cookie e cabeçalho CSRF
    A->>B: Consulta sessão
    B-->>A: Retorna sessão e token

    alt Sessão, origem e token válidos
        A->>A: Executa operação autorizada
        A-->>F: Retorna resultado
    else Falha na validação
        A-->>F: Retorna erro de segurança
    end
```

Um token CSRF ausente ou inválido resulta em HTTP 403 quando a proteção é aplicada.

---

## 15. Controle de origem e CORS

CORS significa Cross-Origin Resource Sharing.

Esse mecanismo controla determinadas interações realizadas pelo navegador entre aplicações hospedadas em origens diferentes.

O TripInsight possui uma função responsável por definir as origens permitidas.

### 15.1 Ambiente de desenvolvimento

As origens padrão incluem:

| Origem |
|---|
| `http://127.0.0.1:5500` |
| `http://localhost:5500` |
| `http://127.0.0.1:8000` |
| `http://localhost:8000` |
| `http://127.0.0.1:3000` |
| `http://localhost:3000` |

### 15.2 Ambiente de produção

As origens podem ser configuradas por meio da variável:

```env
CORS_ORIGINS=https://exemplo.com
```

Caso essa variável não seja definida em produção, o módulo tenta identificar a origem a partir de `FRONTEND_URL`.

### 15.3 Validação de origem

A função `validar_origem_requisicao()` verifica os cabeçalhos:

- Origin.
- Referer, quando Origin não estiver disponível.

Caso a origem identificada não esteja autorizada, a requisição é rejeitada com HTTP 403.

Chamadas sem ambos os cabeçalhos são permitidas por essa função, considerando situações como testes automatizados, ferramentas de API e determinadas chamadas diretas.

A configuração efetiva do middleware CORS deve ser verificada no arquivo principal da aplicação.

CORS não substitui autenticação, autorização ou proteção CSRF.

---

## 16. Limitação de requisições e prevenção de abuso

O TripInsight possui um mecanismo persistente de rate limiting.

Rate limiting consiste em limitar a quantidade de operações realizadas durante determinado intervalo de tempo.

O objetivo é reduzir riscos relacionados a:

- Tentativas repetidas de autenticação.
- Ataques de força bruta.
- Uso excessivo de funcionalidades.
- Solicitações automatizadas abusivas.

### 16.1 Funcionamento

A função `verificar_rate_limit()` utiliza registros persistidos por meio da entidade `TentativaSeguranca`.

O mecanismo considera:

- Categoria da operação.
- Chave de identificação.
- Quantidade de tentativas.
- Início da janela de controle.
- Prazo de bloqueio.
- Data de atualização.

Os limites e intervalos são definidos pelas funcionalidades que utilizam essa função.

### 16.2 Bloqueio progressivo

Quando o limite é ultrapassado, o sistema pode aplicar um bloqueio progressivo.

A duração calculada do bloqueio possui limite máximo de 900 segundos, equivalente a 15 minutos.

### 16.3 Resposta ao excesso de tentativas

O sistema retorna:

```http
HTTP 429 Too Many Requests
```

Também é disponibilizado o cabeçalho `Retry-After`, indicando o período de espera em segundos.

### 16.4 Fluxo de controle

```mermaid
flowchart TD
    A["Solicitação recebida"] --> B["Consultar tentativas"]
    B --> C{"Bloqueio ativo?"}
    C -->|Sim| D["HTTP 429"]
    C -->|Não| E["Verificar janela e limite"]
    E --> F{"Limite ultrapassado?"}
    F -->|Não| G["Permitir operação"]
    F -->|Sim| H["Aplicar bloqueio"]
    H --> D
```

---

## 17. Recuperação de senha

A recuperação de senha permite que o usuário solicite a redefinição de suas credenciais sem precisar conhecer a senha anterior.

O projeto utiliza estruturas de validação para:

- Solicitação de recuperação por e-mail.
- Recebimento do token de redefinição.
- Definição de uma nova senha.

O fluxo desenvolvido durante o projeto utiliza tokens temporários e comunicação por e-mail.

### 17.1 Proteção dos tokens

O módulo central disponibiliza a função `hash_token()`, que utiliza SHA-256 para gerar hashes de tokens.

Esse mecanismo permite evitar o armazenamento direto do valor original de determinados tokens de segurança.

### 17.2 Fluxo de recuperação

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API
    participant B as Banco de dados
    participant E as Serviço de e-mail

    U->>F: Solicita recuperação
    F->>A: Envia e-mail
    A->>A: Gera token temporário
    A->>B: Registra solicitação
    A->>E: Solicita envio do link
    E-->>U: Envia mensagem
    U->>F: Acessa link e informa nova senha
    F->>A: Envia token e nova senha
    A->>B: Valida solicitação

    alt Token válido
        A->>A: Gera hash da nova senha
        A->>B: Atualiza credencial
        A-->>F: Confirma redefinição
    else Token inválido ou expirado
        A-->>F: Informa falha
    end
```

O diagrama representa o fluxo funcional de recuperação desenvolvido no projeto. A expiração, invalidação e revogação de sessões devem ser verificadas na implementação final das respectivas rotas.

---

## 18. Autenticação social

O TripInsight possui um módulo dedicado à autenticação social com Google e Facebook.

A implementação utiliza OAuth 2.0 e, no caso do Google, mecanismos de autenticação associados ao OpenID Connect.

A integração permite identificar usuários por meio de provedores externos sem exigir que a senha dessas plataformas seja fornecida ao TripInsight.

### 18.1 Provedores

| Provedor | Integração |
|---|---|
| Google | OAuth 2.0 e OpenID Connect |
| Facebook | OAuth 2.0 e Graph API |

A disponibilidade de cada provedor depende da configuração das credenciais no servidor.

Caso um provedor não esteja configurado, o início da autenticação retorna HTTP 503.

---

## 19. Proteções do fluxo OAuth

### 19.1 Parâmetro State

O parâmetro `state` é utilizado para associar o início da autenticação social ao retorno recebido do provedor.

O sistema:

1. Gera um valor aleatório.
2. Calcula seu hash.
3. Registra o contexto no banco de dados.
4. Envia um cookie de contexto ao navegador.
5. Verifica a correspondência durante o callback.

O registro possui validade de dez minutos.

O sistema também verifica se o estado já foi utilizado, reduzindo o risco de reutilização.

### 19.2 Nonce

No fluxo Google, é gerado um valor aleatório denominado `nonce`.

Esse valor é associado à solicitação de autenticação e posteriormente comparado com o valor presente no ID Token.

O objetivo é vincular o token recebido ao contexto original da autenticação.

### 19.3 PKCE

PKCE significa Proof Key for Code Exchange.

O fluxo Google utiliza:

- Code Verifier.
- Code Challenge.
- Método S256.

O Code Challenge é derivado do Code Verifier utilizando SHA-256 e codificação Base64 URL-safe.

Esse mecanismo acrescenta proteção à troca do código de autorização por tokens.

### 19.4 Controle de redirecionamentos

O módulo possui uma lista de páginas permitidas para redirecionamento após a autenticação.

Entre elas estão:

- `dashboard.html`
- `perfil.html`
- `login.html`
- `cadastro.html`
- `experiencias.html`
- `destinos.html`
- `index.html`

Destinos não reconhecidos são substituídos pelo dashboard.

Essa medida reduz riscos relacionados a redirecionamentos externos indevidos.

---

## 20. Segurança da autenticação Google

A integração Google utiliza a biblioteca oficial `google-auth` para verificar o ID Token.

Entre as verificações realizadas estão:

| Verificação | Finalidade |
|---|---|
| Assinatura digital | Verificar a autenticidade do token |
| Issuer | Confirmar o emissor |
| Audience | Confirmar a aplicação destinatária |
| Expiração | Verificar a validade temporal |
| Nonce | Associar o token à solicitação |
| Authorized Party | Verificar a parte autorizada |
| Subject | Identificar a conta Google |
| Email Verified | Verificar a confirmação do e-mail |

Caso o e-mail não esteja marcado como verificado pelo Google, ele não é utilizado como endereço confirmado no perfil retornado pelo módulo.

### 20.1 Permissões solicitadas

O fluxo Google solicita os seguintes escopos:

```text
openid email profile
```

Esses escopos estão relacionados à identificação e às informações básicas do perfil.

---

## 21. Segurança da autenticação Facebook

A integração Facebook realiza a troca do código de autorização por um token de acesso.

Posteriormente, consulta as informações autorizadas do usuário por meio da Graph API.

### 21.1 App Secret Proof

O sistema gera uma prova adicional denominada `appsecret_proof`.

Essa prova utiliza HMAC com SHA-256, considerando o segredo da aplicação e o token de acesso.

O objetivo é acrescentar proteção à comunicação com a API do Facebook.

### 21.2 Informações solicitadas

O sistema solicita:

- Identificador da conta.
- Nome.
- E-mail, quando disponibilizado.
- Foto de perfil.

Os escopos solicitados são:

```text
public_profile,email
```

A implementação atual considera a presença de um e-mail retornado pelo Facebook como indicação de verificação.

Essa abordagem deve ser avaliada de acordo com as garantias fornecidas pelo provedor, pois não corresponde necessariamente a uma confirmação independente do endereço.

---

## 22. Fluxo de autenticação social

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API TripInsight
    participant B as Banco de dados
    participant P as Provedor OAuth

    U->>F: Seleciona provedor
    F->>A: Inicia autenticação social
    A->>A: Gera contexto de segurança
    A->>B: Armazena estado temporário
    A-->>U: Redireciona ao provedor
    U->>P: Autoriza acesso
    P-->>A: Retorna código e state
    A->>B: Valida estado OAuth
    A->>P: Troca código por token
    P-->>A: Retorna informações autorizadas
    A->>A: Valida identidade

    alt Identidade reconhecida
        A->>B: Consulta conta vinculada
    else Nova identidade sem conflito
        A->>B: Cria usuário e identidade social
    else E-mail associado a outra conta
        A-->>U: Solicita vinculação autenticada
    end

    opt Identidade autorizada
        A->>B: Cria sessão TripInsight
        A-->>U: Redireciona à plataforma
    end
```

---

## 23. Vinculação de contas sociais

O sistema possui mecanismos destinados à vinculação de contas Google e Facebook a usuários existentes.

Para realizar uma vinculação, o módulo verifica:

- Existência de uma sessão autenticada.
- Correspondência entre o usuário da sessão e o contexto OAuth.
- Existência de uma identidade social anterior.
- Possibilidade de a identidade pertencer a outra conta.
- Existência de outro vínculo com o mesmo provedor.

### 23.1 Proteção contra associação indevida

Caso uma autenticação social apresente um e-mail já associado a uma conta existente, o sistema não realiza automaticamente a vinculação.

O usuário precisa acessar sua conta original e realizar o procedimento de vinculação autenticada.

Essa medida contribui para evitar a associação indevida de identidades e a apropriação de contas existentes.

---

## 24. Validação de dados com Pydantic

O TripInsight utiliza Pydantic para definir estruturas e regras de validação dos dados recebidos pela API.

As validações são organizadas principalmente no arquivo `schemas.py`.

### 24.1 Cadastro e autenticação

| Campo | Restrição |
|---|---|
| Nome | Entre 2 e 100 caracteres |
| E-mail de cadastro | Entre 5 e 150 caracteres |
| Formato de e-mail | Validação por expressão regular |
| Senha de cadastro | Entre 8 e 256 caracteres |
| Consentimento | Valor falso é rejeitado quando submetido à validação |

Os e-mails são normalizados para letras minúsculas.

### 24.2 Experiências

| Campo | Restrição |
|---|---|
| Destino | Entre 2 e 100 caracteres |
| Título | Entre 3 e 150 caracteres |
| Relato | Entre 10 e 5.000 caracteres |
| Gasto total | Valor não negativo, quando informado |
| Avaliação | Entre 1 e 5, quando informada |
| Duração | Entre 1 e 365 dias |
| Quantidade de viajantes | Entre 1 e 100 |

### 24.3 Comentários e avaliações

| Campo | Restrição |
|---|---|
| Comentário de experiência | Entre 1 e 1.000 caracteres |
| Nota de destino | Número inteiro entre 1 e 5 |
| Comentário de avaliação | Até 1.000 caracteres |
| Detalhes de denúncia | Até 500 caracteres |

### 24.4 Calculadora de viagens

As estruturas da calculadora possuem validações relacionadas a:

- Valores monetários não negativos.
- Datas de ida e volta.
- Duração máxima de 366 dias.
- Limite total de 100 viajantes.
- Idades das crianças entre 0 e 17 anos.
- Quantidade de noites.
- Quantidade de quartos.
- Seleção de passeios.
- Quantidade de participantes.
- Seleção de transfers.
- Valores personalizados.
- Coerência entre hospedagem gratuita e custos.
- Coerência entre transporte gratuito e custos.

Determinadas estruturas também utilizam `extra="forbid"`, rejeitando campos não previstos no modelo de entrada.

Essas validações contribuem para a consistência das informações processadas pelo sistema.

---

## 25. Segurança dos valores financeiros

O sistema utiliza o tipo `Decimal` em diferentes estruturas relacionadas a valores monetários.

Essa escolha contribui para evitar determinadas imprecisões associadas à representação de números decimais em ponto flutuante.

A estrutura monetária da calculadora possui as seguintes restrições:

- Valor mínimo igual a zero.
- Até 12 dígitos.
- Até duas casas decimais.
- Rejeição de valores infinitos.
- Rejeição de valores indefinidos, como NaN.

Também são realizadas verificações de coerência entre valores mínimos e máximos.

As estimativas apresentadas pelo sistema não representam garantias de preços comerciais.

---

## 26. Segurança no envio de imagens

O TripInsight possui um mecanismo centralizado de validação e processamento de imagens utilizando a biblioteca Pillow.

A finalidade é reduzir riscos associados ao envio de arquivos inválidos, excessivamente grandes ou incompatíveis.

### 26.1 Formatos permitidos

| Formato | Extensão |
|---|---|
| JPEG | `.jpg` e `.jpeg` |
| PNG | `.png` |
| WEBP | `.webp` |

Outros formatos são rejeitados pelo mecanismo de validação.

### 26.2 Limites de imagens

| Configuração | Limite |
|---|---|
| Tamanho padrão | 5 MB |
| Dimensão mínima | 32 pixels por lado |
| Dimensão máxima | 6.000 pixels por lado |
| Quantidade máxima de pixels | 25.000.000 |

O tamanho máximo pode ser configurado por variável de ambiente.

### 26.3 Validação do conteúdo

O sistema não depende exclusivamente da extensão informada pelo usuário.

O processamento inclui:

1. Verificação da extensão.
2. Verificação do tamanho.
3. Abertura do arquivo com Pillow.
4. Identificação do formato real.
5. Verificação da integridade da imagem.
6. Verificação das dimensões.
7. Ajuste de orientação.
8. Conversão e recodificação.
9. Geração de nome aleatório.
10. Armazenamento na pasta correspondente.

### 26.4 Recodificação

As imagens são novamente processadas e salvas pelo backend.

Essa medida reduz riscos associados ao armazenamento direto de arquivos originais e pode remover determinados metadados não necessários.

Entretanto, a remoção integral de todos os metadados não deve ser considerada garantida sem testes específicos.

### 26.5 Nomeação dos arquivos

O nome final utiliza um prefixo e um identificador aleatório gerado por `secrets.token_hex()`.

Isso reduz colisões e evita utilizar diretamente o nome original fornecido pelo usuário.

### 26.6 Organização dos uploads

```text
backend/
└── uploads/
    ├── perfil/
    └── experiencias/
```

### 26.7 Fluxo de validação

```mermaid
flowchart TD
    A["Receber arquivo"] --> B{"Extensão permitida?"}
    B -->|Não| C["Rejeitar arquivo"]
    B -->|Sim| D{"Tamanho permitido?"}
    D -->|Não| C
    D -->|Sim| E{"Conteúdo de imagem válido?"}
    E -->|Não| C
    E -->|Sim| F{"Dimensões permitidas?"}
    F -->|Não| C
    F -->|Sim| G["Processar e recodificar"]
    G --> H["Gerar nome aleatório"]
    H --> I["Armazenar imagem"]
```

### 26.8 Remoção de arquivos

O módulo possui uma função destinada à remoção de arquivos armazenados na pasta de uploads.

São realizadas verificações de caminho antes da exclusão.

Como melhoria adicional, recomenda-se utilizar verificações estruturais de pertencimento ao diretório, em vez de depender exclusivamente de comparações textuais de prefixos.

---

## 27. Limitação do tamanho das requisições

O TripInsight possui um middleware destinado à limitação do tamanho das requisições HTTP.

O limite padrão é de 8 MB.

A configuração pode ser alterada por meio da variável:

```env
MAX_REQUEST_BYTES=8388608
```

Quando o tamanho informado no cabeçalho `Content-Length` ultrapassa o limite, o middleware retorna HTTP 413.

Caso o cabeçalho possua um valor inválido, retorna HTTP 400.

A implementação atual verifica o tamanho declarado no cabeçalho. Como melhoria, recomenda-se complementar esse mecanismo com controle do volume efetivamente recebido e limites no servidor ou proxy de produção.

---

## 28. Cabeçalhos HTTP de segurança

O módulo central possui um middleware responsável pela inclusão de cabeçalhos de segurança nas respostas HTTP.

| Cabeçalho | Configuração ou finalidade |
|---|---|
| X-Content-Type-Options | `nosniff` |
| X-Frame-Options | `DENY` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | Restringe determinados recursos do navegador |
| Content-Security-Policy | Controla origens e recursos permitidos |
| Strict-Transport-Security | Aplicado em produção |
| Cache-Control | Configuração de cache para uploads |

### 28.1 Content Security Policy

A Content Security Policy, também denominada CSP, estabelece restrições sobre os recursos que podem ser carregados pelo navegador.

A política definida no projeto possui diretivas relacionadas a:

- Scripts.
- Folhas de estilo.
- Fontes.
- Imagens.
- Conexões.
- Formulários.
- Objetos incorporados.
- Incorporação da aplicação em frames.

A configuração contribui para reduzir determinados riscos relacionados à execução de conteúdo não autorizado.

A política permite estilos inline e determinados serviços externos necessários à interface.

Sua eficácia depende de o middleware estar ativo e de os cabeçalhos serem entregues nas respostas que servem a aplicação.

### 28.2 Proteção contra clickjacking

O sistema define:

```http
X-Frame-Options: DENY
```

A CSP também possui a diretiva:

```text
frame-ancestors 'none'
```

Essas configurações buscam impedir que a aplicação seja incorporada em frames de páginas externas.

### 28.3 HSTS

Em produção, o middleware define:

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Esse cabeçalho orienta navegadores compatíveis a utilizar HTTPS durante o período especificado.

Sua utilização pressupõe que o ambiente de produção possua HTTPS corretamente configurado.

### 28.4 Swagger em desenvolvimento

Durante o desenvolvimento, a CSP não é aplicada às seguintes rotas:

- `/docs`
- `/redoc`
- `/openapi.json`

Essa exceção foi incorporada para preservar o funcionamento das ferramentas de documentação da API.

---

## 29. Registro de eventos de segurança

O TripInsight possui um mecanismo de logging destinado ao registro de eventos relevantes.

O arquivo utilizado é:

```text
backend/logs/seguranca.log
```

### 29.1 Informações registradas

Dependendo do evento, podem ser registradas:

- Data e horário.
- Nível do evento.
- Identificação do evento.
- Endereço IP.
- Rota acessada.
- Identificador do usuário.
- Informações complementares limitadas.

### 29.2 Eventos registrados

| Evento | Finalidade |
|---|---|
| `acesso_nao_autenticado` | Identificar acesso sem sessão válida |
| `tentativa_idor` | Identificar tentativa de acesso a outra conta |
| `falha_csrf` | Registrar falha na validação CSRF |
| `origem_nao_autorizada` | Registrar origem rejeitada |
| `rate_limit_bloqueado` | Identificar solicitação durante bloqueio |
| `rate_limit_excedido` | Registrar excesso de tentativas |
| `upload_extensao_invalida` | Registrar formato não permitido |
| `upload_conteudo_invalido` | Registrar conteúdo incompatível |
| `oauth_state_cookie_invalido` | Registrar falha de contexto OAuth |
| `oauth_falha_provedor` | Registrar falha de integração |
| `oauth_conflito_email_bloqueado` | Registrar conflito de identidade |
| `oauth_login_sucesso` | Registrar autenticação social |
| `oauth_cadastro_sucesso` | Registrar cadastro social |
| `oauth_vinculado` | Registrar vinculação de identidade |
| `logout` | Registrar encerramento de sessão |

### 29.3 Rotação dos logs

O sistema utiliza `RotatingFileHandler`.

| Configuração | Valor |
|---|---|
| Tamanho máximo por arquivo | 2 MB |
| Quantidade de backups | 3 |
| Codificação | UTF-8 |
| Nível padrão | INFO |

A rotação reduz o crescimento ilimitado dos arquivos de log.

### 29.4 Privacidade dos logs

O mecanismo foi desenvolvido para evitar o registro direto de senhas e tokens de autenticação.

Entretanto, endereços IP e identificadores de usuários podem constituir dados pessoais.

Por esse motivo, os logs devem possuir acesso restrito, finalidade definida e política de retenção adequada.

---

## 30. Proteção das credenciais

O TripInsight utiliza variáveis de ambiente para configurar informações que não devem permanecer diretamente no código-fonte.

Entre essas informações estão:

- Credenciais do banco de dados.
- Credenciais SMTP.
- Segredos OAuth.
- Identificadores das aplicações externas.
- Configurações de ambiente.
- Endereços autorizados.

O arquivo `.env` não deve ser disponibilizado publicamente.

O repositório pode disponibilizar um arquivo `.env.example` contendo exclusivamente exemplos e valores fictícios.

### 30.1 Variáveis de segurança

| Variável | Finalidade |
|---|---|
| `TRIPINSIGHT_ENV` | Identificação do ambiente |
| `SESSION_TTL_HOURS` | Duração das sessões |
| `MAX_REQUEST_BYTES` | Limite de requisições |
| `MAX_IMAGE_BYTES` | Limite de imagens |
| `CORS_ORIGINS` | Origens autorizadas |
| `FRONTEND_URL` | Endereço do frontend |
| `DATABASE_URL` | Conexão com o banco |
| `GOOGLE_CLIENT_ID` | Identificação da aplicação Google |
| `GOOGLE_CLIENT_SECRET` | Segredo da aplicação Google |
| `GOOGLE_REDIRECT_URI` | Callback Google |
| `FACEBOOK_APP_ID` | Identificação da aplicação Facebook |
| `FACEBOOK_APP_SECRET` | Segredo da aplicação Facebook |
| `FACEBOOK_REDIRECT_URI` | Callback Facebook |
| `SMTP_HOST` | Servidor de e-mail |
| `SMTP_PORT` | Porta do serviço SMTP |
| `SMTP_USER` | Usuário do serviço SMTP |
| `SMTP_PASSWORD` | Credencial SMTP |
| `EMAIL_FROM` | Remetente das mensagens |

### 30.2 Exemplo de configuração

```env
TRIPINSIGHT_ENV=development

SESSION_TTL_HOURS=168

MAX_REQUEST_BYTES=8388608
MAX_IMAGE_BYTES=5242880

FRONTEND_URL=http://127.0.0.1:5500/frontend

CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500

GOOGLE_CLIENT_ID=SEU_CLIENT_ID
GOOGLE_CLIENT_SECRET=SEU_CLIENT_SECRET
GOOGLE_REDIRECT_URI=http://127.0.0.1:8000/auth/google/callback

FACEBOOK_APP_ID=SEU_APP_ID
FACEBOOK_APP_SECRET=SEU_APP_SECRET
FACEBOOK_REDIRECT_URI=http://127.0.0.1:8000/auth/facebook/callback
```

Os valores apresentados são exclusivamente ilustrativos.

---

## 31. Tratamento de erros de segurança

O sistema utiliza códigos HTTP para representar diferentes situações relacionadas à validação e à segurança.

| Código | Significado | Aplicação |
|---|---|---|
| 400 | Bad Request | Solicitação ou arquivo inválido |
| 401 | Unauthorized | Sessão ausente, inválida ou expirada |
| 403 | Forbidden | Acesso proibido ou falha de segurança |
| 404 | Not Found | Recurso não encontrado |
| 409 | Conflict | Conflito de registros |
| 413 | Content Too Large | Arquivo ou requisição acima do limite |
| 422 | Unprocessable Content | Dados incompatíveis com as regras de validação |
| 429 | Too Many Requests | Excesso de tentativas |
| 503 | Service Unavailable | Provedor social não configurado |

O tratamento adequado de erros contribui para impedir a continuidade de operações inválidas e fornecer respostas compreensíveis ao usuário.

---

## 32. Lei Geral de Proteção de Dados Pessoais

A Lei Geral de Proteção de Dados Pessoais, Lei nº 13.709/2018, estabelece regras relacionadas ao tratamento de dados pessoais no Brasil.

Considerando que o TripInsight realiza operações envolvendo informações pessoais, foram incorporadas medidas técnicas relacionadas à proteção e à privacidade dessas informações.

A adoção dessas medidas representa uma contribuição para a adequação à LGPD, mas não comprova, isoladamente, conformidade jurídica integral.

---

## 33. Dados tratados pelo sistema

| Categoria | Exemplos | Finalidade |
|---|---|---|
| Identificação | Nome e identificador da conta | Identificar o usuário |
| Contato | E-mail | Autenticação e comunicação |
| Credenciais | Hash de senha | Proteção do acesso |
| Perfil | Foto de perfil | Personalização |
| Planejamento | Destinos, datas e viajantes | Organização de viagens |
| Financeiro | Orçamentos e despesas | Controle financeiro pessoal |
| Experiências | Relatos e gastos declarados | Compartilhamento de informações |
| Avaliações | Notas e comentários | Avaliação de destinos |
| Preferências | Favoritos | Personalização |
| Segurança | IP e informações do navegador | Gerenciamento de sessões e segurança |
| Identidade social | Identificador e informações autorizadas | Autenticação externa |
| Privacidade | Registro de consentimento | Controle relacionado à aceitação de políticas |

O sistema também possui estruturas para processamento das idades das crianças incluídas em simulações de viagens.

Essas informações exigem atenção especial quanto à necessidade, finalidade e eventual identificação de menores de idade.

---

## 34. Princípios da LGPD considerados

| Princípio | Aplicação relacionada ao projeto |
|---|---|
| Finalidade | Utilização de dados para funcionalidades determinadas |
| Adequação | Relação entre informações e serviços disponibilizados |
| Necessidade | Limitação das informações solicitadas ao necessário |
| Livre acesso | Possibilidade de consulta a informações da conta |
| Qualidade dos dados | Validação e atualização de informações |
| Transparência | Comunicação sobre tratamento e utilização de dados |
| Segurança | Adoção de mecanismos técnicos de proteção |
| Prevenção | Redução de riscos e acessos indevidos |
| Não discriminação | Compromisso com utilização não discriminatória |
| Responsabilização | Documentação e registro das medidas adotadas |

A tabela apresenta a relação entre os princípios legais e os objetivos do projeto, sem representar certificação de conformidade.

---

## 35. Consentimento e transparência

O sistema possui estruturas relacionadas ao consentimento de privacidade.

Entre elas estão:

- `consentimento_privacidade`
- `consentimento_em`

O schema de cadastro rejeita o valor falso quando submetido à validação.

Entretanto, o campo de consentimento possui valor padrão verdadeiro.

Além disso, o fluxo de criação de contas sociais registra automaticamente o consentimento como verdadeiro.

Essas características representam pontos de atenção, pois o registro automático não comprova que houve uma manifestação livre, informada e inequívoca do usuário.

Como evolução, recomenda-se:

- Exigir manifestação explícita quando o consentimento for a base legal aplicável.
- Evitar consentimento previamente selecionado.
- Registrar a versão da política apresentada.
- Registrar a data da manifestação.
- Disponibilizar informações claras sobre o tratamento.
- Definir as bases legais adequadas para cada finalidade.
- Possibilitar a revogação do consentimento quando aplicável.

---

## 36. Direitos dos titulares

A LGPD estabelece direitos relacionados às informações pessoais dos titulares.

Entre os direitos relevantes estão:

- Confirmação da existência de tratamento.
- Acesso aos dados.
- Correção de informações.
- Anonimização, bloqueio ou eliminação nas hipóteses legais.
- Portabilidade, quando aplicável.
- Informações sobre compartilhamento.
- Revogação do consentimento, quando aplicável.
- Solicitação de esclarecimentos sobre o tratamento.

O TripInsight possui funcionalidades e estruturas relacionadas à consulta e atualização do perfil, alteração de senha e exclusão de conta.

A implementação integral de todos os direitos legais não foi comprovada exclusivamente pela análise dos módulos de segurança.

---

## 37. Exclusão de conta

O arquivo `schemas.py` possui uma estrutura específica denominada `ExcluirContaSchema`.

Essa estrutura recebe:

- Informação de confirmação.
- Senha atual, quando aplicável.

A existência desse schema demonstra a previsão de validações para solicitações de exclusão de conta.

Para garantir a efetividade da exclusão, devem ser verificadas as operações relacionadas a:

- Revogação de sessões.
- Exclusão ou anonimização de informações pessoais.
- Tratamento de experiências publicadas.
- Tratamento de comentários e avaliações.
- Remoção de favoritos.
- Remoção de planejamentos.
- Tratamento dos registros financeiros.
- Remoção de identidades sociais.
- Remoção de arquivos pessoais.
- Retenção de registros quando houver justificativa legal.

A cobertura dessas operações deve ser comprovada pela análise da rota de exclusão e por testes de integração.

---

## 38. Compartilhamento de dados com terceiros

O TripInsight possui integrações com serviços externos.

| Serviço | Finalidade |
|---|---|
| Google | Autenticação social |
| Facebook | Autenticação social |
| Serviço SMTP | Envio de mensagens relacionadas à conta |
| Serviços externos de fontes e imagens | Disponibilização de recursos visuais, quando utilizados |

Durante a autenticação social, são solicitadas informações básicas de identificação conforme as permissões autorizadas.

As integrações devem ser descritas na Política de Privacidade, considerando suas finalidades e os dados envolvidos.

---

## 39. Ambientes de desenvolvimento e produção

O sistema diferencia os ambientes por meio da variável:

```env
TRIPINSIGHT_ENV=development
```

Para produção:

```env
TRIPINSIGHT_ENV=production
```

| Configuração | Desenvolvimento | Produção |
|---|---|---|
| Cookies Secure | Desativados | Ativados |
| HttpOnly de sessão | Ativado | Ativado |
| SameSite | Lax | Lax |
| HSTS | Desativado | Ativado |
| Origens padrão locais | Disponíveis | Não utilizadas como fallback |
| HTTPS | Pode ser utilizado HTTP local | Necessário para operação segura |
| Credenciais reais | Configuração privada | Configuração privada |
| Logs | Disponíveis | Disponíveis |

A definição do ambiente de produção não realiza automaticamente a implantação, a emissão de certificados HTTPS ou a configuração do servidor.

Essas etapas devem ser realizadas na infraestrutura utilizada para disponibilização da aplicação.

---

## 40. Matriz de riscos de segurança

A matriz apresenta riscos identificados durante a análise documental e os mecanismos destinados à sua mitigação.

| ID | Risco | Impacto potencial | Medida de proteção |
|---|---|---|---|
| RS01 | Exposição de senhas | Alto | Argon2id |
| RS02 | Acesso sem autenticação | Alto | Validação de sessão |
| RS03 | Acesso a dados de terceiros | Alto | Verificação de identidade e autorização |
| RS04 | Falsificação de requisições | Alto | Token CSRF e validação de origem |
| RS05 | Tentativas de força bruta | Alto | Rate limiting |
| RS06 | Reutilização de contexto OAuth | Alto | State temporário e controle de utilização |
| RS07 | Interceptação de código OAuth Google | Alto | PKCE |
| RS08 | Associação indevida de contas | Alto | Bloqueio de conflitos e vinculação autenticada |
| RS09 | Upload de arquivos incompatíveis | Alto | Validação e recodificação |
| RS10 | Requisições excessivamente grandes | Médio | Limitação de tamanho |
| RS11 | Exposição de credenciais externas | Alto | Variáveis de ambiente |
| RS12 | Incorporação maliciosa em frames | Médio | X-Frame-Options e CSP |
| RS13 | Execução de recursos não autorizados | Alto | Content Security Policy |
| RS14 | Dados inconsistentes | Médio | Validação Pydantic |
| RS15 | Crescimento excessivo de logs | Médio | Rotação de arquivos |
| RS16 | Sessões antigas utilizadas indevidamente | Alto | Expiração e revogação |
| RS17 | Tratamento inadequado de dados pessoais | Alto | Controles de privacidade e revisão LGPD |
| RS18 | Redirecionamento externo indevido | Médio | Lista de páginas autorizadas |

A classificação representa uma avaliação qualitativa dos impactos potenciais, e não resultados de uma auditoria independente.

---

## 41. Matriz de rastreabilidade dos requisitos de segurança

| Requisito | Descrição | Componente relacionado |
|---|---|---|
| SEG01 | Validar política de senhas | `seguranca.py` |
| SEG02 | Gerar hash de senhas | `seguranca.py` |
| SEG03 | Verificar credenciais | `seguranca.py` |
| SEG04 | Gerar sessões autenticadas | `seguranca.py` |
| SEG05 | Validar expiração de sessões | `seguranca.py` |
| SEG06 | Revogar sessões | `seguranca.py` |
| SEG07 | Proteger cookies | `seguranca.py` |
| SEG08 | Validar tokens CSRF | `seguranca.py` |
| SEG09 | Validar origem de requisições | `seguranca.py` |
| SEG10 | Verificar identidade do usuário | `seguranca.py` |
| SEG11 | Limitar tentativas excessivas | `seguranca.py` |
| SEG12 | Validar imagens | `seguranca.py` |
| SEG13 | Limitar tamanho de requisições | `seguranca.py` |
| SEG14 | Registrar eventos | `seguranca.py` |
| SEG15 | Aplicar cabeçalhos HTTP | `seguranca.py` |
| SEG16 | Validar dados da API | `schemas.py` |
| SEG17 | Validar valores financeiros | `schemas.py` |
| SEG18 | Autenticar por Google | `auth_social.py` |
| SEG19 | Autenticar por Facebook | `auth_social.py` |
| SEG20 | Validar contexto OAuth | `auth_social.py` |
| SEG21 | Aplicar PKCE ao fluxo Google | `auth_social.py` |
| SEG22 | Validar identidade Google | `auth_social.py` |
| SEG23 | Impedir vinculação social indevida | `auth_social.py` |
| SEG24 | Controlar redirecionamentos | `auth_social.py` |
| SEG25 | Validar solicitação de exclusão | `schemas.py` |
| SEG26 | Controlar informações de consentimento | `schemas.py` e `auth_social.py` |

Os identificadores SEG representam requisitos específicos de segurança e complementam os requisitos gerais apresentados em `requisitos.md`.

---

## 42. Cenários de testes de segurança

Os cenários abaixo foram definidos para orientar a verificação dos mecanismos identificados no código-fonte.

A coluna de resultado esperado não representa comprovação de execução ou aprovação dos testes.

| ID | Cenário | Resultado esperado |
|---|---|---|
| TS01 | Cadastrar senha inferior a 8 caracteres | Rejeitar |
| TS02 | Cadastrar senha comum bloqueada | Rejeitar |
| TS03 | Cadastrar senha sem letras | Rejeitar |
| TS04 | Informar e-mail inválido | Rejeitar |
| TS05 | Informar credenciais incorretas | Impedir autenticação |
| TS06 | Acessar rota protegida sem sessão | HTTP 401 |
| TS07 | Utilizar sessão expirada | HTTP 401 |
| TS08 | Utilizar sessão revogada | HTTP 401 |
| TS09 | Acessar dados de outra conta | HTTP 403 |
| TS10 | Alterar dados sem token CSRF | HTTP 403 |
| TS11 | Enviar token CSRF incorreto | HTTP 403 |
| TS12 | Enviar origem não autorizada | HTTP 403 |
| TS13 | Ultrapassar limite de tentativas | HTTP 429 |
| TS14 | Enviar imagem com extensão proibida | HTTP 400 |
| TS15 | Enviar arquivo que não seja imagem | HTTP 400 |
| TS16 | Enviar imagem acima do limite | HTTP 413 |
| TS17 | Enviar imagem com dimensões inválidas | HTTP 400 |
| TS18 | Enviar requisição acima do limite declarado | HTTP 413 |
| TS19 | Informar avaliação superior a 5 | Rejeitar |
| TS20 | Informar valor financeiro negativo | Rejeitar |
| TS21 | Informar data de volta anterior à ida | Rejeitar |
| TS22 | Informar quantidade inválida de viajantes | Rejeitar |
| TS23 | Utilizar estado OAuth expirado | Impedir autenticação |
| TS24 | Reutilizar estado OAuth | Impedir autenticação |
| TS25 | Utilizar nonce Google incorreto | Impedir autenticação |
| TS26 | Vincular identidade pertencente a outra conta | Impedir vinculação |
| TS27 | Autenticar com e-mail social em conflito | Impedir associação automática |
| TS28 | Informar redirecionamento não permitido | Utilizar destino seguro |
| TS29 | Solicitar provedor não configurado | HTTP 503 |
| TS30 | Encerrar sessão | Revogar sessão e remover cookies |
| TS31 | Enviar consentimento explicitamente falso | Rejeitar cadastro |
| TS32 | Solicitar cadastro sem informar consentimento | Verificar comportamento atual e necessidade de correção |

Os resultados efetivamente obtidos devem ser registrados na documentação de testes do projeto.

---

## 43. Relação com recomendações OWASP

A OWASP é uma organização que disponibiliza referências relacionadas à segurança de aplicações.

O TripInsight possui mecanismos relacionados à mitigação de diferentes categorias de riscos abordadas pela organização.

| Área de risco | Medidas relacionadas |
|---|---|
| Controle de acesso inadequado | Sessões e verificação de identidade |
| Falhas criptográficas | Argon2id e hash de tokens |
| Falhas de autenticação | Sessões, OAuth e rate limiting |
| Configurações inseguras | Cabeçalhos HTTP e variáveis de ambiente |
| Injeção de dados | Validação de entradas e utilização de ORM |
| Falhas de monitoramento | Registro de eventos |
| Exposição de recursos | Controle de uploads e permissões |

A utilização de mecanismos relacionados às recomendações OWASP não representa certificação de segurança ou aprovação em testes de invasão.

---

## 44. Limitações e melhorias futuras

A análise dos componentes de segurança permitiu identificar oportunidades de evolução.

| ID | Melhoria recomendada | Prioridade sugerida |
|---|---|---|
| MS01 | Confirmar a aplicação das verificações de autorização em todas as rotas privadas | Alta |
| MS02 | Eliminar credenciais legadas armazenadas em texto puro | Alta |
| MS03 | Exigir consentimento explícito quando aplicável | Alta |
| MS04 | Validar a configuração HTTPS em produção | Alta |
| MS05 | Verificar o funcionamento completo da exclusão de conta | Alta |
| MS06 | Realizar testes automatizados de segurança | Alta |
| MS07 | Verificar a integração real dos provedores OAuth | Alta |
| MS08 | Complementar a limitação de tamanho pelo volume efetivamente recebido | Média |
| MS09 | Revisar a verificação de caminhos de arquivos | Média |
| MS10 | Revisar a política de retenção dos logs | Média |
| MS11 | Verificar a remoção de metadados de imagens | Média |
| MS12 | Revisar a política de cache das imagens enviadas | Média |
| MS13 | Revisar a renovação conjunta de sessão e cookie | Média |
| MS14 | Avaliar concorrência no controle de tentativas e estados OAuth | Média |
| MS15 | Implementar rotina de limpeza de registros expirados | Média |
| MS16 | Realizar auditoria de dependências | Média |
| MS17 | Disponibilizar procedimento de atendimento aos direitos dos titulares | Média |
| MS18 | Definir procedimento de resposta a incidentes | Média |
| MS19 | Avaliar autenticação multifator | Evolução futura |
| MS20 | Realizar testes de invasão em ambiente autorizado | Evolução futura |

As prioridades foram organizadas durante a elaboração desta documentação.

Essas melhorias não significam que todos os mecanismos estejam ausentes, mas representam aspectos que precisam de revisão, comprovação ou aprimoramento.

---

## 45. Considerações finais

A segurança do TripInsight foi desenvolvida de forma distribuída entre diferentes componentes da aplicação.

O sistema possui mecanismos relacionados à proteção de senhas, gerenciamento de sessões, autenticação social, autorização, validação de dados, proteção CSRF, limitação de requisições, processamento de imagens e registro de eventos.

A utilização de tecnologias como Argon2id, SHA-256, OAuth 2.0, OpenID Connect, PKCE, Pydantic e cookies com propriedades de segurança demonstra a preocupação da equipe com a proteção das informações e a aplicação de conceitos estudados durante o curso Técnico em Desenvolvimento de Sistemas.

Também foram incorporadas estruturas relacionadas à privacidade e ao tratamento de informações pessoais.

Entretanto, a segurança da informação deve ser considerada um processo contínuo, envolvendo desenvolvimento, testes, monitoramento, manutenção e atualização dos componentes.

A existência dos mecanismos documentados não elimina integralmente os riscos nem substitui uma auditoria técnica e jurídica.

O TripInsight apresenta uma estrutura de segurança compatível com os objetivos educacionais do projeto, permitindo a evolução dos controles conforme novas necessidades e requisitos sejam identificados.

---

## 46. Referências técnicas

- [Lei Geral de Proteção de Dados Pessoais — Lei nº 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [Autoridade Nacional de Proteção de Dados](https://www.gov.br/anpd/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [FastAPI — Security](https://fastapi.tiangolo.com/tutorial/security/)
- [Pydantic](https://docs.pydantic.dev/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [OAuth 2.0 — RFC 6749](https://www.rfc-editor.org/rfc/rfc6749)
- [PKCE — RFC 7636](https://www.rfc-editor.org/rfc/rfc7636)
- [Argon2 — RFC 9106](https://www.rfc-editor.org/rfc/rfc9106)
- [Google Identity](https://developers.google.com/identity)
- [Facebook Login](https://developers.facebook.com/docs/facebook-login/)
- [Python Secrets](https://docs.python.org/3/library/secrets.html)
- [Pillow](https://pillow.readthedocs.io/)
- [MDN — HTTP Security](https://developer.mozilla.org/en-US/docs/Web/Security)

---

## 47. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Elaboração da documentação de segurança e privacidade com base nos componentes desenvolvidos |

---

## 48. Documentações relacionadas

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados](banco-de-dados.md)
- [Documentação da API](api.md)

---

**TripInsight — Planeje com inteligência. Viaje com confiança.**

Projeto desenvolvido como Trabalho de Conclusão de Curso do SENAI.
