
# Manual de Instalação e Implantação — TripInsight

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Manual de Instalação e Implantação |
| Identificação | IMP-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## 2. Introdução

Este documento apresenta os procedimentos necessários para instalação, configuração, execução e implantação do TripInsight.

O objetivo é permitir que desenvolvedores, avaliadores e demais responsáveis técnicos consigam reproduzir o ambiente da aplicação, compreender suas dependências e executar suas funcionalidades.

O manual contempla a configuração do frontend, backend, banco de dados, autenticação, serviços externos e mecanismos de segurança.

Também são apresentadas orientações para disponibilização da aplicação em ambiente de produção.

---

## 3. Objetivos

- Padronizar o processo de instalação.
- Facilitar a reprodução do ambiente de desenvolvimento.
- Documentar as dependências do projeto.
- Orientar a configuração do banco de dados.
- Documentar as variáveis de ambiente.
- Orientar a inicialização do servidor.
- Facilitar a avaliação técnica do sistema.
- Reduzir problemas relacionados à configuração.
- Orientar a implantação em produção.
- Preservar a segurança das credenciais.

---

## 4. Visão geral da aplicação

O TripInsight é uma aplicação web desenvolvida utilizando uma arquitetura cliente-servidor.

O frontend é responsável pela apresentação das informações e interação com o usuário.

O backend realiza o processamento das solicitações, validação dos dados, autenticação, aplicação das regras de negócio e comunicação com o banco de dados.

```mermaid
flowchart LR
    U["Usuário"] --> F["Frontend"]
    F --> A["API FastAPI"]
    A --> S["Segurança e regras de negócio"]
    S --> O["SQLAlchemy"]
    O --> B[("Banco de dados")]
    A --> E["Serviço SMTP"]
    A --> G["Google OAuth"]
    A --> M["Facebook OAuth"]
```

---

## 5. Repositório oficial

O código-fonte e as documentações do projeto estão disponíveis no GitHub.

**Repositório:**

https://github.com/Barbarazotto/prototipoTCC

**Branch principal:**

`main`

O repositório centraliza os arquivos relacionados ao desenvolvimento e à documentação técnica do TripInsight.

---

## 6. Pré-requisitos

Antes de iniciar a instalação, recomenda-se possuir as seguintes ferramentas.

| Ferramenta | Finalidade | Obrigatoriedade |
|---|---|---|
| Python | Executar o backend | Obrigatório |
| pip | Instalar dependências Python | Obrigatório |
| Git | Clonar e versionar o projeto | Recomendado |
| Visual Studio Code | Editar e executar o projeto | Recomendado |
| Live Server | Executar o frontend separadamente | Opcional |
| Navegador web | Utilizar a aplicação | Obrigatório |
| SQLite | Persistência local | Disponível com Python |
| MySQL Server | Banco de dados alternativo | Opcional |
| Conta de e-mail SMTP | Recuperação de senha | Necessário para envio real |
| Credenciais Google OAuth | Autenticação Google | Opcional |
| Credenciais Facebook OAuth | Autenticação Facebook | Opcional |

Recomenda-se utilizar uma versão do Python compatível com as dependências declaradas no projeto.

### 6.1 Links oficiais

- Python: https://www.python.org/downloads/
- Git: https://git-scm.com/downloads
- Visual Studio Code: https://code.visualstudio.com/
- MySQL: https://dev.mysql.com/downloads/
- Live Server: https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer

---

## 7. Verificação do ambiente

Após instalar as ferramentas necessárias, abra um terminal.

Verifique a instalação do Python:

```bash
python --version
```

Verifique o gerenciador de dependências:

```bash
python -m pip --version
```

Verifique a instalação do Git:

```bash
git --version
```

Caso algum comando não seja reconhecido, verifique a instalação da ferramenta e sua configuração nas variáveis de ambiente do sistema operacional.

---

## 8. Obtenção do código-fonte

### 8.1 Clonagem pelo Git

Execute:

```bash
git clone https://github.com/Barbarazotto/prototipoTCC.git
```

Acesse a pasta criada:

```bash
cd prototipoTCC
```

Para abrir o projeto no Visual Studio Code:

```bash
code .
```

### 8.2 Download pelo GitHub

Como alternativa à clonagem:

1. Acesse o repositório oficial.
2. Selecione a opção Code.
3. Selecione Download ZIP.
4. Extraia os arquivos.
5. Abra a pasta extraída no Visual Studio Code.

A clonagem pelo Git é recomendada para facilitar futuras atualizações.

---

## 9. Organização do projeto

A aplicação está organizada em componentes responsáveis pela interface, processamento das informações e documentação.

A estrutura abaixo apresenta os principais componentes, sem representar necessariamente todos os arquivos existentes.

```text
prototipoTCC/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── seguranca.py
│   ├── auth_social.py
│   ├── requirements.txt
│   ├── uploads/
│   ├── logs/
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── cadastro.html
│   ├── dashboard.html
│   ├── perfil.html
│   ├── destinos.html
│   ├── destino-detalhe.html
│   ├── experiencias.html
│   ├── dicas.html
│   └── demais recursos da interface
│
├── docs/
│   ├── requisitos.md
│   ├── arquitetura.md
│   ├── banco-de-dados.md
│   ├── api.md
│   ├── seguranca.md
│   ├── testes.md
│   └── implantacao.md
│
├── .gitignore
└── README.md
```

Arquivos locais, como `.env`, bancos de dados, ambientes virtuais e logs, podem ser criados durante a configuração e não devem necessariamente integrar o repositório público.

---

## 10. Configuração do backend

### 10.1 Acesso ao diretório

No terminal, a partir da pasta principal do projeto:

```bash
cd backend
```

Os comandos de instalação e inicialização apresentados nas próximas seções consideram esse diretório.

---

## 11. Criação do ambiente virtual

O ambiente virtual permite isolar as dependências Python utilizadas pelo TripInsight.

Execute:

```bash
python -m venv .venv
```

### 11.1 Ativação no Windows PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
```

### 11.2 Ativação no Windows CMD

```cmd
.venv\Scripts\activate.bat
```

### 11.3 Ativação no Git Bash

```bash
source .venv/Scripts/activate
```

### 11.4 Ativação no Linux ou macOS

```bash
source .venv/bin/activate
```

Após a ativação, normalmente será apresentado o indicador `(.venv)` no terminal.

### 11.5 Desativação

Para encerrar o ambiente virtual:

```bash
deactivate
```

---

## 12. Instalação das dependências

Com o ambiente virtual ativado, execute:

```bash
python -m pip install --upgrade pip
```

Em seguida:

```bash
python -m pip install -r requirements.txt
```

O arquivo `requirements.txt` deve conter as dependências necessárias à execução do backend.

Para verificar as bibliotecas instaladas:

```bash
python -m pip list
```

Para identificar possíveis incompatibilidades:

```bash
python -m pip check
```

---

## 13. Principais dependências

| Dependência | Finalidade |
|---|---|
| FastAPI | Desenvolvimento da API |
| Uvicorn | Execução do servidor ASGI |
| SQLAlchemy | Comunicação com o banco de dados |
| Pydantic | Validação e estruturação de dados |
| PyMySQL | Comunicação com MySQL |
| python-dotenv | Carregamento de variáveis de ambiente |
| python-multipart | Processamento de formulários e uploads |
| pwdlib | Proteção e verificação de senhas |
| argon2-cffi | Suporte ao algoritmo Argon2 |
| Pillow | Processamento e validação de imagens |
| HTTPX | Comunicação com serviços externos |
| google-auth | Validação de identidade Google |

A lista apresenta as principais bibliotecas relacionadas aos componentes desenvolvidos.

As versões e dependências efetivamente instaladas devem seguir o arquivo `requirements.txt` da versão entregue.

---

## 14. Configuração das variáveis de ambiente

O TripInsight utiliza variáveis de ambiente para armazenar configurações e informações que não devem ser inseridas diretamente no código-fonte.

Crie um arquivo denominado:

```text
.env
```

Dentro da pasta:

```text
backend/
```

Esse arquivo deve permanecer privado.

---

## 15. Exemplo de configuração local

O conteúdo abaixo representa um modelo de configuração para desenvolvimento.

```env
# ========================================
# TRIPINSIGHT - AMBIENTE
# ========================================

TRIPINSIGHT_ENV=development

# ========================================
# BANCO DE DADOS
# ========================================

DATABASE_URL=sqlite:///./tripinsight.db

# ========================================
# FRONTEND
# ========================================

FRONTEND_URL=http://127.0.0.1:5500/frontend

CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500

# ========================================
# SEGURANCA
# ========================================

SESSION_TTL_HOURS=168

MAX_REQUEST_BYTES=8388608

MAX_IMAGE_BYTES=5242880

# ========================================
# SERVICO DE EMAIL
# ========================================

SMTP_HOST=smtp.gmail.com

SMTP_PORT=587

SMTP_USER=

SMTP_PASSWORD=

EMAIL_FROM=

# ========================================
# GOOGLE OAUTH
# ========================================

GOOGLE_CLIENT_ID=

GOOGLE_CLIENT_SECRET=

GOOGLE_REDIRECT_URI=http://127.0.0.1:8000/auth/google/callback

# ========================================
# FACEBOOK OAUTH
# ========================================

FACEBOOK_APP_ID=

FACEBOOK_APP_SECRET=

FACEBOOK_REDIRECT_URI=http://127.0.0.1:8000/auth/facebook/callback
```

Os valores apresentados são exemplos de desenvolvimento.

As credenciais devem ser preenchidas individualmente, conforme os serviços utilizados.

As integrações externas podem permanecer desconfiguradas quando não forem necessárias ao cenário de avaliação, desde que a aplicação trate adequadamente sua indisponibilidade.

---

## 16. Descrição das variáveis de ambiente

| Variável | Finalidade |
|---|---|
| TRIPINSIGHT_ENV | Define o ambiente da aplicação |
| DATABASE_URL | Define a conexão com o banco de dados |
| FRONTEND_URL | Define o endereço do frontend |
| CORS_ORIGINS | Define as origens autorizadas |
| SESSION_TTL_HOURS | Define a duração das sessões |
| MAX_REQUEST_BYTES | Define o limite de tamanho das requisições |
| MAX_IMAGE_BYTES | Define o limite de tamanho das imagens |
| SMTP_HOST | Define o servidor de e-mail |
| SMTP_PORT | Define a porta SMTP |
| SMTP_USER | Define o usuário do serviço de e-mail |
| SMTP_PASSWORD | Define a credencial SMTP |
| EMAIL_FROM | Define o remetente |
| GOOGLE_CLIENT_ID | Identifica a aplicação Google |
| GOOGLE_CLIENT_SECRET | Define o segredo da aplicação Google |
| GOOGLE_REDIRECT_URI | Define o retorno da autenticação Google |
| FACEBOOK_APP_ID | Identifica a aplicação Facebook |
| FACEBOOK_APP_SECRET | Define o segredo da aplicação Facebook |
| FACEBOOK_REDIRECT_URI | Define o retorno da autenticação Facebook |

---

## 17. Configuração do banco de dados

O TripInsight utiliza SQLAlchemy para realizar a comunicação com o banco de dados.

A configuração é centralizada no arquivo `database.py`.

Durante o desenvolvimento, foram utilizadas configurações com SQLite e MySQL.

A utilização de um banco específico depende da variável `DATABASE_URL` e da configuração disponível no ambiente.

---

## 18. Configuração com SQLite

O SQLite permite executar a aplicação localmente sem instalar um servidor de banco de dados separado.

Configure:

```env
DATABASE_URL=sqlite:///./tripinsight.db
```

O arquivo correspondente será:

```text
backend/tripinsight.db
```

Considerando a execução a partir do diretório `backend`.

### 18.1 Vantagens

- Configuração simplificada.
- Facilidade de execução local.
- Ausência de servidor de banco separado.
- Portabilidade do arquivo.
- Adequação a demonstrações e avaliações locais.

### 18.2 Cuidados

- Não substituir um banco existente sem realizar backup.
- Não publicar bancos contendo informações pessoais.
- Verificar se a aplicação está utilizando o arquivo correto.
- Não confundir arquivos de banco com nomes semelhantes.
- Evitar excluir registros utilizados durante a demonstração.
- Verificar a existência das tabelas após a inicialização.

A criação das tabelas depende da rotina de inicialização definida na aplicação.

A criação de tabelas ausentes não substitui um processo de migração de estruturas existentes.

---

## 19. Configuração com MySQL

O MySQL pode ser utilizado como alternativa ao SQLite.

### 19.1 Criação do banco

Acesse o servidor MySQL e execute:

```sql
CREATE DATABASE tripinsight
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

### 19.2 Criação de usuário dedicado

Exemplo de configuração:

```sql
CREATE USER 'tripinsight_app'@'localhost'
IDENTIFIED BY 'SUBSTITUA_POR_UMA_SENHA_FORTE';

GRANT SELECT, INSERT, UPDATE, DELETE,
CREATE, ALTER, INDEX, REFERENCES
ON tripinsight.*
TO 'tripinsight_app'@'localhost';
```

A senha apresentada deve ser substituída por uma credencial segura.

As permissões podem ser ajustadas de acordo com as necessidades de inicialização e manutenção.

### 19.3 Configuração da conexão

No arquivo `.env`:

```env
DATABASE_URL=mysql+pymysql://tripinsight_app:SENHA@localhost:3306/tripinsight
```

Substitua `SENHA` pela credencial correspondente.

Caracteres especiais presentes na senha podem precisar de codificação adequada na URL de conexão.

### 19.4 Considerações

- O servidor MySQL deve estar em execução.
- O banco de dados deve existir.
- O usuário deve possuir as permissões necessárias.
- As credenciais devem permanecer privadas.
- A compatibilidade da estrutura deve ser verificada antes da migração de dados.

---

## 20. Estrutura do banco de dados

O modelo de dados do TripInsight possui 16 tabelas definidas.

| Tabela | Finalidade |
|---|---|
| usuarios | Informações das contas |
| experiencias | Publicações de experiências |
| favoritos | Favoritos de experiências |
| favoritos_destinos | Destinos favoritos |
| avaliacoes_destinos | Avaliações de destinos |
| comentarios | Comentários das experiências |
| controle_financeiro | Registros financeiros legados |
| planejamentos_viagem | Planejamentos de viagens |
| estimativas_viagem | Estimativas financeiras |
| despesas_viagem | Despesas dos planejamentos |
| recuperacao_senhas | Solicitações de recuperação |
| sessoes_usuarios | Sessões autenticadas |
| identidades_sociais | Identidades Google e Facebook |
| estados_oauth | Contextos temporários OAuth |
| tentativas_seguranca | Controle de tentativas |
| denuncias_experiencias | Denúncias de publicações |

A estrutura detalhada, os relacionamentos e as restrições estão disponíveis em:

[Banco de dados e DER](banco-de-dados.md)

---

## 21. Inicialização do backend

Certifique-se de que:

- O terminal está na pasta `backend`.
- O ambiente virtual está ativado.
- As dependências foram instaladas.
- O arquivo `.env` foi configurado.
- O banco de dados está disponível.

Execute:

```bash
python -m uvicorn main:app --reload
```

O parâmetro `--reload` permite reiniciar automaticamente o servidor quando alterações são realizadas no código Python.

Esse parâmetro é destinado ao ambiente de desenvolvimento.

### 21.1 Endereço local

```text
http://127.0.0.1:8000
```

### 21.2 Porta alternativa

Caso a porta 8000 esteja ocupada:

```bash
python -m uvicorn main:app --reload --port 8001
```

Nesse caso, também será necessário ajustar as configurações e referências que utilizam o endereço da API.

### 21.3 Encerramento

Para interromper o servidor:

```text
Ctrl + C
```

---

## 22. Documentação interativa da API

Com o backend em execução, a documentação interativa pode ser acessada pelos seguintes endereços.

| Recurso | Endereço |
|---|---|
| Swagger UI | http://127.0.0.1:8000/docs |
| ReDoc | http://127.0.0.1:8000/redoc |
| OpenAPI | http://127.0.0.1:8000/openapi.json |

Esses recursos permitem consultar as operações disponibilizadas pela API.

Entre suas possibilidades estão:

- Visualização de endpoints.
- Consulta de parâmetros.
- Consulta de schemas.
- Envio de requisições.
- Verificação de respostas.
- Análise de códigos HTTP.
- Apoio aos testes de integração.

As rotas protegidas podem exigir sessão autenticada, cookies e token CSRF.

---

## 23. Inicialização do frontend

O frontend do TripInsight utiliza HTML, CSS e JavaScript.

Não necessita de compilação por um framework frontend.

### 23.1 Execução pelo Live Server

1. Abra a pasta principal do projeto no Visual Studio Code.
2. Instale a extensão Live Server.
3. Localize o arquivo `frontend/index.html`.
4. Clique com o botão direito sobre o arquivo.
5. Selecione Open with Live Server.

O endereço esperado, considerando a raiz do projeto como diretório servido, é:

```text
http://127.0.0.1:5500/frontend/index.html
```

### 23.2 Execução por servidor HTTP Python

Como alternativa ao Live Server, abra outro terminal na pasta principal do projeto e execute:

```bash
python -m http.server 5500
```

Acesse:

```text
http://127.0.0.1:5500/frontend/index.html
```

Esse servidor deve ser utilizado somente para desenvolvimento local.

### 23.3 Execução integrada

Caso a versão entregue possua configuração para servir os arquivos do frontend pelo FastAPI, a aplicação também poderá ser executada utilizando o próprio backend.

Nesse cenário, deve ser utilizado o endereço correspondente às rotas configuradas no `main.py`.

Essa modalidade depende da configuração efetivamente presente na versão entregue.

---

## 24. Comunicação entre frontend e backend

O frontend realiza requisições HTTP para a API.

O fluxo de comunicação pode ser representado da seguinte maneira:

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant B as Banco de dados

    U->>F: Executa uma ação
    F->>A: Envia requisição HTTP
    A->>A: Valida dados e permissões
    A->>B: Consulta ou altera informações
    B-->>A: Retorna resultado
    A-->>F: Retorna resposta JSON
    F-->>U: Atualiza interface
```

O cliente de autenticação do frontend é responsável por auxiliar na comunicação com a API, considerando o endereço do servidor, a sessão e a proteção CSRF.

---

## 25. Configuração de CORS

Quando o frontend e o backend são executados em portas diferentes, existe comunicação entre origens distintas.

Exemplo:

| Componente | Origem |
|---|---|
| Frontend | http://127.0.0.1:5500 |
| Backend | http://127.0.0.1:8000 |

Configure as origens autorizadas:

```env
CORS_ORIGINS=http://127.0.0.1:5500,http://localhost:5500
```

A origem não deve incluir o caminho de uma página.

Exemplo correto:

```text
http://127.0.0.1:5500
```

Exemplo inadequado:

```text
http://127.0.0.1:5500/frontend/index.html
```

A configuração deve ser compatível com o endereço utilizado pelo navegador.

Recomenda-se manter o mesmo hostname durante a execução local, evitando alternar entre `localhost` e `127.0.0.1` em fluxos autenticados.

---

## 26. Configuração da autenticação

O TripInsight possui mecanismos de autenticação tradicional e autenticação social.

A autenticação tradicional utiliza e-mail e senha.

As sessões são persistidas no banco de dados e identificadas por cookies.

Para o funcionamento correto, devem ser considerados:

- Endereço da API.
- Endereço do frontend.
- Configuração de CORS.
- Envio de cookies nas requisições.
- Proteção CSRF.
- Validade das sessões.
- Configuração do ambiente.

A configuração detalhada dos mecanismos está disponível em:

[Segurança da Informação e Privacidade](seguranca.md)

---

## 27. Configuração do serviço de e-mail

O serviço SMTP é utilizado no processo de recuperação de senha.

### 27.1 Exemplo utilizando Gmail

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASSWORD=SUA_SENHA_DE_APLICATIVO
EMAIL_FROM=seu_email@gmail.com
```

### 27.2 Configuração da conta

Quando utilizado o Gmail:

1. Acesse as configurações de segurança da conta Google.
2. Configure a verificação em duas etapas, quando exigida.
3. Verifique a disponibilidade de senhas de aplicativo.
4. Gere uma credencial específica para o serviço.
5. Insira a credencial no arquivo `.env`.

A disponibilidade de senhas de aplicativo depende das configurações e políticas da conta Google.

Não deve ser utilizada diretamente a senha pessoal da conta como exemplo público.

### 27.3 Endereço de recuperação

A variável `FRONTEND_URL` deve apontar para o endereço correto do frontend.

Exemplo:

```env
FRONTEND_URL=http://127.0.0.1:5500/frontend
```

Uma configuração incorreta pode resultar na geração de links que não direcionam corretamente para a página de redefinição.

---

## 28. Configuração da autenticação Google

A autenticação Google depende da criação e configuração de credenciais OAuth.

### 28.1 Procedimento geral

1. Acesse o Google Cloud Console.
2. Crie ou selecione um projeto.
3. Configure a tela de consentimento OAuth.
4. Configure os usuários autorizados, quando necessário.
5. Crie um cliente OAuth do tipo aplicação web.
6. Cadastre a URI de redirecionamento utilizada pelo backend.
7. Copie as credenciais para o arquivo `.env`.

### 28.2 Configuração local

```env
GOOGLE_CLIENT_ID=SEU_CLIENT_ID
GOOGLE_CLIENT_SECRET=SEU_CLIENT_SECRET
GOOGLE_REDIRECT_URI=http://127.0.0.1:8000/auth/google/callback
```

A URI cadastrada no provedor deve corresponder exatamente à rota utilizada pela aplicação.

A disponibilidade pública da integração depende das configurações e eventuais exigências de verificação do Google.

### 28.3 Referência

https://console.cloud.google.com/

---

## 29. Configuração da autenticação Facebook

A autenticação Facebook depende da configuração de uma aplicação na plataforma Meta for Developers.

### 29.1 Procedimento geral

1. Acesse a plataforma Meta for Developers.
2. Crie ou selecione uma aplicação.
3. Configure o produto de autenticação Facebook.
4. Cadastre a URI de retorno utilizada pelo backend.
5. Configure as permissões necessárias.
6. Copie o identificador e o segredo da aplicação.
7. Insira as informações no arquivo `.env`.

### 29.2 Configuração local

```env
FACEBOOK_APP_ID=SEU_APP_ID
FACEBOOK_APP_SECRET=SEU_APP_SECRET
FACEBOOK_REDIRECT_URI=http://127.0.0.1:8000/auth/facebook/callback
```

O funcionamento depende das políticas do provedor, do modo da aplicação e das configurações de redirecionamento.

Caso o provedor não aceite determinado endereço local, será necessário utilizar uma configuração autorizada pelo serviço.

### 29.3 Referência

https://developers.facebook.com/

---

## 30. Armazenamento de imagens

O TripInsight possui recursos de armazenamento de imagens relacionadas aos usuários e às experiências.

A organização prevista utiliza diretórios específicos.

```text
backend/
└── uploads/
    ├── perfil/
    └── experiencias/
```

O processamento das imagens é realizado pelo backend.

Entre os mecanismos relacionados estão:

- Validação de formato.
- Validação de tamanho.
- Verificação do conteúdo.
- Validação de dimensões.
- Recodificação.
- Geração de nomes aleatórios.

Em produção, os arquivos enviados devem ser armazenados em um local persistente.

A utilização de armazenamento temporário pode provocar perda de imagens após reinicializações ou novas implantações.

---

## 31. Arquivos de log

O sistema possui um mecanismo de registro de eventos de segurança.

Diretório relacionado:

```text
backend/logs/
```

Arquivo principal:

```text
seguranca.log
```

Os logs podem auxiliar na identificação de:

- Falhas de autenticação.
- Tentativas de acesso indevido.
- Falhas CSRF.
- Requisições bloqueadas.
- Problemas de autenticação social.
- Arquivos rejeitados.
- Eventos relacionados às sessões.

Os arquivos de log devem possuir acesso restrito e não devem ser publicados no repositório.

---

## 32. Proteção de arquivos sensíveis

O arquivo `.gitignore` deve impedir a publicação de informações privadas e arquivos específicos do ambiente local.

Exemplo recomendado:

```gitignore
# Variaveis de ambiente
.env
.env.*
!.env.example

# Ambientes virtuais
.venv/
venv/

# Arquivos Python
__pycache__/
*.pyc
*.pyo

# Bancos de dados locais
*.db
*.sqlite
*.sqlite3

# Logs
logs/
*.log

# Arquivos enviados pelos usuarios
uploads/

# Arquivos temporarios
*.tmp

# Configuracoes locais
.DS_Store
Thumbs.db
```

A configuração deve ser adaptada à estrutura real do repositório.

Arquivos anteriormente versionados não deixam de ser rastreados apenas por serem adicionados ao `.gitignore`.

Caso alguma credencial tenha sido publicada anteriormente, ela deve ser revogada ou substituída.

---

## 33. Verificação inicial da instalação

Após iniciar o backend e o frontend, recomenda-se verificar os seguintes componentes.

| Componente | Verificação esperada |
|---|---|
| Backend | Servidor iniciado sem erros impeditivos |
| Swagger | Documentação acessível |
| Banco de dados | Conexão estabelecida |
| Frontend | Página inicial apresentada |
| Cadastro | Possibilidade de criar conta |
| Login | Possibilidade de autenticar |
| Sessão | Identificação do usuário |
| Destinos | Listagem disponível |
| Planejamento | Acesso à funcionalidade |
| Experiências | Listagem disponível |
| Perfil | Informações da conta disponíveis |
| Uploads | Processamento conforme configuração |
| SMTP | Envio de e-mail quando configurado |
| OAuth | Autenticação quando configurada |

A tabela representa um checklist de instalação, e não uma declaração de aprovação de todos os componentes.

---

## 34. Fluxo de instalação

```mermaid
flowchart TD
    A["Obter código-fonte"] --> B["Instalar ferramentas"]
    B --> C["Criar ambiente virtual"]
    C --> D["Instalar dependências"]
    D --> E["Configurar variáveis de ambiente"]
    E --> F["Configurar banco de dados"]
    F --> G["Iniciar backend"]
    G --> H{"Backend disponível?"}
    H -->|Não| I["Verificar erros"]
    I --> G
    H -->|Sim| J["Iniciar frontend"]
    J --> K["Verificar comunicação"]
    K --> L["Validar funcionalidades"]
    L --> M["Ambiente disponível"]
```

---

## 35. Acesso por outros dispositivos na rede local

Para permitir conexões ao backend por outros dispositivos da mesma rede, pode ser necessário iniciar o servidor utilizando:

```bash
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

O frontend também precisa estar acessível pela rede.

No Windows, o endereço IP local pode ser consultado utilizando:

```cmd
ipconfig
```

Exemplo ilustrativo:

```text
http://192.168.1.10:8000
```

O endereço deve ser substituído pelo IP real do computador.

### 35.1 Configurações adicionais

- Permitir as portas necessárias no firewall.
- Configurar o endereço da API utilizado pelo frontend.
- Configurar as origens autorizadas.
- Ajustar `FRONTEND_URL`.
- Verificar o envio de cookies.
- Verificar a comunicação entre os dispositivos.

A simples disponibilização do frontend pela rede não garante acesso ao backend.

A configuração atual do cliente de autenticação deve ser considerada, especialmente quando frontend e backend são executados em portas ou endereços diferentes.

---

## 36. Compartilhamento por ferramentas de desenvolvimento

Ferramentas como Live Server e serviços de compartilhamento de portas podem facilitar demonstrações temporárias.

Entretanto, o compartilhamento isolado do frontend não disponibiliza automaticamente:

- API FastAPI.
- Banco de dados.
- Serviço de autenticação.
- Sessões.
- Arquivos enviados.
- Integrações externas.

Para uma demonstração externa funcional, o navegador do avaliador deve conseguir acessar todos os serviços necessários.

O endereço `127.0.0.1` sempre representa o próprio dispositivo que realiza a conexão.

Portanto, uma referência a esse endereço não permite que um usuário externo acesse o backend executado no computador da equipe.

A disponibilização temporária por ferramentas de desenvolvimento não deve ser considerada equivalente a uma implantação permanente em produção.

---

## 37. Implantação em produção

A implantação em produção consiste na disponibilização da aplicação em uma infraestrutura acessível aos usuários.

Diferentemente do ambiente local, esse ambiente deve considerar disponibilidade, segurança, persistência, monitoramento e manutenção.

### 37.1 Componentes necessários

| Componente | Responsabilidade |
|---|---|
| Hospedagem frontend | Disponibilizar a interface |
| Servidor backend | Executar a API FastAPI |
| Banco de dados | Persistir informações |
| Armazenamento | Preservar imagens enviadas |
| HTTPS | Proteger a comunicação |
| Variáveis de ambiente | Configurar serviços e credenciais |
| Logs | Apoiar monitoramento |
| Backup | Permitir recuperação de informações |

---

## 38. Arquitetura recomendada de produção

```mermaid
flowchart TD
    U["Usuário"] --> H["Domínio HTTPS"]
    H --> P["Proxy reverso ou plataforma de hospedagem"]
    P --> F["Frontend"]
    P --> A["API FastAPI"]
    A --> B[("Banco de dados persistente")]
    A --> S["Armazenamento de imagens"]
    A --> E["Serviço SMTP"]
    A --> G["Google OAuth"]
    A --> M["Facebook OAuth"]
    A --> L["Monitoramento e logs"]
    B --> BK["Backup"]
```

A arquitetura representa uma proposta de implantação.

Não constitui comprovação de que todos esses componentes já estejam hospedados.

---

## 39. Alternativas de hospedagem

| Plataforma ou tecnologia | Possível utilização |
|---|---|
| Render | Hospedagem de aplicações backend |
| Railway | Hospedagem de aplicações e serviços |
| VPS | Hospedagem personalizada |
| Nginx | Proxy reverso e arquivos estáticos |
| MySQL gerenciado | Banco de dados persistente |
| Docker | Padronização do ambiente de execução |

As alternativas são apresentadas como possibilidades técnicas.

A escolha depende dos recursos disponíveis, custos, limites dos serviços e requisitos do projeto.

Não é declarada a utilização efetiva dessas plataformas sem confirmação da infraestrutura adotada.

---

## 40. Configuração do ambiente de produção

Exemplo ilustrativo:

```env
TRIPINSIGHT_ENV=production

DATABASE_URL=mysql+pymysql://USUARIO:SENHA@HOST:3306/tripinsight

FRONTEND_URL=https://tripinsight.exemplo.com

CORS_ORIGINS=https://tripinsight.exemplo.com

SESSION_TTL_HOURS=168

MAX_REQUEST_BYTES=8388608

MAX_IMAGE_BYTES=5242880
```

As credenciais SMTP e OAuth devem ser configuradas separadamente.

Os endereços apresentados são fictícios e devem ser substituídos pelos endereços reais da implantação.

---

## 41. Inicialização em produção

O backend pode ser executado utilizando:

```bash
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

Em plataformas que disponibilizam a porta por variável de ambiente, o comando deve utilizar a porta fornecida pela infraestrutura.

Exemplo para ambientes compatíveis com expansão de variáveis em shell:

```bash
python -m uvicorn main:app --host 0.0.0.0 --port "$PORT"
```

O parâmetro `--reload` não deve ser utilizado em produção.

O processo deve ser gerenciado pela plataforma de hospedagem ou por um serviço responsável pela inicialização e reinicialização da aplicação.

---

## 42. HTTPS e segurança em produção

O ambiente de produção deve utilizar HTTPS.

O HTTPS protege a comunicação entre o navegador e o servidor durante o transporte das informações.

Entre os dados envolvidos estão:

- Credenciais de autenticação.
- Cookies.
- Tokens.
- Informações pessoais.
- Planejamentos.
- Registros financeiros.

A configuração de produção do TripInsight possui mecanismos relacionados a cookies Secure e cabeçalhos de segurança.

Entretanto, a configuração do ambiente não gera automaticamente certificados digitais.

A infraestrutura deve disponibilizar HTTPS corretamente configurado.

---

## 43. Configuração de domínio e origem

A utilização do frontend e da API sob uma mesma origem pode simplificar o gerenciamento de sessões.

Exemplo de organização:

```text
https://tripinsight.exemplo.com
```

Interface:

```text
https://tripinsight.exemplo.com/
```

API:

```text
https://tripinsight.exemplo.com/api/
```

Essa organização depende da configuração do servidor, das rotas e do proxy reverso.

Caso sejam utilizados domínios diferentes, devem ser revisadas:

- Configurações CORS.
- Propriedades dos cookies.
- Proteção CSRF.
- Endereço da API.
- Políticas do navegador.
- URIs de retorno OAuth.

O exemplo não representa um domínio registrado ou uma implantação existente.

---

## 44. Persistência em produção

Os seguintes componentes devem permanecer disponíveis após reinicializações e novas versões da aplicação:

- Banco de dados.
- Imagens de perfil.
- Imagens de experiências.
- Configurações necessárias.
- Registros relevantes de segurança.

Quando utilizado SQLite, o arquivo do banco deve estar em armazenamento persistente.

Em ambientes com múltiplas instâncias, deve ser avaliada a utilização de um servidor de banco de dados compartilhado.

A perda do armazenamento pode comprometer contas, planejamentos, experiências e demais registros.

---

## 45. Backup do banco de dados

### 45.1 Objetivo

O backup permite recuperar informações em situações de falha, corrupção, exclusão indevida ou problemas de infraestrutura.

### 45.2 Backup SQLite

Com a aplicação interrompida e sem operações de escrita em andamento, pode ser realizada uma cópia do banco de dados.

Exemplo no Windows PowerShell:

```powershell
Copy-Item tripinsight.db tripinsight-backup.db
```

Exemplo no Linux:

```bash
cp tripinsight.db tripinsight-backup.db
```

Caso o banco esteja em uso, recomenda-se utilizar mecanismos de backup consistentes disponibilizados pelo SQLite.

### 45.3 Backup MySQL

Exemplo:

```bash
mysqldump -u tripinsight_app -p tripinsight > tripinsight-backup.sql
```

O comando pode exigir permissões adicionais conforme a configuração do servidor.

### 45.4 Cuidados

- Armazenar backups em local protegido.
- Não publicar backups no GitHub.
- Restringir o acesso.
- Definir períodos de retenção.
- Verificar a integridade dos arquivos.
- Realizar testes de restauração.

---

## 46. Backup dos arquivos enviados

Além do banco de dados, devem ser preservados os arquivos armazenados no diretório de uploads.

```text
backend/uploads/
```

O backup deve manter a correspondência entre os registros do banco de dados e os arquivos associados.

A restauração isolada do banco pode resultar em referências a imagens que não estejam mais disponíveis.

---

## 47. Atualização da aplicação

Para atualizar uma cópia local do projeto, recomenda-se verificar inicialmente as alterações existentes.

```bash
git status
```

Após preservar alterações locais necessárias:

```bash
git pull origin main
```

Acesse o backend:

```bash
cd backend
```

Ative o ambiente virtual e atualize as dependências:

```bash
python -m pip install -r requirements.txt
```

Reinicie o servidor:

```bash
python -m uvicorn main:app --reload
```

Alterações na estrutura do banco devem ser avaliadas antes da atualização.

A atualização do código-fonte não garante automaticamente a migração dos dados existentes.

---

## 48. Procedimento recomendado de atualização em produção

```mermaid
flowchart TD
    A["Nova versão"] --> B["Revisar alterações"]
    B --> C["Realizar backup"]
    C --> D["Preparar ambiente"]
    D --> E["Atualizar dependências"]
    E --> F["Avaliar alterações no banco"]
    F --> G["Implantar versão"]
    G --> H["Executar verificações"]
    H --> I{"Resultado satisfatório?"}
    I -->|Sim| J["Manter versão"]
    I -->|Não| K["Executar rollback"]
    K --> L["Investigar falha"]
```

O procedimento representa uma estratégia recomendada de manutenção.

---

## 49. Procedimento de rollback

Rollback consiste no retorno a uma versão anterior após a identificação de problemas em uma atualização.

O procedimento recomendado envolve:

1. Identificar a versão anterior estável.
2. Interromper operações que possam agravar o problema.
3. Preservar informações recentes.
4. Restaurar a versão anterior do código.
5. Restaurar ou migrar o banco, quando necessário.
6. Reiniciar a aplicação.
7. Verificar as funcionalidades.
8. Registrar o incidente.

A restauração de um backup antigo pode provocar perda de alterações posteriores.

Por esse motivo, a recuperação deve ser planejada conforme a natureza da falha.

---

## 50. Solução de problemas

### 50.1 Python não reconhecido

**Possível causa:** instalação ausente ou configuração incorreta do PATH.

**Verificação:**

```bash
python --version
```

No Windows, também pode ser utilizado:

```bash
py --version
```

### 50.2 Uvicorn não encontrado

**Possível causa:** dependências não instaladas ou ambiente virtual desativado.

**Solução:**

```bash
python -m pip install -r requirements.txt
```

### 50.3 Could not import module main

**Possível causa:** execução do comando em um diretório incorreto.

Acesse a pasta do backend:

```bash
cd backend
```

Execute:

```bash
python -m uvicorn main:app --reload
```

### 50.4 Não foi possível conectar ao servidor

Possíveis causas:

- Backend desligado.
- Endereço da API incorreto.
- Porta incorreta.
- Falha de CORS.
- Bloqueio de rede.
- Configuração inadequada do ambiente.

Verifique se o Swagger está disponível:

```text
http://127.0.0.1:8000/docs
```

### 50.5 No such table: usuarios

Possíveis causas:

- Banco de dados incorreto.
- Arquivo vazio.
- Caminho relativo diferente do esperado.
- Estrutura ainda não inicializada.
- Configuração inadequada de `DATABASE_URL`.

Verifique:

1. Qual arquivo está sendo utilizado.
2. O diretório de execução.
3. A configuração do banco.
4. A existência das tabelas.
5. A disponibilidade de backups.

Não exclua bancos existentes antes de identificar qual contém os dados corretos.

### 50.6 Address already in use

A porta utilizada pelo servidor já está ocupada.

Encerre o processo responsável ou configure outra porta.

### 50.7 Erro HTTP 401

Possíveis causas:

- Usuário não autenticado.
- Sessão expirada.
- Cookie ausente.
- Sessão revogada.

Realize uma nova autenticação e verifique a configuração de cookies.

### 50.8 Erro HTTP 403

Possíveis causas:

- Falha de autorização.
- Token CSRF inválido.
- Origem não autorizada.
- Tentativa de acesso a recurso de outro usuário.

Verifique a sessão e os mecanismos de segurança.

### 50.9 Erro HTTP 422

Os dados enviados não atendem às estruturas de validação da API.

Consulte a resposta retornada e a documentação do endpoint.

### 50.10 Erro HTTP 429

O limite de tentativas foi ultrapassado.

Aguarde o período informado pelo servidor antes de realizar nova tentativa.

### 50.11 E-mail de recuperação não recebido

Verifique:

- Credenciais SMTP.
- Endereço do remetente.
- Conexão com a internet.
- Configuração da conta de e-mail.
- Pasta de spam.
- Logs do backend.

### 50.12 Autenticação social indisponível

Verifique:

- Identificador da aplicação.
- Segredo da aplicação.
- URI de retorno.
- Configuração do provedor.
- Permissões.
- Modo de desenvolvimento ou produção.

### 50.13 Imagens não apresentadas

Verifique:

- Caminhos dos arquivos.
- Existência das imagens.
- Endereço do backend.
- Configuração de arquivos estáticos.
- Permissões de leitura.
- Persistência do armazenamento.

### 50.14 Página recarregando repetidamente

Possíveis causas:

- Monitoramento automático de arquivos pelo Live Server.
- Alterações em logs.
- Alterações no banco de dados.
- Arquivos gerados durante a execução.
- Interferência de ferramentas de compartilhamento.

Como alternativa para demonstrações locais, pode ser utilizado um servidor HTTP sem recarregamento automático.

---

## 51. Checklist de implantação

### Ambiente

- [ ] Código-fonte disponível.
- [ ] Dependências instaladas.
- [ ] Versão do Python compatível.
- [ ] Variáveis de ambiente configuradas.
- [ ] Credenciais protegidas.

### Banco de dados

- [ ] Banco disponível.
- [ ] Conexão estabelecida.
- [ ] Tabelas existentes.
- [ ] Persistência configurada.
- [ ] Backup realizado.

### Backend

- [ ] Servidor iniciado.
- [ ] API acessível.
- [ ] Validação de dados disponível.
- [ ] Tratamento de erros disponível.
- [ ] Logs configurados.

### Frontend

- [ ] Página inicial acessível.
- [ ] Arquivos CSS carregados.
- [ ] Arquivos JavaScript carregados.
- [ ] Imagens disponíveis.
- [ ] Endereço da API configurado.

### Segurança

- [ ] HTTPS configurado em produção.
- [ ] Cookies configurados.
- [ ] Origens autorizadas.
- [ ] Proteção CSRF verificada.
- [ ] Credenciais fora do repositório.
- [ ] Acesso aos logs restrito.

### Serviços externos

- [ ] SMTP configurado, quando utilizado.
- [ ] Google OAuth configurado, quando utilizado.
- [ ] Facebook OAuth configurado, quando utilizado.
- [ ] URIs de retorno verificadas.

### Validação final

- [ ] Cadastro.
- [ ] Login.
- [ ] Perfil.
- [ ] Destinos.
- [ ] Favoritos.
- [ ] Planejamento.
- [ ] Calculadora.
- [ ] Controle financeiro.
- [ ] Experiências.
- [ ] Logout.
- [ ] Persistência.
- [ ] Acesso externo.

Os itens devem ser marcados após a verificação correspondente.

---

## 52. Registro de disponibilização

| Informação | Endereço ou situação |
|---|---|
| Repositório oficial | https://github.com/Barbarazotto/prototipoTCC |
| Branch principal | main |
| Backend local | http://127.0.0.1:8000 |
| Frontend local | http://127.0.0.1:5500/frontend/index.html |
| Swagger local | http://127.0.0.1:8000/docs |
| ReDoc local | http://127.0.0.1:8000/redoc |
| Frontend público | A registrar após confirmação |
| API pública | A registrar após confirmação |
| Plataforma de hospedagem | A registrar após confirmação |
| Data de implantação | A registrar após confirmação |

Os endereços locais exigem que os serviços estejam em execução.

A disponibilização pública deve ser comprovada por meio dos endereços efetivamente implantados.

---

## 53. Manutenção do sistema

A manutenção do TripInsight deve considerar:

- Atualização das dependências.
- Correção de vulnerabilidades.
- Revisão dos mecanismos de segurança.
- Atualização das informações turísticas.
- Atualização das referências de preços.
- Monitoramento dos serviços.
- Revisão dos logs.
- Backup periódico.
- Testes de regressão.
- Atualização da documentação.

A manutenção contribui para a continuidade, confiabilidade e evolução da aplicação.

---

## 54. Considerações finais

O TripInsight foi desenvolvido utilizando tecnologias que permitem separar a interface, o processamento das informações e o armazenamento dos dados.

A organização do projeto possibilita sua execução em ambiente local e fornece uma base para disponibilização em ambiente de produção.

A utilização de ambientes virtuais, gerenciamento de dependências, variáveis de ambiente, banco de dados relacional e mecanismos de segurança contribui para a organização e manutenção da aplicação.

Este manual reúne os procedimentos necessários para reproduzir o ambiente de desenvolvimento e apresenta recomendações para implantação, atualização, monitoramento e recuperação de informações.

A disponibilização em produção depende da configuração efetiva da infraestrutura e da validação dos serviços utilizados.

---

## 55. Referências técnicas

- [Python](https://docs.python.org/3/)
- [Python — Ambientes virtuais](https://docs.python.org/3/library/venv.html)
- [FastAPI](https://fastapi.tiangolo.com/)
- [FastAPI — Deployment](https://fastapi.tiangolo.com/deployment/)
- [Uvicorn](https://www.uvicorn.org/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [SQLite](https://www.sqlite.org/docs.html)
- [MySQL](https://dev.mysql.com/doc/)
- [Git](https://git-scm.com/doc)
- [GitHub](https://docs.github.com/)
- [Google Cloud](https://cloud.google.com/)
- [Meta for Developers](https://developers.facebook.com/)
- [Nginx](https://nginx.org/en/docs/)
- [Docker](https://docs.docker.com/)
- [OWASP](https://owasp.org/)

---

## 56. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Elaboração do manual de instalação, configuração, implantação e manutenção |

---

## 57. Documentações relacionadas

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados](banco-de-dados.md)
- [Documentação da API](api.md)
- [Segurança e LGPD](seguranca.md)
- [Documentação de testes](testes.md)

---

**TripInsight — Planeje com inteligência. Viaje com confiança.**

Projeto desenvolvido como Trabalho de Conclusão de Curso do SENAI.
