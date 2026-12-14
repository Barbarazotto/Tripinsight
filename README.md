
<div align="center">

# ✈️ TripInsight

### Planeje com inteligência. Viaje com confiança.

**Explore. Planeje. Economize. Compartilhe.**

Plataforma web de planejamento de viagens, estimativas financeiras, controle de despesas e compartilhamento de experiências.

![Status](https://img.shields.io/badge/Projeto-TCC%202026-2563EB?style=for-the-badge)
![SENAI](https://img.shields.io/badge/Instituição-SENAI-E30613?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-D71F00?style=for-the-badge)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

**Trabalho de Conclusão de Curso**

Técnico em Desenvolvimento de Sistemas — SENAI | 2026

[Sobre o projeto](#sobre-o-projeto) •
[Funcionalidades](#funcionalidades) •
[Instalação](#instalação-e-execução) •
[Documentação](#documentação-complementar) •
[Equipe](#equipe-de-desenvolvimento)

</div>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Problema identificado](#problema-identificado)
- [Solução proposta](#solução-proposta)
- [Objetivos](#objetivos)
- [Diferenciais](#diferenciais)
- [Projeto em números](#projeto-em-números)
- [Funcionalidades](#funcionalidades)
- [Destinos contemplados](#destinos-contemplados)
- [Calculadora de viagens](#calculadora-de-viagens)
- [Controle financeiro](#controle-financeiro)
- [Pesquisas e fundamentação](#pesquisas-e-fundamentação)
- [Requisitos e regras de negócio](#requisitos-e-regras-de-negócio)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Arquitetura do sistema](#arquitetura-do-sistema)
- [Banco de dados](#banco-de-dados)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Instalação e execução](#instalação-e-execução)
- [Documentação da API](#documentação-da-api)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Qualidade e testes](#qualidade-e-testes)
- [Gestão do projeto](#gestão-do-projeto)
- [Implantação](#implantação)
- [Documentação complementar](#documentação-complementar)
- [Limitações e possibilidades de evolução](#limitações-e-possibilidades-de-evolução)
- [Referências técnicas](#referências-técnicas)
- [Equipe de desenvolvimento](#equipe-de-desenvolvimento)
- [Considerações finais](#considerações-finais)

---

## Sobre o projeto

O TripInsight é uma plataforma web desenvolvida como Trabalho de Conclusão de Curso (TCC) do curso Técnico em Desenvolvimento de Sistemas do SENAI.

O projeto foi idealizado com o propósito de proporcionar uma experiência mais organizada, acessível e informada durante o planejamento de viagens.

A plataforma reúne informações sobre destinos turísticos brasileiros, estimativas personalizadas de gastos, ferramentas de planejamento, controle financeiro e experiências compartilhadas por viajantes.

Seu principal diferencial consiste na integração entre o planejamento de uma viagem, a previsão de despesas e o acompanhamento dos valores efetivamente registrados pelo usuário.

O TripInsight integra conhecimentos de desenvolvimento frontend, programação backend, modelagem de dados, comunicação por API REST, segurança da informação, engenharia de software e gerenciamento de projetos.

Mais do que apresentar destinos turísticos, a plataforma busca auxiliar o usuário durante diferentes etapas de sua jornada.

---

## Problema identificado

O planejamento de uma viagem envolve diversas decisões, como a escolha do destino, hospedagem, alimentação, transporte, passeios e organização financeira.

Entretanto, essas informações frequentemente encontram-se distribuídas em diferentes plataformas, dificultando a comparação de preços e a elaboração de um planejamento centralizado.

Além disso, os valores previstos antes de uma viagem podem apresentar diferenças em relação aos gastos efetivamente realizados.

Entre as dificuldades consideradas durante a idealização do projeto, destacam-se:

- Informações turísticas distribuídas em diferentes fontes.
- Dificuldade para estimar o custo total de uma viagem.
- Incerteza sobre despesas adicionais.
- Falta de organização financeira.
- Dificuldade para comparar estimativas e gastos realizados.
- Necessidade de utilizar diferentes ferramentas durante o planejamento.
- Falta de contextualização dos valores compartilhados por viajantes.
- Variação de preços conforme temporada, duração e perfil da viagem.

Esses fatores motivaram o desenvolvimento de uma plataforma que centraliza informações e ferramentas relacionadas ao planejamento turístico e financeiro.

---

## Solução proposta

O TripInsight propõe a centralização das principais etapas de organização de uma viagem em um único ambiente digital.

A plataforma permite integrar:

- Descoberta de destinos turísticos.
- Consulta de atrações e informações relevantes.
- Estimativas personalizadas de gastos.
- Organização de planejamentos.
- Registro de despesas.
- Acompanhamento financeiro.
- Comparação entre valores previstos e registrados.
- Compartilhamento de experiências.
- Personalização por meio de favoritos.

A proposta é aproximar o planejamento financeiro da realidade dos viajantes, proporcionando maior autonomia e organização durante a tomada de decisões.

### Jornada do usuário

```mermaid
flowchart LR
    A["Explorar destinos"] --> B["Estimar gastos"]
    B --> C["Planejar viagem"]
    C --> D["Registrar despesas"]
    D --> E["Comparar resultados"]
    E --> F["Compartilhar experiência"]
```

---

## Objetivos

### Objetivo geral

Desenvolver uma plataforma web que auxilie usuários no planejamento de viagens, na organização financeira e no compartilhamento de experiências, proporcionando acesso centralizado a informações relevantes para a tomada de decisões.

### Objetivos específicos

- Centralizar informações sobre destinos turísticos brasileiros.
- Facilitar a criação e o gerenciamento de planejamentos.
- Disponibilizar estimativas personalizadas de gastos.
- Considerar diferentes perfis e estilos de viagem.
- Permitir o acompanhamento das despesas.
- Comparar valores estimados e gastos registrados.
- Incentivar o compartilhamento de experiências.
- Possibilitar avaliações e interações entre usuários.
- Permitir a personalização por meio de favoritos.
- Desenvolver uma interface intuitiva e responsiva.
- Garantir a persistência das informações.
- Aplicar boas práticas de segurança.
- Documentar a arquitetura e as funcionalidades.
- Utilizar controle de versão durante o desenvolvimento.

---

## Diferenciais

| Diferencial | Descrição |
|---|---|
| Planejamento centralizado | Reúne ferramentas de organização em uma única plataforma. |
| Calculadora personalizada | Considera viajantes, duração, hospedagem, transporte e atividades. |
| Controle financeiro | Permite registrar despesas e acompanhar o orçamento. |
| Comparação financeira | Possibilita analisar diferenças entre estimativas e gastos registrados. |
| Experiências compartilhadas | Permite consultar relatos e valores declarados por outros viajantes. |
| Múltiplos planejamentos | Permite organizar diferentes viagens em uma mesma conta. |
| Versionamento de estimativas | Possibilita preservar diferentes cálculos associados ao planejamento. |
| Personalização | Permite salvar destinos e experiências favoritas. |
| Transparência financeira | Identifica referências, valores indisponíveis e estimativas parciais. |
| Segurança | Utiliza mecanismos de autenticação, autorização e proteção de credenciais. |

---

## Projeto em números

| Indicador | Quantidade |
|---|---:|
| Destinos originais do catálogo | 9 |
| Destinos cadastrados na base de preços | 17 |
| Tabelas na modelagem de dados | 16 |
| Operações HTTP identificadas na API | 68 |
| Categorias da calculadora financeira | 7 |
| Estilos de viagem | 3 |
| Documentações complementares | 10 |
| Integrantes da equipe | 3 |

Os indicadores técnicos correspondem aos arquivos analisados durante a elaboração da documentação.

A existência de uma operação no backend não implica, isoladamente, que sua integração visual tenha sido validada.

---

## Funcionalidades

A seguir são apresentadas as funcionalidades do projeto e os recursos identificados na implementação do backend.

### Gerenciamento de usuários

- Cadastro de usuários.
- Autenticação por e-mail e senha.
- Gerenciamento de sessões.
- Encerramento de sessão.
- Recuperação de senha por e-mail.
- Redefinição de senha.
- Alteração de senha.
- Atualização de nome e e-mail.
- Adição, alteração e remoção de foto de perfil.
- Exclusão de conta.
- Gerenciamento de identidades sociais.

### Autenticação social

O backend possui suporte à integração com:

- Google.
- Facebook.

A disponibilidade dessas funcionalidades depende da configuração das credenciais, dos endereços de retorno e dos serviços externos.

A implementação contempla mecanismos de validação do fluxo OAuth e vinculação de identidades sociais.

### Exploração de destinos

- Consulta de destinos turísticos.
- Informações sobre pontos turísticos.
- Sugestões de passeios e atividades.
- Informações sobre melhores épocas para viajar.
- Informações sobre hospedagem.
- Informações sobre transporte.
- Consulta de referências financeiras.
- Avaliações de destinos.
- Favoritos de destinos.

### Calculadora de viagens

- Seleção do destino.
- Definição da duração da viagem.
- Definição da quantidade de adultos e crianças.
- Informação das idades das crianças.
- Seleção do estilo de viagem.
- Definição da quantidade de quartos.
- Configuração de hospedagem gratuita.
- Configuração de alimentação inclusa.
- Seleção de passeios.
- Seleção de transfers.
- Consideração de tarifas infantis cadastradas.
- Tratamento de capacidade de veículos.
- Informação do valor das passagens.
- Inclusão de valores personalizados.
- Cálculo de faixas de gastos.
- Identificação de categorias pendentes.
- Apresentação de fontes e avisos.

### Planejamento de viagens

- Criação de planejamentos personalizados.
- Gerenciamento de múltiplos planejamentos.
- Atualização de informações.
- Definição de datas.
- Definição de orçamento.
- Registro de observações.
- Organização por situação da viagem.
- Exclusão de planejamentos.
- Associação de estimativas financeiras.
- Armazenamento de diferentes versões de estimativas.

### Controle financeiro

- Registro de despesas.
- Organização por categorias.
- Atualização de despesas.
- Exclusão de despesas.
- Consulta do total gasto.
- Acompanhamento do orçamento.
- Cálculo de saldo.
- Indicadores de utilização do orçamento.
- Comparação entre estimativas e despesas registradas.

### Comunidade de experiências

- Consulta de experiências compartilhadas.
- Publicação de relatos.
- Registro de avaliações.
- Compartilhamento de gastos declarados.
- Informação sobre duração e período da viagem.
- Informação sobre quantidade de viajantes.
- Organização de informações financeiras.
- Adição de imagens.
- Edição e exclusão de publicações próprias.
- Favoritos de experiências.
- Comentários.
- Denúncias de publicações.
- Pesquisa, filtros e paginação previstos na API.

### Área de dicas

- Consulta de orientações relacionadas a viagens.
- Informações sobre planejamento.
- Informações sobre organização financeira.
- Pesquisa de conteúdos.
- Filtragem por categorias.

### Meu TripInsight

Área personalizada destinada ao acompanhamento das informações do usuário.

- Consulta de indicadores pessoais.
- Acesso aos planejamentos.
- Acompanhamento financeiro.
- Consulta de informações relacionadas às experiências.
- Consulta de favoritos.
- Gerenciamento do perfil.

### Contato

O backend possui uma operação de envio de mensagens de contato por e-mail, condicionada à configuração do serviço SMTP.

> Os recursos descritos correspondem ao escopo desenvolvido e às operações identificadas no código. A validação da integração completa de cada recurso deve ser consultada na documentação de testes.

---

## Destinos contemplados

### Catálogo original

O TripInsight foi desenvolvido inicialmente com nove destinos turísticos brasileiros.

| Destino | Estado | Região |
|---|---|---|
| Gramado | Rio Grande do Sul | Sul |
| Porto de Galinhas | Pernambuco | Nordeste |
| Salvador | Bahia | Nordeste |
| Rio de Janeiro | Rio de Janeiro | Sudeste |
| Foz do Iguaçu | Paraná | Sul |
| Maragogi | Alagoas | Nordeste |
| Lençóis Maranhenses | Maranhão | Nordeste |
| Bonito | Mato Grosso do Sul | Centro-Oeste |
| Campos do Jordão | São Paulo | Sudeste |

### Destinos adicionais da base financeira

A base de preços do backend também contempla:

| Destino | Estado |
|---|---|
| São Paulo | São Paulo |
| Florianópolis | Santa Catarina |
| Fortaleza | Ceará |
| Natal | Rio Grande do Norte |
| Recife e Olinda | Pernambuco |
| Brasília | Distrito Federal |
| Búzios | Rio de Janeiro |
| Manaus | Amazonas |

A base financeira totaliza 17 destinos.

Os oito destinos adicionais possuem hipóteses financeiras preliminares que ainda necessitam de verificação em determinadas categorias.

A presença de um destino na base de preços não significa necessariamente sua disponibilidade em todas as interfaces do catálogo.

---

## Calculadora de viagens

A calculadora de viagens representa um dos principais componentes do TripInsight.

Seu objetivo é auxiliar o usuário na compreensão dos possíveis custos de uma viagem, considerando parâmetros personalizados e referências financeiras cadastradas.

### Categorias financeiras

| Categoria | Finalidade |
|---|---|
| Hospedagem | Custos relacionados à acomodação. |
| Alimentação | Despesas com refeições. |
| Transporte | Deslocamentos locais e transfers. |
| Passeios | Atividades e atrações selecionadas. |
| Passagens | Deslocamento de ida e volta até o destino. |
| Taxas | Cobranças adicionais cadastradas. |
| Outros | Gastos complementares. |

### Estilos de viagem

- Econômico.
- Intermediário.
- Confortável.

### Perfis de viajantes

A calculadora considera configurações como:

- Viajante individual.
- Casal.
- Família.
- Grupo de amigos.
- Adultos acompanhados de crianças.

Os cálculos são realizados de acordo com os parâmetros informados, não apenas com o nome do perfil selecionado.

### Metodologia de cálculo

Os valores são processados considerando suas respectivas unidades de cobrança.

Exemplos:

```text
Hospedagem = Quartos × Noites × Valor por quarto/noite

Alimentação = Viajantes × Dias × Valor diário

Transporte padrão = Viajantes × Dias × Valor diário
```

Quando existem limites mínimo e máximo disponíveis:

```text
Valor de referência = (Valor mínimo + Valor máximo) / 2
```

O valor de referência corresponde ao ponto médio matemático da faixa, e não a uma média estatística de preços de mercado.

### Precisão monetária

A calculadora utiliza:

- Tipo Decimal do Python.
- Arredondamento ROUND_HALF_UP.
- Valores monetários com duas casas decimais.
- Tratamento de informações indisponíveis.
- Validação dos parâmetros recebidos.

### Fluxo da estimativa

```mermaid
flowchart TD
    A["Parâmetros da viagem"] --> B["Validação dos dados"]
    B --> C["Base de preços"]
    C --> D["Calculadora"]
    D --> E["Hospedagem"]
    D --> F["Alimentação"]
    D --> G["Transporte"]
    D --> H["Passeios"]
    D --> I["Passagens"]
    D --> J["Taxas e outros"]
    E --> K["Consolidação dos custos"]
    F --> K
    G --> K
    H --> K
    I --> K
    J --> K
    K --> L{"Informações suficientes?"}
    L -->|Sim| M["Estimativa consolidada"]
    L -->|Não| N["Estimativa parcial ou sem limite máximo"]
    M --> O["Resultado e referências"]
    N --> O
```

### Estimativas parciais

Quando não existem informações suficientes para calcular determinada categoria, o sistema pode classificar a estimativa como parcial.

Nessa situação, são apresentados os valores mínimos conhecidos e os avisos correspondentes.

Quando um serviço possui somente preço inicial, a estimativa também pode permanecer sem limite máximo, mesmo sem categorias pendentes.

A ausência de um valor não significa que o serviço seja gratuito.

### Transparência das informações

Os resultados podem apresentar:

- Valores mínimos.
- Valores máximos, quando disponíveis.
- Valor de referência.
- Categorias pendentes.
- Data de referência dos preços.
- Fontes cadastradas.
- Avisos sobre limitações.
- Indicadores por pessoa e por dia.

> As estimativas possuem caráter informativo. Não representam cotações em tempo real, reservas, garantias de preços ou previsões financeiras exatas.

A metodologia completa está disponível em [Pesquisas e fundamentação](docs/pesquisas.md).

---

## Controle financeiro

O controle financeiro permite acompanhar os gastos associados aos planejamentos de viagem.

### Categorias de despesas

- Hospedagem.
- Alimentação.
- Transporte.
- Passeios.
- Compras.
- Documentação.
- Saúde.
- Outros.

### Indicadores financeiros

```text
Total gasto = Soma das despesas registradas

Saldo = Orçamento planejado - Total gasto
```

Quando o orçamento é positivo:

```text
Percentual utilizado = (Total gasto / Orçamento) × 100
```

O backend também considera um limite de atenção de 80% de utilização do orçamento.

### Comparação financeira

A comparação entre estimativas e despesas registradas permite analisar possíveis diferenças entre o planejamento inicial e os gastos informados.

```text
Diferença = Gasto registrado - Estimativa de referência
```

| Resultado | Interpretação |
|---|---|
| Negativo | Gasto inferior à referência. |
| Zero | Gasto igual à referência. |
| Positivo | Gasto superior à referência. |

A comparação deve considerar estimativas completas e compatíveis com as características da viagem.

### Exemplo demonstrativo

| Informação | Valor |
|---|---:|
| Orçamento planejado | R$ 5.000,00 |
| Estimativa de referência | R$ 4.200,00 |
| Despesas registradas | R$ 3.800,00 |
| Saldo do orçamento | R$ 1.200,00 |
| Percentual utilizado | 76% |
| Diferença em relação à estimativa | -R$ 400,00 |

Os valores acima são fictícios e possuem finalidade exclusivamente demonstrativa.

---

## Pesquisas e fundamentação

A fundamentação do TripInsight está relacionada à investigação de dificuldades no planejamento turístico e financeiro.

As referências financeiras foram organizadas em uma base centralizada, permitindo a utilização de informações de diferentes destinos e categorias.

### Fontes registradas no projeto

Entre as referências cadastradas encontram-se:

- Procon-SP.
- Maro Tecnologia.
- Viaja na Milha.
- Tripvelio.
- Destinos Definitivos.
- Visite Lençóis Maranhenses.
- Ouviram.
- Nomades.
- Páginas de atrações e fornecedores turísticos.

### Características das referências

| Informação | Descrição |
|---|---|
| Moeda | Real brasileiro — BRL |
| Data de referência geral | 09/12/2026 |
| Consultas complementares registradas | 11/12/2026 |
| Situação da base | Preliminar |
| Atualização em tempo real | Não |
| Valores personalizados | Suportados pela calculadora |

As referências, fórmulas, fontes e limitações estão detalhadas em [docs/pesquisas.md](docs/pesquisas.md).

### Distinção entre os dados

O sistema diferencia:

- Referências pesquisadas.
- Tarifas cadastradas.
- Hipóteses de simulação.
- Valores personalizados.
- Despesas registradas.
- Relatos declarados pelos usuários.
- Informações indisponíveis.

Os relatos compartilhados pelos usuários não representam necessariamente despesas verificadas por comprovantes.

A base estática de relatos reais encontra-se vazia na versão analisada.

Não são apresentados resultados estatísticos de pesquisas com participantes sem evidências correspondentes.

---

## Requisitos e regras de negócio

O desenvolvimento do TripInsight considera requisitos funcionais, requisitos não funcionais, regras de negócio e critérios de aceitação.

### Requisitos funcionais

| Grupo | Requisitos |
|---|---|
| Cadastro e autenticação | RF01 a RF08 |
| Gerenciamento de perfil | RF09 a RF13 |
| Destinos turísticos | RF14 a RF21 |
| Planejamento e controle financeiro | RF22 a RF28 |
| Experiências e favoritos | RF29 a RF38 |
| Área de dicas | RF39 a RF41 |
| Indicadores personalizados | RF42 a RF45 |

Os identificadores acima correspondem à documentação de requisitos elaborada para o projeto.

Recursos adicionais identificados na implementação final são detalhados nas documentações específicas da API, segurança, banco de dados e pesquisas.

### Requisitos não funcionais

| Grupo | Requisitos |
|---|---|
| Usabilidade e acessibilidade | RNF01 a RNF06 |
| Segurança e privacidade | RNF07 a RNF14 |
| Persistência e integridade | RNF15 a RNF19 |
| Arquitetura e manutenção | RNF20 a RNF26 |
| Desempenho e confiabilidade | RNF27 a RNF30 |

### Principais regras de negócio

- Cada usuário deve possuir uma identificação individual.
- O e-mail deve ser único quando utilizado para identificação da conta.
- Operações privadas exigem autenticação.
- O acesso aos registros deve respeitar sua titularidade.
- Cada usuário pode criar múltiplos planejamentos.
- Um destino não pode ser favoritado repetidamente pela mesma conta.
- Uma experiência não pode ser favoritada repetidamente pela mesma conta.
- As avaliações devem respeitar a escala de 1 a 5.
- Valores financeiros devem respeitar as validações estabelecidas.
- Tokens de recuperação devem possuir validade limitada.
- Tokens utilizados ou expirados não devem permitir redefinição de senha.
- Estimativas não representam garantias de preços.
- Informações financeiras indisponíveis devem ser identificadas.
- A exclusão de uma conta deve considerar seus registros relacionados.

A especificação detalhada encontra-se em [Requisitos do sistema](docs/requisitos.md).

---

## Tecnologias utilizadas

### Frontend

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estruturação das interfaces. |
| CSS3 | Estilização, responsividade e animações. |
| JavaScript | Interatividade e integração com o backend. |
| Fetch API | Comunicação por requisições HTTP. |

### Backend

| Tecnologia | Aplicação |
|---|---|
| Python | Desenvolvimento das regras de negócio. |
| FastAPI | Implementação da API REST. |
| SQLAlchemy | Mapeamento objeto-relacional e persistência. |
| Pydantic | Validação e estruturação de dados. |
| Uvicorn | Execução da aplicação ASGI. |
| pwdlib | Gerenciamento de hashes de senhas. |
| Argon2id | Proteção das credenciais. |
| Pillow | Validação e processamento de imagens. |
| HTTPX | Comunicação com serviços externos. |
| Decimal | Processamento de valores monetários. |

### Banco de dados

| Tecnologia | Aplicação |
|---|---|
| SQLite | Banco de dados relacional para execução local. |
| MySQL | Alternativa mediante configuração compatível. |
| PyMySQL | Driver de conexão com MySQL. |

### Protocolos e integrações

| Tecnologia ou protocolo | Aplicação |
|---|---|
| HTTP | Comunicação entre cliente e servidor. |
| HTTPS | Comunicação protegida em produção. |
| JSON | Representação de dados estruturados. |
| Multipart Form Data | Envio de formulários e imagens. |
| SMTP | Envio de e-mails. |
| OAuth 2.0 | Integração com provedores de autenticação social. |
| OpenID Connect | Validação de identidade no fluxo Google. |
| Cookies | Gerenciamento de sessões. |
| CSRF Token | Proteção de operações autenticadas. |
| CORS | Controle das origens autorizadas. |

### Ferramentas de desenvolvimento

- Visual Studio Code.
- Git.
- GitHub.
- Swagger UI.
- ReDoc.
- Live Server.
- Mermaid.

---

## Arquitetura do sistema

O TripInsight utiliza uma arquitetura cliente-servidor organizada em camadas.

A separação das responsabilidades facilita a manutenção, a organização do código e a evolução das funcionalidades.

### Visão geral

```mermaid
flowchart TD
    U["Usuário"] --> F["Frontend"]
    F --> JS["JavaScript e Fetch API"]
    JS <-->|"HTTP / JSON / Multipart"| API["FastAPI"]

    API --> V["Validação Pydantic"]
    V --> R["Regras de negócio"]

    R --> SEG["Segurança e sessões"]
    R --> CALC["Calculadora de viagens"]
    R --> ORM["SQLAlchemy"]
    R --> MAIL["Serviço SMTP"]
    R --> AUTH["Autenticação social"]
    R --> IMG["Processamento de imagens"]

    CALC --> PRECO["Base de preços"]
    ORM <--> DB[("Banco de dados relacional")]

    AUTH --> GOOGLE["Google"]
    AUTH --> FACEBOOK["Facebook"]

    IMG --> UPLOADS["Armazenamento de imagens"]
```

### Camada de apresentação

Responsável por:

- Interface visual.
- Interação com o usuário.
- Formulários.
- Animações.
- Apresentação de resultados.
- Comunicação com a API.

### Camada de aplicação

Responsável por:

- Recebimento de requisições.
- Validação dos dados.
- Regras de negócio.
- Autenticação.
- Autorização.
- Processamento financeiro.
- Integrações externas.
- Tratamento de erros.

### Camada de persistência

Responsável por:

- Armazenamento de informações.
- Consulta de registros.
- Atualização de dados.
- Exclusão de registros.
- Relacionamentos.
- Restrições de integridade.

### Comunicação entre as camadas

Exemplo simplificado da criação de um planejamento:

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API FastAPI
    participant S as Segurança
    participant B as Banco de dados

    U->>F: Preenche o planejamento
    F->>A: Envia os dados
    A->>S: Verifica sessão e autorização
    S-->>A: Acesso autorizado
    A->>A: Valida os parâmetros
    A->>B: Armazena o planejamento
    B-->>A: Retorna o registro
    A-->>F: Resposta da operação
    F-->>U: Exibe o planejamento criado
```

A documentação completa encontra-se em [Arquitetura do sistema](docs/arquitetura.md).

---

## Banco de dados

O TripInsight utiliza uma estrutura relacional implementada com SQLAlchemy.

A modelagem contempla informações relacionadas aos usuários, experiências, planejamentos, despesas, estimativas e mecanismos de segurança.

### Entidades

| Tabela | Responsabilidade |
|---|---|
| usuarios | Informações das contas. |
| experiencias | Relatos compartilhados. |
| favoritos | Experiências favoritas. |
| favoritos_destinos | Destinos favoritos. |
| avaliacoes_destinos | Avaliações dos destinos. |
| comentarios | Comentários das experiências. |
| controle_financeiro | Estrutura financeira legada. |
| planejamentos_viagem | Planejamentos dos usuários. |
| despesas_viagem | Despesas dos planejamentos. |
| estimativas_viagem | Estimativas financeiras versionadas. |
| recuperacao_senhas | Tokens de recuperação de senha. |
| sessoes_usuarios | Sessões de autenticação. |
| identidades_sociais | Identidades vinculadas a provedores externos. |
| estados_oauth | Estados temporários dos fluxos OAuth. |
| tentativas_seguranca | Controle de tentativas e bloqueios. |
| denuncias_experiencias | Denúncias de publicações. |

### Diagrama entidade-relacionamento simplificado

```mermaid
erDiagram
    USUARIOS ||--o{ EXPERIENCIAS : publica
    USUARIOS ||--o{ FAVORITOS : possui
    EXPERIENCIAS ||--o{ FAVORITOS : recebe

    USUARIOS ||--o{ FAVORITOS_DESTINOS : possui
    USUARIOS ||--o{ AVALIACOES_DESTINOS : realiza

    USUARIOS ||--o{ COMENTARIOS : escreve
    EXPERIENCIAS ||--o{ COMENTARIOS : recebe

    USUARIOS ||--o{ CONTROLE_FINANCEIRO : possui
    USUARIOS ||--o{ PLANEJAMENTOS_VIAGEM : cria

    PLANEJAMENTOS_VIAGEM ||--o{ DESPESAS_VIAGEM : registra
    PLANEJAMENTOS_VIAGEM ||--o{ ESTIMATIVAS_VIAGEM : possui

    USUARIOS ||--o{ RECUPERACAO_SENHAS : solicita
    USUARIOS ||--o{ SESSOES_USUARIOS : possui
    USUARIOS ||--o{ IDENTIDADES_SOCIAIS : vincula
    USUARIOS o|--o{ ESTADOS_OAUTH : associa

    USUARIOS ||--o{ DENUNCIAS_EXPERIENCIAS : registra
    EXPERIENCIAS ||--o{ DENUNCIAS_EXPERIENCIAS : recebe
```

A tabela `tentativas_seguranca` possui finalidade independente de controle de segurança e não necessita de relacionamento direto com as demais entidades nesse diagrama.

Os destinos são identificados por slugs e referências cadastradas no código, não por uma tabela relacional exclusiva de destinos.

### Integridade dos dados

A modelagem utiliza mecanismos como:

- Chaves primárias.
- Chaves estrangeiras.
- Restrições de unicidade.
- Restrições de validação.
- Relacionamentos entre entidades.
- Campos monetários.
- Registro de datas.
- Exclusão em cascata nos relacionamentos aplicáveis.

O DER completo, os atributos e o dicionário de dados estão disponíveis em [Banco de dados](docs/banco-de-dados.md).

---

## Estrutura do projeto

Organização resumida dos principais arquivos:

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
│   ├── precos_destinos.py
│   ├── calculadora_viagem.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── cadastro.html
│   ├── perfil.html
│   ├── dashboard.html
│   ├── destinos.html
│   ├── destino-detalhe.html
│   ├── experiencias.html
│   └── dicas.html
│
├── docs/
│   ├── requisitos.md
│   ├── arquitetura.md
│   ├── banco-de-dados.md
│   ├── api.md
│   ├── seguranca.md
│   ├── testes.md
│   ├── implantacao.md
│   ├── manual-usuario.md
│   ├── gestao-projeto.md
│   └── pesquisas.md
│
├── .gitignore
└── README.md
```

A estrutura representa os principais componentes documentados, não uma listagem exaustiva de todos os arquivos do repositório.

### Responsabilidades dos arquivos do backend

| Arquivo | Responsabilidade |
|---|---|
| main.py | Rotas, integração dos serviços e operações da API. |
| database.py | Configuração da conexão com o banco de dados. |
| models.py | Modelagem das entidades relacionais. |
| schemas.py | Validação e estruturação dos dados. |
| seguranca.py | Sessões, autenticação, autorização e mecanismos de proteção. |
| auth_social.py | Integrações de autenticação social. |
| precos_destinos.py | Base centralizada de referências financeiras. |
| calculadora_viagem.py | Processamento das estimativas de viagem. |
| requirements.txt | Dependências do backend. |

---

## Instalação e execução

### 1. Pré-requisitos

- Python em versão compatível com as dependências.
- Git.
- Navegador atualizado.
- Visual Studio Code, recomendado.
- Live Server, caso seja utilizada a execução separada do frontend.
- MySQL Server, somente quando escolhido esse banco de dados.

### 2. Clonar o repositório

```bash
git clone https://github.com/Barbarazotto/prototipoTCC.git
```

Acesse a pasta do projeto:

```bash
cd prototipoTCC
```

### 3. Configurar o ambiente virtual

Acesse a pasta do backend:

```bash
cd backend
```

Crie o ambiente virtual:

```bash
python -m venv .venv
```

#### Windows — Prompt de Comando

```bat
.venv\Scripts\activate.bat
```

#### Windows — PowerShell

```powershell
.\.venv\Scripts\Activate.ps1
```

#### Windows — Git Bash

```bash
source .venv/Scripts/activate
```

#### Linux ou macOS

```bash
source .venv/bin/activate
```

### 4. Instalar as dependências

```bash
python -m pip install -r requirements.txt
```

O arquivo `requirements.txt` reúne as dependências necessárias para a execução do backend.

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `backend`.

Exemplo para execução local utilizando o servidor integrado:

```env
TRIPINSIGHT_ENV=development

DATABASE_URL=sqlite:///./tripinsight.db

FRONTEND_URL=http://127.0.0.1:8000/frontend

CORS_ORIGINS=http://127.0.0.1:8000,http://127.0.0.1:5500

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu_email@gmail.com
SMTP_PASSWORD=sua_senha_de_aplicativo
EMAIL_FROM=seu_email@gmail.com
```

Os valores apresentados são exemplos de configuração.

As credenciais SMTP devem ser substituídas pelas informações autorizadas pelo provedor de e-mail.

A autenticação social exige configurações adicionais específicas para cada provedor.

> Nunca publique o arquivo `.env`, senhas, tokens ou credenciais reais no GitHub.

### 6. Configurar o banco de dados

#### SQLite

Para execução local:

```env
DATABASE_URL=sqlite:///./tripinsight.db
```

O SQLite não exige a instalação de um servidor de banco de dados separado.

O backend possui procedimentos de inicialização e migração da estrutura de dados.

#### MySQL

Como alternativa, crie um banco de dados:

```sql
CREATE DATABASE tripinsight
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Configure a URL de conexão:

```env
DATABASE_URL=mysql+pymysql://USUARIO:SENHA@localhost/tripinsight
```

O servidor MySQL deve estar em execução, com as permissões e dependências necessárias.

A compatibilidade do ambiente escolhido deve ser validada antes da implantação.

### 7. Executar o backend

Dentro da pasta `backend`, execute:

```bash
python -m uvicorn main:app --reload
```

Endereços locais:

| Serviço | Endereço |
|---|---|
| API | http://127.0.0.1:8000 |
| Swagger UI | http://127.0.0.1:8000/docs |
| ReDoc | http://127.0.0.1:8000/redoc |

O parâmetro `--reload` é destinado ao desenvolvimento.

Para interromper a execução:

```text
CTRL + C
```

### 8. Executar o frontend

#### Opção A — Servidor integrado

A implementação do backend possui suporte ao fornecimento dos arquivos estáticos do frontend.

Com o servidor em execução, acesse:

```text
http://127.0.0.1:8000/frontend/index.html
```

Página de autenticação:

```text
http://127.0.0.1:8000/frontend/login.html
```

Essa opção reduz problemas relacionados à utilização de origens diferentes para frontend e backend.

A disponibilidade dos arquivos depende da estrutura correta das pastas do projeto.

#### Opção B — Live Server

1. Abra o projeto no Visual Studio Code.
2. Localize o arquivo `frontend/index.html`.
3. Clique com o botão direito.
4. Selecione **Open with Live Server**.
5. Mantenha o backend em execução.

Endereço habitual:

```text
http://127.0.0.1:5500/frontend/index.html
```

Nesse caso, ajuste a configuração do frontend:

```env
FRONTEND_URL=http://127.0.0.1:5500/frontend
```

Mantenha a origem correspondente entre as origens autorizadas.

Utilize o mesmo hostname durante a execução, evitando alternar entre `localhost` e `127.0.0.1`, especialmente durante a autenticação.

O Live Server deve ser utilizado somente em ambiente local de desenvolvimento. Não exponha o diretório completo do projeto, arquivos privados ou credenciais por meio de servidores estáticos públicos.

### 9. Configurar recuperação de senha

O envio de e-mails depende da configuração correta do serviço SMTP.

São necessárias informações como:

- Servidor SMTP.
- Porta de comunicação.
- Usuário autorizado.
- Credencial do serviço.
- Endereço remetente.
- Endereço correto do frontend.

### 10. Configurar autenticação social

A autenticação por Google e Facebook depende de:

- Cadastro da aplicação nos respectivos provedores.
- Credenciais autorizadas.
- Configuração dos endereços de retorno.
- Variáveis de ambiente correspondentes.
- Compatibilidade com o domínio utilizado.

As credenciais devem permanecer exclusivamente no ambiente do servidor.

### 11. Verificar a instalação

Após iniciar o sistema, recomenda-se verificar:

- A abertura da página inicial.
- A comunicação com a API.
- A conexão com o banco de dados.
- O cadastro de uma conta de teste.
- A autenticação.
- O acesso ao perfil.
- A criação de um planejamento.
- A persistência das informações.

Para instruções adicionais, consulte [Instalação e implantação](docs/implantacao.md).

---

## Documentação da API

A API do TripInsight foi desenvolvida utilizando FastAPI e segue uma organização baseada em recursos e métodos HTTP.

A versão analisada possui 68 operações HTTP.

### Métodos utilizados

| Método | Finalidade |
|---|---|
| GET | Consultar informações. |
| POST | Criar registros ou solicitar operações. |
| PUT | Atualizar informações. |
| DELETE | Excluir registros ou associações. |

### Autenticação e usuários

| Método | Endpoint | Finalidade |
|---|---|---|
| POST | `/usuarios` | Cadastro. |
| POST | `/login` | Autenticação. |
| GET | `/auth/me` | Consulta da sessão atual. |
| POST | `/logout` | Encerramento da sessão. |
| PUT | `/auth/senha` | Alteração de senha. |
| DELETE | `/auth/conta` | Exclusão de conta. |
| POST | `/recuperar-senha` | Solicitação de recuperação. |
| POST | `/redefinir-senha` | Redefinição de senha. |
| GET | `/auth/sociais/status` | Consulta dos provedores sociais. |
| GET | `/auth/identidades` | Consulta das identidades vinculadas. |

### Perfil e indicadores

| Método | Endpoint | Finalidade |
|---|---|---|
| PUT | `/usuarios/{usuario_id}` | Atualização do perfil. |
| POST | `/usuarios/{usuario_id}/foto` | Envio de foto. |
| DELETE | `/usuarios/{usuario_id}/foto` | Remoção de foto. |
| GET | `/usuarios/{usuario_id}/dashboard` | Indicadores pessoais. |

### Planejamento de viagens

| Método | Endpoint |
|---|---|
| GET | `/usuarios/{usuario_id}/planejamentos` |
| POST | `/usuarios/{usuario_id}/planejamentos` |
| GET | `/usuarios/{usuario_id}/planejamentos/resumo` |
| POST | `/usuarios/{usuario_id}/planejamentos/importar` |
| GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}` |
| PUT | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}` |
| DELETE | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}` |

O backend também mantém operações relacionadas à estrutura legada de viagens.

### Controle financeiro

| Método | Endpoint |
|---|---|
| GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas` |
| POST | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas` |
| PUT | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas/{despesa_id}` |
| DELETE | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/despesas/{despesa_id}` |
| GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/financeiro` |

### Estimativas financeiras

| Método | Endpoint |
|---|---|
| GET | `/destinos/precos` |
| GET | `/destinos/{destino_slug}/precos` |
| POST | `/estimativas/calcular` |
| POST | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/estimativas/calcular` |
| POST | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/estimativas` |
| GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/estimativas` |
| GET | `/usuarios/{usuario_id}/planejamentos/{planejamento_id}/comparacao-financeira` |

### Experiências

| Método | Endpoint |
|---|---|
| GET | `/experiencias` |
| GET | `/experiencias/comunidade` |
| GET | `/usuarios/{usuario_id}/experiencias` |
| POST | `/usuarios/{usuario_id}/experiencias` |
| GET | `/experiencias/{experiencia_id}` |
| PUT | `/experiencias/{experiencia_id}` |
| DELETE | `/experiencias/{experiencia_id}` |
| POST | `/experiencias/{experiencia_id}/foto` |
| DELETE | `/experiencias/{experiencia_id}/foto` |
| POST | `/experiencias/{experiencia_id}/denuncias` |

### Favoritos

| Método | Endpoint |
|---|---|
| GET | `/usuarios/{usuario_id}/favoritos` |
| POST | `/usuarios/{usuario_id}/favoritos` |
| DELETE | `/usuarios/{usuario_id}/favoritos/{experiencia_id}` |
| GET | `/usuarios/{usuario_id}/favoritos-destinos` |
| POST | `/usuarios/{usuario_id}/favoritos-destinos` |
| DELETE | `/usuarios/{usuario_id}/favoritos-destinos/{destino_slug}` |

### Avaliações e comentários

| Método | Endpoint |
|---|---|
| GET | `/destinos/{destino_slug}/avaliacoes` |
| GET | `/usuarios/{usuario_id}/avaliacoes-destinos` |
| POST | `/usuarios/{usuario_id}/avaliacoes-destinos` |
| PUT | `/usuarios/{usuario_id}/avaliacoes-destinos/{avaliacao_id}` |
| DELETE | `/usuarios/{usuario_id}/avaliacoes-destinos/{avaliacao_id}` |
| GET | `/experiencias/{experiencia_id}/comentarios` |
| POST | `/experiencias/{experiencia_id}/comentarios/{usuario_id}` |
| DELETE | `/comentarios/{comentario_id}` |

As tabelas apresentam uma seleção das principais operações.

O catálogo completo está disponível em [Documentação da API](docs/api.md).

### Códigos HTTP

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso. |
| 201 | Registro criado. |
| 400 | Requisição inválida. |
| 401 | Autenticação necessária ou inválida. |
| 403 | Acesso não autorizado. |
| 404 | Recurso não encontrado. |
| 409 | Conflito de informações. |
| 413 | Requisição acima do limite permitido. |
| 422 | Erro de validação. |
| 429 | Limite de tentativas excedido. |
| 500 | Erro interno do servidor. |
| 503 | Serviço indisponível. |

A utilização de cada código depende da operação e das condições implementadas.

### Documentação interativa

Em ambiente de desenvolvimento:

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc
- OpenAPI: http://127.0.0.1:8000/openapi.json

Na configuração de produção analisada, essas interfaces são desabilitadas.

---

## Segurança e privacidade

A segurança da informação é considerada no desenvolvimento do TripInsight, especialmente no tratamento de credenciais, informações pessoais e operações privadas.

### Mecanismos identificados na implementação

| Mecanismo | Finalidade |
|---|---|
| Argon2id | Proteção das senhas por hash. |
| Sessões persistentes | Gerenciamento da autenticação. |
| Cookies HttpOnly | Redução da exposição do token de sessão ao JavaScript. |
| Cookies Secure em produção | Restrição do envio a conexões protegidas. |
| SameSite | Controle do envio de cookies entre sites. |
| CSRF Token | Proteção de operações autenticadas. |
| Autorização no backend | Controle de acesso aos registros. |
| Rate limiting | Limitação de tentativas em operações sensíveis. |
| CORS | Controle das origens autorizadas. |
| Pydantic | Validação dos dados recebidos. |
| Tokens temporários | Recuperação de senha. |
| OAuth State | Proteção do fluxo de autenticação social. |
| Nonce e PKCE | Proteções adicionais no fluxo Google. |
| Validação de imagens | Controle dos arquivos enviados. |
| Cabeçalhos de segurança | Redução de riscos no navegador. |
| Variáveis de ambiente | Separação das credenciais do código-fonte. |
| Logs de segurança | Registro de eventos relevantes. |

### Autenticação por sessão

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API
    participant B as Banco de dados

    U->>F: Informa credenciais
    F->>A: Solicita autenticação
    A->>B: Consulta a conta
    B-->>A: Retorna informações
    A->>A: Verifica o hash da senha
    A->>B: Registra a sessão
    A-->>F: Cookies e informações da sessão
    F-->>U: Acesso autenticado
```

### Recuperação de senha

O mecanismo de recuperação contempla:

- Geração de token aleatório.
- Armazenamento do hash do token.
- Validade de 15 minutos.
- Invalidação de solicitações anteriores.
- Envio do link por e-mail.
- Verificação de validade e utilização.
- Redefinição da senha.
- Revogação das sessões após a redefinição.

### Proteção contra acesso indevido

As operações privadas utilizam verificações de autenticação e autorização no backend.

A aplicação não deve confiar exclusivamente nos identificadores enviados pelo frontend.

A titularidade dos registros é considerada nas operações relacionadas às contas, planejamentos e demais informações privadas.

### Proteção de dados pessoais — LGPD

O desenvolvimento considera princípios relacionados à Lei Geral de Proteção de Dados Pessoais, Lei nº 13.709/2018.

Entre os princípios considerados estão:

- Finalidade.
- Necessidade.
- Transparência.
- Segurança.
- Prevenção.
- Responsabilização.

A implementação contempla mecanismos relacionados à atualização e exclusão de informações da conta.

Entretanto, a conformidade integral com a LGPD depende de avaliação adicional dos processos de tratamento, consentimento, retenção e exclusão de dados.

A existência de campos de consentimento no banco de dados não comprova, isoladamente, a manifestação livre e informada do titular.

### Limitações

Os mecanismos identificados no código não representam uma auditoria independente de segurança.

A configuração do ambiente de produção, a validação das integrações e a realização de testes de segurança continuam sendo necessárias.

Mais informações em [Segurança e LGPD](docs/seguranca.md).

---

## Qualidade e testes

Durante o desenvolvimento foram realizados testes funcionais, verificações de interface, testes de integração e consultas às operações da API.

### Categorias de testes

| Categoria | Objetivo |
|---|---|
| Funcionais | Verificar o comportamento das funcionalidades. |
| Integração | Verificar a comunicação entre as camadas. |
| API | Validar requisições e respostas. |
| Persistência | Verificar o armazenamento dos dados. |
| Interface | Avaliar a interação com o usuário. |
| Responsividade | Verificar diferentes dimensões de tela. |
| Regressão | Identificar impactos de alterações. |
| Segurança | Avaliar os mecanismos de proteção. |

### Resultados históricos documentados

| Módulo | Cenários previstos | Aprovações registradas |
|---|---:|---:|
| Perfil de usuário | 24 | 23 |
| Favoritos de destinos — API | 11 | 11 |
| Favoritos de destinos — Frontend | 14 | 14 |
| Favoritos de experiências — Frontend | 15 | 4 |
| Total | 64 | 52 |

### Indicadores históricos

```text
Cenários considerados: 64

Aprovações registradas: 52

Cenários sem confirmação individual: 12

Percentual de aprovações registradas: 81,25%
```

Esse percentual representa exclusivamente os quatro conjuntos históricos apresentados.

Não representa a cobertura total de testes do TripInsight, nem a taxa de aprovação de toda a versão final.

Os resultados foram registrados durante diferentes etapas do desenvolvimento e podem corresponder a versões anteriores de determinados módulos.

### Ferramentas utilizadas

- Swagger UI.
- Navegador.
- Ferramentas de desenvolvimento do navegador.
- Inspeção das respostas HTTP.
- Verificações de persistência.
- Testes manuais de interface.

### Evidências e validação

A documentação diferencia:

- Testes com aprovação registrada.
- Testes sem confirmação individual.
- Cenários recomendados.
- Validações ainda necessárias.
- Resultados históricos.
- Alterações posteriores à execução dos testes.

A aprovação de uma funcionalidade deve estar associada a um resultado efetivamente verificado.

Os resultados e procedimentos encontram-se em [Documentação de testes](docs/testes.md).

---

## Gestão do projeto

O desenvolvimento do TripInsight foi organizado de maneira incremental e iterativa.

Essa abordagem permitiu implementar funcionalidades, identificar problemas, realizar ajustes e integrar novos componentes ao longo do projeto.

### Etapas de desenvolvimento

```mermaid
flowchart LR
    A["Pesquisa"] --> B["Requisitos"]
    B --> C["Prototipação"]
    C --> D["Desenvolvimento"]
    D --> E["Integração"]
    E --> F["Testes"]
    F --> G{"Ajustes necessários?"}
    G -->|Sim| D
    G -->|Não| H["Documentação"]
    H --> I["Entrega"]
```

### Organização das atividades

O gerenciamento do projeto contempla:

- Levantamento de necessidades.
- Definição de funcionalidades.
- Organização de requisitos.
- Priorização de atividades.
- Implementação incremental.
- Identificação de pendências.
- Correção de problemas.
- Integração entre módulos.
- Registro de testes.
- Elaboração da documentação.

A documentação de gestão apresenta uma organização retrospectiva das atividades, inspirada em práticas ágeis, sem afirmar a utilização integral de uma metodologia formal Scrum.

### Controle de versão

O Git e o GitHub foram utilizados como ferramentas de controle de versão e armazenamento do código-fonte.

Repositório oficial:

https://github.com/Barbarazotto/prototipoTCC

O histórico de commits permite consultar as alterações registradas no repositório.

### Gerenciamento de dependências

As dependências do backend são organizadas no arquivo:

```text
backend/requirements.txt
```

A utilização de um ambiente virtual permite isolar as bibliotecas do projeto.

### Artefatos de engenharia de software

- Especificação de requisitos.
- Regras de negócio.
- Casos de uso.
- Critérios de aceitação.
- Diagramas de arquitetura.
- Diagramas de sequência.
- Diagramas entidade-relacionamento.
- Dicionário de dados.
- Documentação da API.
- Documentação de segurança.
- Registro de testes.
- Manual de implantação.
- Manual do usuário.
- Documentação de gestão.
- Pesquisas e fundamentação.

Mais informações em [Gestão e desenvolvimento do projeto](docs/gestao-projeto.md).

---

## Implantação

O TripInsight possui uma estrutura que permite a execução local e a preparação de um ambiente de produção.

### Ambiente local

| Componente | Endereço |
|---|---|
| Frontend integrado | http://127.0.0.1:8000/frontend/index.html |
| Frontend com Live Server | http://127.0.0.1:5500/frontend/index.html |
| Backend | http://127.0.0.1:8000 |
| Swagger UI | http://127.0.0.1:8000/docs |
| ReDoc | http://127.0.0.1:8000/redoc |

### Ambiente de produção

| Informação | Situação |
|---|---|
| Endereço público | A confirmar |
| Provedor de hospedagem | A confirmar |
| Banco de dados de produção | A confirmar |
| Data de publicação | A confirmar |

A execução local não representa, isoladamente, uma implantação pública.

### Requisitos para produção

- Configuração do ambiente de produção.
- Disponibilidade do frontend e backend.
- Banco de dados persistente.
- Comunicação por HTTPS.
- Configuração de origens autorizadas.
- Proteção das credenciais.
- Configuração segura dos cookies.
- Configuração dos serviços SMTP e OAuth.
- Persistência dos arquivos enviados.
- Rotinas de backup.
- Monitoramento de erros.
- Validação das funcionalidades após a publicação.

A configuração de produção utiliza:

```env
TRIPINSIGHT_ENV=production
```

As demais variáveis devem ser ajustadas conforme o ambiente escolhido.

O procedimento completo está disponível em [Manual de instalação e implantação](docs/implantacao.md).

---

## Documentação complementar

A documentação técnica está organizada na pasta `docs`.

Os documentos apresentam diferentes aspectos do desenvolvimento, funcionamento e manutenção do TripInsight.

| Documento | Conteúdo | Acesso |
|---|---|---|
| Requisitos do sistema | Requisitos funcionais, não funcionais, regras de negócio, casos de uso e critérios de aceitação. | [Consultar](docs/requisitos.md) |
| Arquitetura | Camadas, componentes, diagramas, protocolos e decisões arquiteturais. | [Consultar](docs/arquitetura.md) |
| Banco de dados | Entidades, atributos, relacionamentos, restrições e DER. | [Consultar](docs/banco-de-dados.md) |
| API | Endpoints, métodos HTTP, parâmetros, respostas e integrações. | [Consultar](docs/api.md) |
| Segurança e LGPD | Autenticação, autorização, sessões, proteção de dados e riscos. | [Consultar](docs/seguranca.md) |
| Testes | Cenários, resultados históricos, evidências e validações recomendadas. | [Consultar](docs/testes.md) |
| Implantação | Instalação, configuração, execução e preparação para produção. | [Consultar](docs/implantacao.md) |
| Manual do usuário | Orientações de utilização das funcionalidades. | [Consultar](docs/manual-usuario.md) |
| Gestão do projeto | Organização, cronograma, backlog, riscos e metodologia. | [Consultar](docs/gestao-projeto.md) |
| Pesquisas | Fundamentação, fontes financeiras, fórmulas e metodologia de estimativas. | [Consultar](docs/pesquisas.md) |

### Organização da documentação

```mermaid
flowchart TD
    A["README.md"] --> B["Requisitos"]
    A --> C["Arquitetura"]
    A --> D["Banco de dados"]
    A --> E["API"]
    A --> F["Segurança"]
    A --> G["Testes"]
    A --> H["Implantação"]
    A --> I["Manual do usuário"]
    A --> J["Gestão do projeto"]
    A --> K["Pesquisas"]
```

### Orientação de leitura

| Público | Documentações recomendadas |
|---|---|
| Usuários | README e manual do usuário. |
| Desenvolvedores | Arquitetura, API e banco de dados. |
| Avaliadores | Requisitos, testes, gestão e pesquisas. |
| Responsáveis pela implantação | Implantação e segurança. |
| Responsáveis pela manutenção | Arquitetura, API, banco de dados e testes. |

---

## Limitações e possibilidades de evolução

### Limitações identificadas

- Referências financeiras sujeitas a alterações.
- Ausência de cotação automática de passagens.
- Base de preços preliminar.
- Hipóteses financeiras ainda não verificadas em determinados destinos.
- Dependência de serviços externos para SMTP e OAuth.
- Necessidade de confirmação de determinadas integrações visuais.
- Necessidade de ampliação dos testes automatizados.
- Necessidade de validação completa da versão final.
- Ausência de auditoria independente de segurança.
- Implantação pública ainda não confirmada nesta documentação.

### Possibilidades de evolução

- Ampliação do catálogo de destinos.
- Atualização periódica das referências financeiras.
- Integração com fornecedores turísticos.
- Cotação automatizada de passagens.
- Ampliação das informações de sazonalidade.
- Melhoria das referências de tarifas infantis.
- Ampliação dos testes automatizados.
- Monitoramento da aplicação.
- Pesquisa de satisfação com usuários.
- Avaliação estatística da precisão das estimativas.
- Aprimoramento contínuo da acessibilidade.
- Ampliação dos mecanismos de moderação.

As possibilidades de evolução representam sugestões futuras, não funcionalidades necessariamente concluídas.

---

## Referências técnicas

### Desenvolvimento

- [Python](https://docs.python.org/3/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [Pydantic](https://docs.pydantic.dev/)
- [Uvicorn](https://www.uvicorn.org/)
- [MDN Web Docs](https://developer.mozilla.org/pt-BR/)
- [Pillow](https://pillow.readthedocs.io/)
- [HTTPX](https://www.python-httpx.org/)

### Banco de dados

- [SQLite](https://www.sqlite.org/docs.html)
- [MySQL](https://dev.mysql.com/doc/)

### Segurança

- [OWASP](https://owasp.org/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [Google Identity](https://developers.google.com/identity)
- [Meta for Developers](https://developers.facebook.com/)
- [Lei Geral de Proteção de Dados Pessoais](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)

### Processamento financeiro

- [Python Decimal](https://docs.python.org/3/library/decimal.html)
- [Python Math](https://docs.python.org/3/library/math.html)

### Versionamento e documentação

- [Git](https://git-scm.com/doc)
- [GitHub Documentation](https://docs.github.com/)
- [Mermaid](https://mermaid.js.org/)

As referências específicas de turismo e estimativas financeiras estão disponíveis em [Pesquisas e fundamentação](docs/pesquisas.md).

---

## Equipe de desenvolvimento

Projeto desenvolvido como Trabalho de Conclusão de Curso do curso Técnico em Desenvolvimento de Sistemas.

| Integrantes |
|---|
| Bárbara Santana |
| Bruna Luise |
| Bruna Veloso |

**Instituição:** SENAI

**Curso:** Técnico em Desenvolvimento de Sistemas

**Ano:** 2026

**Projeto:** TripInsight

**Repositório oficial:**

[github.com/Barbarazotto/prototipoTCC](https://github.com/Barbarazotto/prototipoTCC)

---

## Considerações finais

O TripInsight representa a aplicação prática dos conhecimentos adquiridos durante o curso Técnico em Desenvolvimento de Sistemas.

O projeto integra desenvolvimento web, programação backend, modelagem de dados, APIs, processamento financeiro, segurança da informação, testes, documentação e controle de versão.

A proposta busca proporcionar uma experiência de planejamento de viagens mais organizada, acessível e informada, reunindo ferramentas que auxiliam o usuário desde a escolha do destino até o acompanhamento financeiro e o compartilhamento de experiências.

Seu desenvolvimento também proporcionou experiências relacionadas à resolução de problemas, organização de atividades, integração de tecnologias, trabalho em equipe e evolução contínua de uma aplicação de software.

O TripInsight demonstra como a tecnologia pode ser utilizada para transformar informações em ferramentas de apoio à tomada de decisões.

---

## Histórico da documentação

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Estruturação da documentação principal. |
| 2.0 | 14/12/2026 | Atualização da arquitetura, funcionalidades, API, modelagem, segurança, metodologia financeira e documentação complementar. |

---

<div align="center">

# ✈️ TripInsight

### Planeje com inteligência. Viaje com confiança.

**Mais do que escolher um destino, é saber como chegar até ele.**

Desenvolvido por Bárbara Santana, Bruna Luise e Bruna Veloso.

**SENAI — Desenvolvimento de Sistemas | 2026**

</div>
