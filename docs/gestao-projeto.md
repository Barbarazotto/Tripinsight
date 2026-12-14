
# Gestão e Desenvolvimento do Projeto — TripInsight

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Gestão e Desenvolvimento do Projeto |
| Identificação | GDP-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |
| Categoria | Trabalho de Conclusão de Curso |

---

## 2. Introdução

O desenvolvimento do TripInsight envolveu diferentes etapas de planejamento, pesquisa, levantamento de requisitos, desenvolvimento, integração, testes e documentação.

A gestão do projeto teve como objetivo organizar as atividades necessárias para transformar uma proposta inicial em uma aplicação web funcional.

Durante o desenvolvimento, foram realizadas melhorias progressivas, correções de problemas, revisões de funcionalidades e adaptações conforme as necessidades identificadas.

Este documento apresenta a organização do projeto, as práticas de desenvolvimento, o gerenciamento de atividades, os riscos identificados e os procedimentos utilizados para acompanhar a evolução do sistema.

---

## 3. Objetivos da gestão do projeto

- Organizar as atividades de desenvolvimento.
- Definir prioridades.
- Identificar os requisitos do sistema.
- Acompanhar a evolução das funcionalidades.
- Gerenciar problemas e pendências.
- Reduzir riscos técnicos.
- Facilitar a colaboração entre os integrantes.
- Preservar o histórico do desenvolvimento.
- Garantir a integração entre os componentes.
- Documentar as decisões técnicas.
- Preparar o sistema para apresentação e avaliação.

---

## 4. Contextualização do projeto

O TripInsight surgiu a partir da identificação de dificuldades relacionadas ao planejamento de viagens.

Entre os problemas considerados estão:

- Dificuldade para prever gastos.
- Falta de centralização das informações.
- Diferenças entre preços estimados e gastos efetivos.
- Dificuldade para encontrar experiências de outros viajantes.
- Necessidade de utilizar diferentes ferramentas para organizar uma viagem.
- Falta de acompanhamento financeiro durante o planejamento.

A proposta do projeto consiste em reunir informações turísticas, ferramentas financeiras e experiências compartilhadas em uma única plataforma.

---

## 5. Proposta de valor

O TripInsight busca proporcionar maior conforto, autonomia e organização aos usuários durante o planejamento de viagens.

A proposta de valor está fundamentada em quatro pilares:

| Pilar | Descrição |
|---|---|
| Informação | Disponibilização de informações sobre destinos |
| Planejamento | Organização das etapas de uma viagem |
| Controle financeiro | Estimativas e acompanhamento de despesas |
| Comunidade | Compartilhamento de experiências e avaliações |

A integração desses pilares representa o principal diferencial da plataforma.

---

## 6. Escopo do projeto

### 6.1 Funcionalidades contempladas

- Cadastro de usuários.
- Autenticação.
- Recuperação de senha.
- Gerenciamento de sessões.
- Autenticação social.
- Gerenciamento de perfil.
- Consulta de destinos.
- Informações turísticas.
- Favoritos de destinos.
- Avaliações de destinos.
- Planejamento de viagens.
- Calculadora de estimativas.
- Controle financeiro.
- Registro de despesas.
- Comparação financeira.
- Publicação de experiências.
- Favoritos de experiências.
- Comentários.
- Denúncias de conteúdo.
- Dicas de viagem.
- Gerenciamento de conta.
- Formulário de contato.

O escopo contempla funcionalidades identificadas durante o desenvolvimento, incluindo recursos implementados no backend cuja disponibilidade na interface depende da integração final.

### 6.2 Funcionalidades fora do escopo

- Compra de passagens.
- Reservas de hospedagem.
- Processamento de pagamentos.
- Integração bancária.
- Intermediação comercial.
- Garantia de preços turísticos.
- Emissão de documentos de viagem.
- Aplicativo móvel nativo.

A delimitação do escopo contribuiu para concentrar os esforços nas funcionalidades essenciais da proposta.

---

## 7. Partes interessadas

| Parte interessada | Interesse no projeto |
|---|---|
| Equipe de desenvolvimento | Construção e evolução da aplicação |
| Usuários | Planejamento e organização de viagens |
| Viajantes | Consulta e compartilhamento de experiências |
| Professores | Orientação e acompanhamento acadêmico |
| Avaliadores | Verificação dos resultados e conhecimentos técnicos |
| SENAI | Avaliação das competências desenvolvidas |

---

## 8. Equipe do projeto

O TripInsight foi desenvolvido como Trabalho de Conclusão de Curso pelas integrantes:

- Bárbara Santana.
- Bruna Luise.
- Bruna Veloso.

As atividades relacionadas ao projeto envolveram diferentes áreas do desenvolvimento de sistemas.

Entre as responsabilidades necessárias estão:

- Pesquisa e levantamento de informações.
- Levantamento de requisitos.
- Planejamento das funcionalidades.
- Desenvolvimento frontend.
- Desenvolvimento backend.
- Modelagem de dados.
- Integração dos componentes.
- Testes.
- Documentação.
- Preparação da apresentação.

A distribuição individual das responsabilidades deve ser complementada conforme os registros e contribuições efetivas de cada integrante.

---

## 9. Metodologia de desenvolvimento

O desenvolvimento do TripInsight seguiu uma abordagem incremental e iterativa, utilizando práticas associadas às metodologias ágeis.

Essa abordagem permitiu dividir o projeto em funcionalidades menores, desenvolver os componentes progressivamente e realizar ajustes conforme os resultados obtidos.

Entre as práticas utilizadas estão:

- Organização das atividades em etapas.
- Priorização de funcionalidades.
- Desenvolvimento incremental.
- Revisão de funcionalidades.
- Testes durante o desenvolvimento.
- Correção de problemas identificados.
- Adaptação dos requisitos.
- Acompanhamento de pendências.
- Versionamento do código-fonte.

A abordagem adotada possui características de metodologias ágeis, sem necessariamente representar a aplicação integral de um framework formal como Scrum.

---

## 10. Ciclo de desenvolvimento

```mermaid
flowchart LR
    A["Planejamento"] --> B["Levantamento de requisitos"]
    B --> C["Desenvolvimento"]
    C --> D["Integração"]
    D --> E["Testes"]
    E --> F["Revisão"]
    F --> G{"Necessita melhorias?"}
    G -->|Sim| C
    G -->|Não| H["Documentação"]
    H --> I["Entrega"]
```

O ciclo foi aplicado de maneira progressiva, permitindo retornar às etapas anteriores quando fossem identificadas necessidades de correção ou melhoria.

---

## 11. Princípios ágeis aplicados

| Princípio | Aplicação no TripInsight |
|---|---|
| Entrega incremental | Desenvolvimento progressivo das funcionalidades |
| Adaptação | Alteração de recursos conforme necessidades identificadas |
| Melhoria contínua | Revisão do código e da interface |
| Validação frequente | Testes durante a implementação |
| Priorização | Desenvolvimento inicial dos recursos essenciais |
| Comunicação | Alinhamento das necessidades do projeto |
| Transparência | Registro de pendências e resultados |
| Qualidade técnica | Revisão da arquitetura e da segurança |

---

## 12. Organização das atividades

As atividades foram organizadas considerando a dependência entre os componentes do sistema.

Por exemplo, o desenvolvimento das funcionalidades personalizadas depende da existência de mecanismos de cadastro, autenticação e identificação do usuário.

A organização também considerou a necessidade de integrar a interface ao backend e ao banco de dados.

```mermaid
flowchart TD
    A["Pesquisa e definição do problema"] --> B["Requisitos"]
    B --> C["Arquitetura"]
    B --> D["Modelagem de dados"]
    C --> E["Frontend"]
    C --> F["Backend"]
    D --> F
    E --> G["Integração"]
    F --> G
    G --> H["Testes"]
    H --> I["Correções"]
    I --> J["Documentação"]
    J --> K["Entrega final"]
```

---

## 13. Estrutura Analítica do Projeto — EAP

A Estrutura Analítica do Projeto representa a divisão do trabalho em componentes menores e organizados.

```mermaid
flowchart TD
    A["TripInsight"]

    A --> B["1. Planejamento"]
    A --> C["2. Pesquisa"]
    A --> D["3. Desenvolvimento"]
    A --> E["4. Qualidade"]
    A --> F["5. Entrega"]

    B --> B1["Definição do problema"]
    B --> B2["Levantamento de requisitos"]
    B --> B3["Definição do escopo"]

    C --> C1["Pesquisa turística"]
    C --> C2["Pesquisa financeira"]
    C --> C3["Referências técnicas"]

    D --> D1["Frontend"]
    D --> D2["Backend"]
    D --> D3["Banco de dados"]
    D --> D4["Segurança"]
    D --> D5["Integrações"]

    E --> E1["Testes funcionais"]
    E --> E2["Testes de integração"]
    E --> E3["Correções"]
    E --> E4["Revisões"]

    F --> F1["Documentação"]
    F --> F2["Preparação da apresentação"]
    F --> F3["Disponibilização"]
    F --> F4["Avaliação"]
```

A EAP apresentada foi organizada retrospectivamente para representar os componentes do projeto.

---

## 14. Cronograma de desenvolvimento

O cronograma abaixo apresenta uma reconstrução das principais etapas de desenvolvimento do TripInsight.

Os períodos correspondem à sequência conhecida das atividades e não representam um registro diário de horas trabalhadas.

| Etapa | Atividades | Período de referência |
|---|---|---|
| 01 | Identificação do problema e definição da proposta | Etapa inicial |
| 02 | Pesquisa e levantamento de requisitos | Etapa inicial |
| 03 | Definição da arquitetura e modelagem | Desenvolvimento inicial |
| 04 | Desenvolvimento da estrutura frontend e backend | Desenvolvimento inicial |
| 05 | Cadastro, login e gerenciamento de usuários | Novembro de 2026 |
| 06 | Perfil e painel do usuário | Novembro de 2026 |
| 07 | Destinos e informações turísticas | Novembro de 2026 |
| 08 | Dicas de viagem | Novembro de 2026 |
| 09 | Planejamento de viagens | Novembro e dezembro de 2026 |
| 10 | Comunidade de experiências | Novembro e dezembro de 2026 |
| 11 | Favoritos de destinos e experiências | Dezembro de 2026 |
| 12 | Evolução das ferramentas financeiras | Dezembro de 2026 |
| 13 | Segurança e gerenciamento de contas | Desenvolvimento e revisão final |
| 14 | Integrações e testes | Durante o desenvolvimento |
| 15 | Revisão visual e animações | Dezembro de 2026 |
| 16 | Documentação técnica | Dezembro de 2026 |
| 17 | Preparação da apresentação e entrega | Dezembro de 2026 |

As datas exatas de implementação podem ser complementadas mediante consulta ao histórico de commits e aos registros da equipe.

---

## 15. Organização dos ciclos de desenvolvimento

Para facilitar a compreensão da evolução do projeto, as atividades foram agrupadas retrospectivamente em ciclos de desenvolvimento.

Esses agrupamentos não representam necessariamente sprints formais com duração previamente estabelecida.

### Ciclo 1 — Planejamento e estruturação

- Identificação do problema.
- Definição da proposta.
- Levantamento de requisitos.
- Escolha das tecnologias.
- Organização do repositório.
- Estruturação da aplicação.

### Ciclo 2 — Contas e autenticação

- Cadastro.
- Login.
- Recuperação de senha.
- Validação de informações.
- Comunicação com o banco de dados.
- Proteção de credenciais.

### Ciclo 3 — Perfil e painel

- Informações pessoais.
- Edição de perfil.
- Foto de perfil.
- Indicadores.
- Navegação autenticada.

### Ciclo 4 — Conteúdo turístico

- Catálogo de destinos.
- Detalhes dos destinos.
- Informações turísticas.
- Estimativas de gastos.
- Dicas de viagem.

### Ciclo 5 — Planejamento e comunidade

- Planejamentos de viagens.
- Publicação de experiências.
- Avaliações.
- Edição e exclusão de registros.
- Integração com o banco de dados.

### Ciclo 6 — Favoritos e integração

- Favoritos de destinos.
- Favoritos de experiências.
- Persistência das informações.
- Atualização dos indicadores.
- Testes de integração.

### Ciclo 7 — Evolução financeira

- Calculadora de estimativas.
- Registro de despesas.
- Acompanhamento de orçamento.
- Comparação financeira.
- Histórico de estimativas.

### Ciclo 8 — Segurança e gerenciamento de contas

- Sessões autenticadas.
- Proteção CSRF.
- Limitação de tentativas.
- Autenticação social.
- Validação de arquivos.
- Gerenciamento de conta.
- Registro de eventos de segurança.

### Ciclo 9 — Finalização

- Revisão das interfaces.
- Correções visuais.
- Animações.
- Padronização da navegação.
- Revisão de funcionalidades.
- Documentação técnica.
- Preparação da entrega.

---

## 16. Product Backlog

O Product Backlog representa o conjunto de funcionalidades e atividades necessárias ao desenvolvimento do produto.

A tabela abaixo consolida as principais entregas identificadas durante o projeto.

| ID | Item | Prioridade |
|---|---|---|
| PB-001 | Estruturar o projeto | Alta |
| PB-002 | Configurar o banco de dados | Alta |
| PB-003 | Desenvolver cadastro | Alta |
| PB-004 | Desenvolver login | Alta |
| PB-005 | Implementar recuperação de senha | Alta |
| PB-006 | Desenvolver gerenciamento de perfil | Alta |
| PB-007 | Implementar foto de perfil | Média |
| PB-008 | Desenvolver painel do usuário | Alta |
| PB-009 | Desenvolver catálogo de destinos | Alta |
| PB-010 | Desenvolver detalhes dos destinos | Alta |
| PB-011 | Implementar favoritos de destinos | Média |
| PB-012 | Implementar avaliações de destinos | Média |
| PB-013 | Desenvolver planejamento de viagens | Alta |
| PB-014 | Implementar múltiplos planejamentos | Alta |
| PB-015 | Desenvolver calculadora financeira | Alta |
| PB-016 | Implementar registro de despesas | Alta |
| PB-017 | Implementar comparação financeira | Alta |
| PB-018 | Desenvolver comunidade de experiências | Alta |
| PB-019 | Implementar edição de experiências | Alta |
| PB-020 | Implementar exclusão de experiências | Alta |
| PB-021 | Implementar favoritos de experiências | Média |
| PB-022 | Implementar comentários | Média |
| PB-023 | Implementar denúncias | Média |
| PB-024 | Desenvolver área de dicas | Média |
| PB-025 | Implementar pesquisa e filtros | Média |
| PB-026 | Implementar sessões autenticadas | Alta |
| PB-027 | Implementar proteção CSRF | Alta |
| PB-028 | Implementar limitação de tentativas | Alta |
| PB-029 | Implementar autenticação Google | Média |
| PB-030 | Implementar autenticação Facebook | Média |
| PB-031 | Implementar gerenciamento de identidades | Média |
| PB-032 | Implementar exclusão de conta | Alta |
| PB-033 | Implementar formulário de contato | Média |
| PB-034 | Revisar responsividade | Alta |
| PB-035 | Padronizar interfaces | Média |
| PB-036 | Desenvolver animações | Baixa |
| PB-037 | Realizar testes de integração | Alta |
| PB-038 | Revisar mecanismos de segurança | Alta |
| PB-039 | Elaborar documentação técnica | Alta |
| PB-040 | Preparar apresentação final | Alta |
| PB-041 | Disponibilizar aplicação | Alta |

O backlog foi consolidado retrospectivamente com base no escopo desenvolvido.

A prioridade atribuída representa a importância funcional ou técnica de cada item.

A presença de um item no backlog não constitui comprovação de sua conclusão ou aprovação em testes.

---

## 17. Critérios de priorização

A priorização das atividades considerou:

- Importância para a proposta do sistema.
- Dependência entre funcionalidades.
- Impacto na experiência do usuário.
- Impacto na segurança.
- Complexidade de implementação.
- Necessidade de integração.
- Disponibilidade de recursos.
- Prazo de entrega.

### Classificação

| Prioridade | Descrição |
|---|---|
| Alta | Funcionalidade essencial ou requisito crítico |
| Média | Funcionalidade complementar relevante |
| Baixa | Melhoria visual ou recurso não essencial ao funcionamento principal |

---

## 18. Histórias de usuário

As histórias de usuário representam necessidades da plataforma sob a perspectiva de quem irá utilizá-la.

| ID | História de usuário |
|---|---|
| HU-001 | Como visitante, quero conhecer os destinos para escolher uma possível viagem. |
| HU-002 | Como visitante, quero criar uma conta para utilizar recursos personalizados. |
| HU-003 | Como usuário, quero realizar login para acessar minhas informações. |
| HU-004 | Como usuário, quero recuperar minha senha para restabelecer meu acesso. |
| HU-005 | Como usuário, quero editar meu perfil para manter meus dados atualizados. |
| HU-006 | Como viajante, quero consultar informações turísticas para conhecer melhor um destino. |
| HU-007 | Como viajante, quero favoritar destinos para consultá-los posteriormente. |
| HU-008 | Como viajante, quero consultar estimativas para prever meus gastos. |
| HU-009 | Como usuário, quero criar planejamentos para organizar minhas viagens. |
| HU-010 | Como usuário, quero manter múltiplos planejamentos para organizar viagens diferentes. |
| HU-011 | Como viajante, quero definir um orçamento para controlar meus gastos. |
| HU-012 | Como viajante, quero registrar despesas para acompanhar meus custos. |
| HU-013 | Como viajante, quero comparar estimativas e despesas para avaliar meu planejamento. |
| HU-014 | Como usuário, quero consultar experiências para conhecer opiniões de outros viajantes. |
| HU-015 | Como usuário, quero publicar experiências para compartilhar informações. |
| HU-016 | Como usuário, quero informar meus gastos para auxiliar outros viajantes. |
| HU-017 | Como usuário, quero avaliar destinos para compartilhar minha opinião. |
| HU-018 | Como usuário, quero favoritar experiências para consultá-las posteriormente. |
| HU-019 | Como usuário, quero pesquisar dicas para encontrar orientações relevantes. |
| HU-020 | Como usuário, quero proteger minhas informações pessoais. |
| HU-021 | Como usuário, quero encerrar minha sessão para proteger minha conta. |
| HU-022 | Como usuário, quero excluir minha conta quando não desejar mais utilizar a plataforma. |

---

## 19. Critérios de aceitação das histórias

| História | Critério de aceitação |
|---|---|
| HU-002 | Cadastro válido deve permitir a criação de uma conta |
| HU-003 | Credenciais válidas devem permitir autenticação |
| HU-004 | Token válido deve permitir redefinição de senha |
| HU-005 | Alterações válidas devem ser persistidas |
| HU-007 | Destino favoritado deve permanecer associado à conta |
| HU-008 | Estimativa deve apresentar resultados e limitações |
| HU-009 | Planejamento válido deve ser armazenado |
| HU-010 | Usuário deve poder criar múltiplos planejamentos |
| HU-011 | Orçamento deve ser associado ao planejamento |
| HU-012 | Despesas válidas devem atualizar os registros financeiros |
| HU-013 | Comparação deve considerar dados compatíveis |
| HU-015 | Publicação válida deve ser armazenada |
| HU-017 | Avaliação deve respeitar os limites permitidos |
| HU-018 | Favorito deve permanecer associado ao usuário |
| HU-021 | Logout deve encerrar a sessão |
| HU-022 | Exclusão deve respeitar as verificações de segurança |

Os critérios representam resultados esperados e devem ser relacionados às evidências de testes.

---

## 20. Gerenciamento de tarefas

Durante o desenvolvimento, foram utilizadas listas de atividades, pendências, melhorias e testes para acompanhar a evolução do sistema.

O fluxo de gerenciamento pode ser representado por:

```mermaid
flowchart LR
    A["A fazer"] --> B["Em desenvolvimento"]
    B --> C["Em revisão"]
    C --> D["Em testes"]
    D --> E{"Aprovado?"}
    E -->|Sim| F["Concluído"]
    E -->|Não| G["Correção"]
    G --> B
```

Esse fluxo representa uma organização inspirada em práticas Kanban.

Não implica a utilização de uma ferramenta externa específica de gerenciamento.

---

## 21. Classificação das atividades

| Status | Significado |
|---|---|
| A fazer | Atividade identificada e ainda não iniciada |
| Em desenvolvimento | Implementação em andamento |
| Em revisão | Código ou interface em análise |
| Em testes | Funcionalidade em processo de validação |
| Correção necessária | Problema identificado |
| Implementado | Código desenvolvido |
| Validado | Resultado confirmado por teste |
| Concluído | Atividade encerrada conforme critérios aplicáveis |

A diferenciação entre implementação e validação evita considerar uma funcionalidade automaticamente aprovada apenas pela existência de seu código.

---

## 22. Ferramentas de desenvolvimento

| Ferramenta | Utilização |
|---|---|
| Visual Studio Code | Desenvolvimento e edição do código |
| Git | Controle de versão |
| GitHub | Armazenamento e histórico do projeto |
| Swagger UI | Consulta e testes da API |
| ReDoc | Consulta da documentação da API |
| Live Server | Execução local do frontend |
| Navegador web | Testes e utilização da interface |
| DevTools | Inspeção e identificação de problemas |
| Python | Desenvolvimento backend |
| SQLAlchemy | Modelagem e persistência |
| SQLite | Banco de dados local |
| MySQL | Alternativa de banco de dados |
| Mermaid | Representação de diagramas na documentação |

---

## 23. Controle de versão

O controle de versão permite acompanhar alterações realizadas no código-fonte.

O TripInsight utiliza Git e GitHub para organizar os arquivos do projeto e preservar seu histórico de desenvolvimento.

### Repositório oficial

https://github.com/Barbarazotto/prototipoTCC

### Branch principal

`main`

### Benefícios

- Histórico de alterações.
- Identificação de versões.
- Organização do código.
- Recuperação de versões anteriores.
- Compartilhamento do projeto.
- Disponibilização da documentação.
- Rastreabilidade das contribuições.

O histórico efetivo de commits deve ser consultado diretamente no repositório.

---

## 24. Fluxo de versionamento

```mermaid
flowchart LR
    A["Alteração no código"] --> B["Revisão local"]
    B --> C["Registro da alteração"]
    C --> D["Commit"]
    D --> E["Envio ao GitHub"]
    E --> F["Histórico versionado"]
```

O fluxo representa o procedimento básico de controle de versão.

---

## 25. Comandos utilizados no versionamento

### Verificação das alterações

```bash
git status
```

### Consulta das diferenças

```bash
git diff
```

### Adição de arquivos

```bash
git add .
```

### Registro de alterações

```bash
git commit -m "Descrição da alteração"
```

### Envio ao repositório

```bash
git push origin main
```

### Consulta ao histórico

```bash
git log --oneline
```

### Atualização do repositório local

```bash
git pull origin main
```

Antes de adicionar arquivos, deve-se verificar se não existem credenciais, bancos de dados pessoais ou outros conteúdos confidenciais entre as alterações.

---

## 26. Padronização de commits

Recomenda-se utilizar mensagens objetivas que representem a finalidade das alterações.

| Prefixo | Finalidade |
|---|---|
| feat | Nova funcionalidade |
| fix | Correção de problema |
| docs | Alteração na documentação |
| style | Ajuste de estilo ou formatação |
| refactor | Reorganização do código |
| test | Alteração relacionada a testes |
| chore | Manutenção e configuração |
| perf | Melhoria de desempenho |

### Exemplos

```text
feat: implementar favoritos de destinos

fix: corrigir persistencia dos favoritos

feat: adicionar planejamento de viagens

fix: corrigir comunicacao com a API

refactor: reorganizar autenticacao

style: padronizar interface do perfil

docs: adicionar documentacao da API

docs: atualizar README do projeto
```

As mensagens apresentadas são exemplos de padronização recomendada e não representam necessariamente commits existentes.

---

## 27. Gerenciamento de requisitos

Os requisitos foram utilizados para orientar a construção das funcionalidades.

O gerenciamento contempla:

- Identificação das necessidades.
- Definição das funcionalidades.
- Priorização.
- Implementação.
- Revisão.
- Validação.
- Atualização da documentação.

Os requisitos detalhados estão disponíveis em:

[Especificação de Requisitos](requisitos.md)

---

## 28. Gerenciamento de mudanças

Durante o desenvolvimento, foram identificadas necessidades de alteração em funcionalidades inicialmente planejadas.

Entre os fatores que motivaram mudanças estão:

- Melhorias na experiência do usuário.
- Necessidades de integração.
- Problemas técnicos.
- Requisitos de segurança.
- Organização das informações.
- Ampliação das ferramentas financeiras.
- Melhorias na apresentação visual.

### Fluxo de gerenciamento

```mermaid
flowchart TD
    A["Necessidade identificada"] --> B["Analisar impacto"]
    B --> C["Definir prioridade"]
    C --> D["Planejar alteração"]
    D --> E["Implementar"]
    E --> F["Testar"]
    F --> G{"Resultado satisfatório?"}
    G -->|Não| E
    G -->|Sim| H["Atualizar documentação"]
```

---

## 29. Registro de mudanças relevantes

| Componente | Evolução identificada |
|---|---|
| Cadastro | Ampliação das validações |
| Login | Evolução dos mecanismos de autenticação |
| Senhas | Implementação de proteção por hash |
| Recuperação | Utilização de tokens temporários |
| Perfil | Inclusão de edição e gerenciamento de imagens |
| Destinos | Ampliação das informações apresentadas |
| Favoritos | Integração com o banco de dados |
| Planejamento | Suporte a múltiplas viagens |
| Financeiro | Evolução para despesas e estimativas detalhadas |
| Experiências | Ampliação dos dados compartilhados |
| Segurança | Sessões, CSRF e controle de tentativas |
| Autenticação | Integração com provedores externos |
| Interface | Padronização visual e responsividade |
| Navegação | Revisão dos fluxos autenticados |
| Página inicial | Desenvolvimento de animações |
| Documentação | Organização das informações técnicas |

---

## 30. Gerenciamento de riscos

A identificação de riscos contribui para reduzir impactos negativos durante o desenvolvimento.

A classificação abaixo representa uma avaliação qualitativa retrospectiva dos riscos técnicos do projeto.

| ID | Risco | Probabilidade | Impacto | Prioridade |
|---|---|---|---|---|
| R-001 | Falha de comunicação com a API | Alta | Alto | Alta |
| R-002 | Configuração incorreta do banco | Média | Alto | Alta |
| R-003 | Perda de dados | Média | Alto | Alta |
| R-004 | Exposição de credenciais | Média | Alto | Alta |
| R-005 | Acesso não autorizado | Média | Alto | Alta |
| R-006 | Falha no envio de e-mails | Média | Médio | Média |
| R-007 | Incompatibilidade de dependências | Média | Médio | Média |
| R-008 | Problemas de responsividade | Média | Médio | Média |
| R-009 | Duplicidade de registros | Média | Médio | Média |
| R-010 | Informações financeiras desatualizadas | Alta | Médio | Alta |
| R-011 | Falha em serviços externos | Média | Médio | Média |
| R-012 | Atraso na finalização | Média | Alto | Alta |
| R-013 | Falha na implantação | Média | Alto | Alta |
| R-014 | Regressão após alterações | Média | Alto | Alta |
| R-015 | Documentação desatualizada | Média | Médio | Média |
| R-016 | Perda de arquivos enviados | Média | Médio | Média |
| R-017 | Exposição de dados pessoais | Média | Alto | Alta |
| R-018 | Recarregamento inesperado da interface | Média | Médio | Média |

---

## 31. Estratégias de mitigação

| Risco | Estratégia |
|---|---|
| Falha de comunicação | Verificar servidor, endereço da API e CORS |
| Banco incorreto | Centralizar configurações e conferir caminhos |
| Perda de dados | Utilizar backups e armazenamento persistente |
| Exposição de credenciais | Utilizar variáveis de ambiente e Gitignore |
| Acesso não autorizado | Validar sessões e permissões |
| Falha SMTP | Validar configurações e tratar indisponibilidade |
| Dependências incompatíveis | Utilizar ambiente virtual e requirements.txt |
| Responsividade | Revisar interfaces em diferentes dimensões |
| Duplicidade | Utilizar validações e restrições no banco |
| Preços desatualizados | Registrar fontes e datas de referência |
| Serviços externos | Tratar falhas e disponibilizar alternativas |
| Atrasos | Priorizar funcionalidades essenciais |
| Falha de implantação | Documentar procedimentos e dependências |
| Regressões | Realizar testes após alterações |
| Documentação desatualizada | Revisar documentos conforme evolução do código |
| Perda de imagens | Utilizar armazenamento persistente |
| Exposição de dados | Restringir acesso e minimizar informações |
| Recarregamento inesperado | Revisar ferramentas de execução local |

---

## 32. Gerenciamento da qualidade

A qualidade do TripInsight foi considerada durante diferentes etapas de desenvolvimento.

Os principais aspectos contemplados são:

| Aspecto | Objetivo |
|---|---|
| Funcionalidade | Atender às necessidades identificadas |
| Usabilidade | Facilitar a utilização da plataforma |
| Segurança | Proteger contas e informações |
| Confiabilidade | Preservar dados e tratar falhas |
| Manutenibilidade | Facilitar alterações futuras |
| Compatibilidade | Permitir utilização em diferentes ambientes |
| Desempenho | Evitar operações desnecessárias |
| Integridade | Preservar a consistência das informações |

Esses aspectos representam objetivos de qualidade e não uma certificação formal do sistema.

---

## 33. Estratégia de testes

Os testes foram organizados para verificar diferentes componentes da aplicação.

### Testes funcionais

Verificação do comportamento das funcionalidades conforme os resultados esperados.

### Testes de integração

Verificação da comunicação entre frontend, backend e banco de dados.

### Testes de persistência

Verificação da manutenção das informações após atualizações da página e novas sessões.

### Testes de segurança

Verificação de mecanismos de autenticação, autorização e validação.

### Testes de interface

Verificação da apresentação dos componentes e interação do usuário.

### Testes de regressão

Verificação de funcionalidades anteriormente implementadas após alterações no sistema.

Os resultados efetivamente registrados estão disponíveis em:

[Documentação de Testes](testes.md)

---

## 34. Fluxo de correção de problemas

```mermaid
flowchart TD
    A["Problema identificado"] --> B["Registrar comportamento"]
    B --> C["Investigar causa"]
    C --> D["Identificar componente afetado"]
    D --> E["Implementar correção"]
    E --> F["Executar novo teste"]
    F --> G{"Problema resolvido?"}
    G -->|Não| C
    G -->|Sim| H["Verificar regressões"]
    H --> I["Atualizar registro"]
```

---

## 35. Problemas identificados durante o desenvolvimento

| Problema | Componente afetado | Tratamento realizado ou recomendado |
|---|---|---|
| Falha de conexão com o servidor | Frontend e backend | Verificação da inicialização e comunicação |
| Banco de dados incorreto | Persistência | Revisão do arquivo e configuração |
| Tabela inexistente | Banco de dados | Investigação da inicialização e estrutura |
| Imagens não apresentadas | Frontend | Revisão dos caminhos |
| Modal com problemas visuais | Perfil | Ajustes de CSS |
| Navegação inadequada | Cabeçalho | Revisão das rotas |
| Duplicidade de favoritos | Backend | Validações e restrições |
| Indicadores inconsistentes | Dashboard | Integração com registros |
| Espaçamento inadequado | Experiências | Revisão da apresentação |
| Animações interrompidas | Interface | Revisão das transições |
| Menu desaparecendo temporariamente | Interface | Ajustes no comportamento visual |
| Recarregamento repetitivo | Ambiente local | Investigação do Live Server |
| Acesso externo incompleto | Implantação | Revisão da comunicação entre serviços |

A tabela reúne problemas conhecidos durante o desenvolvimento e não afirma que todos tenham sido eliminados definitivamente.

---

## 36. Definição de pronto

Uma atividade deve ser considerada concluída quando atender aos critérios aplicáveis à sua natureza.

### Funcionalidades

- Requisito identificado.
- Código implementado.
- Integração realizada.
- Validações aplicadas.
- Tratamento de erros considerado.
- Persistência verificada, quando necessária.
- Testes executados.
- Resultado registrado.
- Documentação atualizada.

### Correções

- Problema identificado.
- Causa investigada.
- Correção implementada.
- Novo teste executado.
- Possíveis regressões avaliadas.

### Documentação

- Informações organizadas.
- Conteúdo compatível com o projeto.
- Referências identificadas.
- Limitações registradas.
- Arquivo disponibilizado no repositório.

A definição de pronto representa um critério de qualidade para encerramento das atividades.

---

## 37. Gerenciamento de dependências

O desenvolvimento considerou dependências entre os componentes.

| Componente | Dependência |
|---|---|
| Cadastro | Banco de dados e validação |
| Login | Cadastro e autenticação |
| Perfil | Sessão autenticada |
| Recuperação de senha | Banco de dados e SMTP |
| Favoritos | Usuário e conteúdo correspondente |
| Planejamento | Conta autenticada |
| Despesas | Planejamento existente |
| Estimativas salvas | Planejamento existente |
| Experiências | Conta autenticada |
| Comentários | Experiência e usuário |
| Autenticação social | Provedor externo |
| Uploads | Validação e armazenamento |
| Implantação | Infraestrutura e configurações |

A identificação dessas dependências auxilia na organização das prioridades.

---

## 38. Comunicação e colaboração

A colaboração entre os integrantes é importante para o desenvolvimento de um projeto acadêmico.

Entre as práticas relevantes estão:

- Compartilhamento de informações.
- Alinhamento das necessidades.
- Discussão de soluções.
- Organização das responsabilidades.
- Revisão das entregas.
- Comunicação de problemas.
- Respeito às contribuições individuais.
- Preparação conjunta da apresentação.

Os registros específicos de reuniões, decisões e responsabilidades individuais podem ser complementados pela equipe conforme as evidências disponíveis.

---

## 39. Gerenciamento de custos do projeto

O desenvolvimento utilizou tecnologias e ferramentas que possuem opções gratuitas ou de código aberto.

| Recurso | Modelo de utilização |
|---|---|
| Python | Código aberto |
| FastAPI | Código aberto |
| SQLAlchemy | Código aberto |
| SQLite | Disponível sem cobrança de licença |
| Git | Código aberto |
| GitHub | Possui modalidade gratuita |
| Visual Studio Code | Disponível gratuitamente |
| HTML, CSS e JavaScript | Tecnologias web |
| Swagger UI | Código aberto |
| Mermaid | Código aberto |

Possíveis custos adicionais estão relacionados a:

- Hospedagem.
- Registro de domínio.
- Armazenamento.
- Serviços externos.
- Banco de dados gerenciado.
- Infraestrutura de produção.

Não foram atribuídos valores financeiros sem registros comprobatórios das despesas do projeto.

---

## 40. Ética e responsabilidade profissional

O desenvolvimento do TripInsight considera princípios relacionados à responsabilidade profissional.

Entre eles:

- Respeito à privacidade.
- Proteção de informações pessoais.
- Utilização responsável de dados.
- Transparência sobre estimativas financeiras.
- Respeito aos direitos autorais.
- Identificação das fontes de pesquisa.
- Comunicação clara das limitações.
- Preservação da integridade das informações.
- Respeito aos usuários.
- Reconhecimento das contribuições da equipe.

As informações apresentadas pela plataforma não devem induzir o usuário a interpretar estimativas como garantias financeiras.

---

## 41. Utilização de recursos externos

O desenvolvimento de sistemas pode envolver consulta a documentações, bibliotecas, ferramentas de apoio e recursos tecnológicos.

A utilização desses recursos deve respeitar:

- Licenças de software.
- Direitos autorais.
- Políticas de utilização.
- Privacidade.
- Segurança.
- Responsabilidade acadêmica.

A equipe deve compreender as funcionalidades implementadas e ser capaz de explicar as decisões técnicas durante a avaliação.

A utilização de ferramentas de apoio não substitui a responsabilidade pela revisão, compreensão e validação do código entregue.

---

## 42. Gerenciamento da documentação

A documentação foi organizada em arquivos Markdown para facilitar sua consulta pelo GitHub.

| Documento | Finalidade |
|---|---|
| README.md | Apresentação geral do projeto |
| requisitos.md | Requisitos e regras de negócio |
| arquitetura.md | Arquitetura e diagramas |
| banco-de-dados.md | Modelagem e estrutura de dados |
| api.md | Operações da API |
| seguranca.md | Segurança e privacidade |
| testes.md | Estratégia e evidências de testes |
| implantacao.md | Instalação e disponibilização |
| manual-usuario.md | Orientações de utilização |
| gestao-projeto.md | Organização e desenvolvimento |
| pesquisas.md | Pesquisas e referências |

A documentação deve acompanhar a evolução da aplicação.

---

## 43. Indicadores de acompanhamento

Os indicadores abaixo podem ser utilizados para acompanhar a evolução do projeto.

| Indicador | Finalidade |
|---|---|
| Funcionalidades implementadas | Acompanhar desenvolvimento |
| Funcionalidades validadas | Acompanhar qualidade |
| Pendências abertas | Identificar atividades restantes |
| Problemas corrigidos | Acompanhar manutenção |
| Testes executados | Avaliar cobertura dos cenários registrados |
| Documentos elaborados | Acompanhar preparação técnica |
| Commits realizados | Consultar evolução do repositório |
| Requisitos atendidos | Avaliar aderência ao escopo |

Os valores quantitativos devem ser obtidos dos registros efetivos do projeto.

Não são apresentadas métricas de produtividade, horas trabalhadas ou cobertura automatizada sem evidências correspondentes.

---

## 44. Marcos do projeto

| Marco | Resultado esperado |
|---|---|
| M-01 | Definição da proposta |
| M-02 | Estruturação da aplicação |
| M-03 | Implementação de contas |
| M-04 | Integração com o banco de dados |
| M-05 | Desenvolvimento do catálogo turístico |
| M-06 | Desenvolvimento do planejamento |
| M-07 | Desenvolvimento da comunidade |
| M-08 | Integração dos favoritos |
| M-09 | Evolução financeira |
| M-10 | Revisão dos mecanismos de segurança |
| M-11 | Revisão visual |
| M-12 | Consolidação da documentação |
| M-13 | Disponibilização para avaliação |
| M-14 | Apresentação final |

Os marcos representam resultados relevantes ao longo do desenvolvimento.

Sua aprovação formal depende das evidências e verificações correspondentes.

---

## 45. Matriz de rastreabilidade das entregas

| Entrega | Evidência ou documento relacionado |
|---|---|
| Levantamento de requisitos | requisitos.md |
| Arquitetura | arquitetura.md |
| Diagramas | arquitetura.md e banco-de-dados.md |
| Modelagem de dados | models.py e banco-de-dados.md |
| Backend | Código-fonte Python |
| Frontend | Arquivos HTML, CSS e JavaScript |
| API | main.py e api.md |
| Segurança | seguranca.py e seguranca.md |
| Autenticação social | auth_social.py |
| Testes | testes.md e registros disponíveis |
| Versionamento | Histórico do GitHub |
| Instalação | implantacao.md |
| Utilização | manual-usuario.md |
| Gestão | gestao-projeto.md |
| Pesquisa | pesquisas.md |
| Apresentação | Material acadêmico de apresentação |
| Implantação | Endereço efetivamente disponibilizado |

---

## 46. Lições aprendidas

Durante o desenvolvimento do TripInsight, foram identificados aprendizados relacionados à construção de aplicações web.

### Planejamento

A definição de requisitos e prioridades contribui para reduzir retrabalho.

### Arquitetura

A separação entre frontend, backend e banco de dados facilita a manutenção.

### Integração

O funcionamento individual de um componente não garante o funcionamento integrado do sistema.

### Banco de dados

A configuração correta e a integridade dos registros são essenciais para a persistência.

### Segurança

A proteção das informações deve ser considerada durante todo o desenvolvimento.

### Testes

As alterações devem ser acompanhadas de verificações para identificar possíveis regressões.

### Interface

A experiência do usuário depende da organização visual, clareza e facilidade de navegação.

### Documentação

O registro das decisões facilita a compreensão e manutenção do projeto.

### Trabalho em equipe

A comunicação e a organização das responsabilidades contribuem para a evolução do produto.

---

## 47. Competências desenvolvidas

O projeto permitiu aplicar conhecimentos relacionados ao curso Técnico em Desenvolvimento de Sistemas.

| Área | Competências relacionadas |
|---|---|
| Programação | Desenvolvimento de funcionalidades |
| Frontend | Construção de interfaces |
| Backend | Processamento e regras de negócio |
| Banco de dados | Modelagem e persistência |
| APIs | Comunicação entre componentes |
| Segurança | Autenticação e proteção de informações |
| Engenharia de software | Requisitos, arquitetura e documentação |
| Testes | Validação e identificação de problemas |
| Versionamento | Organização do código-fonte |
| Gestão | Planejamento e acompanhamento |
| Comunicação | Apresentação de soluções |
| Resolução de problemas | Investigação e correção de falhas |

---

## 48. Preparação para entrega

A entrega final deve reunir os materiais necessários à avaliação acadêmica.

### Código-fonte

- [ ] Repositório atualizado.
- [ ] Arquivos organizados.
- [ ] Dependências declaradas.
- [ ] Credenciais protegidas.
- [ ] Histórico disponível.

### Documentação

- [ ] README atualizado.
- [ ] Requisitos documentados.
- [ ] Arquitetura documentada.
- [ ] DER disponível.
- [ ] API documentada.
- [ ] Segurança documentada.
- [ ] Testes registrados.
- [ ] Manual de implantação.
- [ ] Manual do usuário.
- [ ] Gestão do projeto.
- [ ] Pesquisas e referências.

### Apresentação

- [ ] Problema apresentado.
- [ ] Proposta de solução apresentada.
- [ ] Diferenciais explicados.
- [ ] Arquitetura explicada.
- [ ] Funcionalidades demonstradas.
- [ ] Conhecimentos técnicos revisados.
- [ ] Participação da equipe organizada.

### Disponibilização

- [ ] Ambiente configurado.
- [ ] Backend disponível.
- [ ] Frontend disponível.
- [ ] Banco de dados disponível.
- [ ] Endereço de acesso confirmado.
- [ ] Funcionamento integrado verificado.

Os itens devem ser marcados pela equipe após a conferência das respectivas entregas.

---

## 49. Critérios de avaliação acadêmica

A organização do projeto considera os principais aspectos solicitados para avaliação.

| Critério | Material relacionado |
|---|---|
| Funcionamento do sistema | Código-fonte e demonstração |
| Integração dos componentes | Arquitetura e testes |
| Organização do repositório | GitHub e README |
| Qualidade do código | Código-fonte e arquitetura |
| Requisitos | Especificação de requisitos |
| Modelagem de dados | DER e documentação do banco |
| Segurança | Documentação de segurança |
| Proteção de dados | Segurança e privacidade |
| Metodologia ágil | Gestão do projeto |
| Cronograma | Gestão do projeto |
| Evidências de testes | Documentação de testes |
| Implantação | Manual e endereço de acesso |
| Usabilidade | Manual e demonstração |
| Pesquisa | Fontes e referências |
| Apresentação | Material de apresentação |
| Conhecimento técnico | Sabatina e demonstração prática |
| Competências socioemocionais | Participação e comunicação da equipe |

A documentação contribui para demonstrar os critérios técnicos, mas não substitui a avaliação prática, a apresentação ou a participação individual.

---

## 50. Manutenção e evolução futura

O TripInsight pode continuar evoluindo após a conclusão do projeto acadêmico.

Entre as possibilidades estão:

- Ampliação do catálogo turístico.
- Atualização periódica das referências financeiras.
- Ampliação dos testes automatizados.
- Melhorias de acessibilidade.
- Monitoramento da aplicação.
- Aperfeiçoamento da moderação de conteúdo.
- Melhorias de desempenho.
- Evolução das ferramentas financeiras.
- Ampliação dos mecanismos de segurança.
- Melhoria da infraestrutura de hospedagem.
- Automação do processo de implantação.
- Integração contínua.
- Atualização da documentação.

Essas possibilidades representam propostas de evolução e não funcionalidades declaradas como concluídas.

---

## 51. Considerações finais

O desenvolvimento do TripInsight possibilitou a aplicação prática de conhecimentos relacionados à Engenharia de Software e ao Desenvolvimento de Sistemas.

A organização incremental permitiu construir funcionalidades progressivamente, identificar problemas, realizar correções e ampliar os recursos da plataforma.

A integração entre frontend, backend, banco de dados, ferramentas financeiras e comunidade representa a consolidação da proposta do projeto.

O processo de desenvolvimento também contribuiu para o aprimoramento de competências relacionadas à resolução de problemas, organização, comunicação, segurança, documentação e responsabilidade profissional.

Este documento consolida retrospectivamente as principais atividades e práticas de gestão identificadas durante o projeto, distinguindo registros conhecidos, critérios de qualidade e recomendações futuras.

---

## 52. Referências técnicas

- [Manifesto para Desenvolvimento Ágil de Software](https://agilemanifesto.org/iso/ptbr/manifesto.html)
- [Princípios do Manifesto Ágil](https://agilemanifesto.org/iso/ptbr/principles.html)
- [Scrum Guide](https://scrumguides.org/)
- [Git](https://git-scm.com/doc)
- [GitHub Documentation](https://docs.github.com/)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Mermaid](https://mermaid.js.org/)
- [OWASP](https://owasp.org/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)

As referências são apresentadas como materiais técnicos de apoio e não constituem comprovação da adoção integral de todas as metodologias mencionadas.

---

## 53. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Consolidação da documentação de gestão e desenvolvimento |

---

## 54. Documentações relacionadas

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados](banco-de-dados.md)
- [Documentação da API](api.md)
- [Segurança e LGPD](seguranca.md)
- [Documentação de testes](testes.md)
- [Manual de instalação e implantação](implantacao.md)
- [Manual do usuário](manual-usuario.md)

---

**TripInsight — Planeje com inteligência. Viaje com confiança.**

Projeto desenvolvido como Trabalho de Conclusão de Curso do SENAI.
