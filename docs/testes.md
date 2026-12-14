
# Documentação de Testes de Software — TripInsight

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Relatório de Testes de Software |
| Identificação | RTS-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## 2. Introdução

Este documento apresenta os procedimentos de validação realizados durante o desenvolvimento do TripInsight, os resultados registrados, as situações identificadas, as correções realizadas e os cenários recomendados para testes complementares.

Os testes foram incorporados ao processo de desenvolvimento com o objetivo de identificar falhas, verificar o atendimento aos requisitos, validar a integração entre os componentes e melhorar a experiência dos usuários.

Durante o desenvolvimento, foram realizadas verificações na interface, na API, no banco de dados e na comunicação entre frontend e backend.

A documentação reúne retrospectivamente os registros disponíveis, diferenciando testes efetivamente confirmados de funcionalidades implementadas que ainda necessitam de comprovação individual.

---

## 3. Objetivos dos testes

- Verificar o atendimento aos requisitos funcionais.
- Identificar erros de implementação.
- Validar as regras de negócio.
- Verificar a comunicação entre frontend e backend.
- Confirmar a persistência das informações.
- Verificar o comportamento das funcionalidades.
- Validar os mecanismos de autenticação.
- Avaliar o tratamento de erros.
- Verificar a separação dos dados entre usuários.
- Avaliar a responsividade da interface.
- Identificar problemas de navegação.
- Verificar possíveis regressões após alterações.
- Documentar os resultados obtidos.
- Identificar oportunidades de melhoria.

---

## 4. Estratégia de testes

O processo de validação foi realizado de maneira incremental, acompanhando a implementação das funcionalidades.

A estratégia consistiu em desenvolver determinado recurso, verificar seu comportamento, identificar possíveis problemas, realizar correções e repetir as verificações quando necessário.

```mermaid
flowchart TD
    A["Identificação do requisito"] --> B["Desenvolvimento da funcionalidade"]
    B --> C["Preparação do cenário de teste"]
    C --> D["Execução do teste"]
    D --> E{"Resultado conforme?"}
    E -->|Sim| F["Registrar aprovação"]
    E -->|Não| G["Identificar problema"]
    G --> H["Realizar correção"]
    H --> D
    F --> I["Integração com outras funcionalidades"]
    I --> J["Testes de regressão"]
    J --> K["Documentação dos resultados"]
```

---

## 5. Tipos de testes

### 5.1 Testes funcionais

Verificam se determinada funcionalidade apresenta o comportamento esperado.

Exemplos:

- Cadastro de usuários.
- Login.
- Edição de perfil.
- Criação de planejamentos.
- Publicação de experiências.
- Inclusão e remoção de favoritos.

### 5.2 Testes de integração

Verificam a comunicação entre diferentes componentes do sistema.

Exemplos:

- Frontend e API.
- API e banco de dados.
- Cadastro e autenticação.
- Favoritos e indicadores do dashboard.
- Planejamento e controle financeiro.

### 5.3 Testes de API

Verificam o comportamento dos endpoints disponibilizados pelo backend.

Durante o desenvolvimento, foi utilizado o Swagger UI para enviar requisições, consultar respostas e verificar códigos HTTP.

### 5.4 Testes de persistência

Verificam se as informações permanecem armazenadas após determinadas ações.

Exemplos:

- Atualização da página.
- Nova consulta à API.
- Navegação entre páginas.
- Alteração de informações do perfil.

### 5.5 Testes negativos

Verificam o comportamento do sistema diante de entradas inválidas ou operações não permitidas.

Exemplos:

- Favoritos duplicados.
- Identificadores inexistentes.
- Destinos inválidos.
- Falhas de comunicação com o servidor.

### 5.6 Testes de regressão

Verificam se alterações realizadas em determinada funcionalidade provocaram problemas em recursos anteriormente desenvolvidos.

### 5.7 Testes de interface

Avaliam a apresentação visual e a interação com os elementos da aplicação.

Exemplos:

- Botões.
- Formulários.
- Mensagens.
- Modais.
- Indicadores.
- Animações.
- Estados de carregamento.

### 5.8 Testes de responsividade

Verificam a adaptação da interface a diferentes dimensões de tela.

### 5.9 Testes de segurança

Verificam mecanismos relacionados à autenticação, autorização, proteção de sessões, validação de dados e prevenção de operações indevidas.

Parte desses cenários foi definida como roteiro complementar, sem registro de execução individual.

---

## 6. Ambiente de testes

| Componente | Tecnologia ou ferramenta |
|---|---|
| Editor de código | Visual Studio Code |
| Frontend | HTML, CSS e JavaScript |
| Backend | Python e FastAPI |
| Servidor ASGI | Uvicorn |
| ORM | SQLAlchemy |
| Banco de dados | MySQL e SQLite, em diferentes etapas |
| Documentação da API | Swagger UI |
| Navegador | Navegador web |
| Inspeção da interface | Ferramentas de desenvolvedor do navegador |
| Versionamento | Git e GitHub |
| Servidor de desenvolvimento frontend | Live Server |

Os testes históricos foram realizados predominantemente em ambiente local.

A execução em ambiente local não comprova automaticamente o funcionamento em uma infraestrutura pública de produção.

---

## 7. Ferramentas utilizadas

### 7.1 Swagger UI

O Swagger UI foi utilizado para interagir diretamente com a API do TripInsight.

Endereço utilizado no ambiente local:

http://127.0.0.1:8000/docs

A ferramenta permite:

- Consultar endpoints.
- Visualizar parâmetros.
- Enviar requisições.
- Informar dados em formato JSON.
- Consultar respostas.
- Verificar códigos HTTP.
- Identificar erros de validação.
- Verificar informações persistidas.

### 7.2 Ferramentas de desenvolvedor do navegador

As ferramentas do navegador permitem analisar:

- Estrutura HTML.
- Estilos CSS.
- Erros JavaScript.
- Requisições de rede.
- Respostas da API.
- Cookies.
- Armazenamento local.
- Dimensões de tela.
- Comportamento responsivo.

### 7.3 Banco de dados

O banco de dados foi utilizado como apoio para verificar a existência e a persistência dos registros durante diferentes etapas do desenvolvimento.

### 7.4 Git e GitHub

O versionamento permite acompanhar alterações realizadas no código-fonte e identificar versões anteriores da aplicação.

Repositório:

https://github.com/Barbarazotto/prototipoTCC

---

## 8. Classificação dos resultados

| Status | Descrição |
|---|---|
| Aprovado | Existe registro de confirmação do comportamento esperado |
| Reprovado | Foi identificado comportamento incompatível com o esperado |
| Corrigido | Uma falha foi identificada e sua correção foi confirmada |
| Implementado | Existe registro de implementação, sem confirmação individual suficiente do teste |
| Não comprovado | Não foi recuperada evidência suficiente de execução ou resultado |
| Pendente | Cenário definido para validação complementar |

A classificação considera os registros disponíveis durante a elaboração deste documento.

Resultados aprovados em versões anteriores não representam automaticamente aprovação da versão final.

---

## 9. Critérios de aprovação

Um teste funcional pode ser considerado aprovado quando:

- O comportamento observado corresponde ao resultado esperado.
- A operação é concluída corretamente.
- Os dados são apresentados de maneira consistente.
- Não são identificados erros que impeçam a execução do cenário.
- A persistência ocorre quando necessária.
- O resultado possui confirmação registrada.

Para testes negativos, a aprovação ocorre quando o sistema rejeita corretamente a operação inválida.

Portanto, receber um código HTTP de erro esperado não significa necessariamente reprovação do teste.

---

## 10. Códigos HTTP utilizados na validação

| Código | Significado |
|---|---|
| 200 | Operação realizada com sucesso |
| 201 | Recurso criado |
| 400 | Solicitação inválida |
| 401 | Autenticação necessária ou inválida |
| 403 | Operação não autorizada |
| 404 | Recurso não encontrado |
| 409 | Conflito de registros |
| 413 | Arquivo ou requisição acima do limite |
| 422 | Falha de validação |
| 429 | Excesso de tentativas |
| 500 | Erro interno do servidor |
| 503 | Serviço indisponível |

Os códigos esperados dependem da operação e da versão da API.

---

## 11. Histórico geral das etapas de testes

| Período | Atividade |
|---|---|
| Agosto de 2026 | Validação inicial do cadastro, login e integração com o banco |
| Novembro de 2026 | Desenvolvimento e revisão de perfil, recuperação de senha e navegação |
| Final de novembro de 2026 | Desenvolvimento dos destinos, experiências e planejamento |
| Início de dezembro de 2026 | Integração de favoritos e indicadores |
| 05 a 07/12/2026 | Validação dos favoritos de destinos |
| 07 a 08/12/2026 | Validação inicial dos favoritos de experiências |
| 09/12/2026 | Revisão do planejamento, dashboard e controle financeiro |
| 10 a 12/12/2026 | Ajustes visuais, animações, segurança e revisão da aplicação |
| 14/12/2026 | Consolidação documental dos registros disponíveis |

---

## 12. Testes de cadastro e autenticação

### 12.1 Objetivo

Verificar o cadastro de usuários, a autenticação e a comunicação com o banco de dados.

### 12.2 Registros recuperados

| ID | Cenário | Resultado registrado | Status |
|---|---|---|---|
| AUT01 | Realizar cadastro pelo Swagger | Cadastro realizado | Aprovado |
| AUT02 | Realizar login pela API | Usuário retornado pela API | Aprovado |
| AUT03 | Realizar cadastro pela interface | Integração com backend e banco confirmada | Aprovado |
| AUT04 | Realizar login pela interface | Autenticação e navegação confirmadas | Aprovado |
| AUT05 | Mostrar e ocultar senha | Comportamento confirmado durante o desenvolvimento | Aprovado |
| AUT06 | Realizar logout | Fluxo confirmado durante o desenvolvimento | Aprovado |
| AUT07 | Acessar novamente após logout | Fluxo corrigido e confirmado | Corrigido |
| AUT08 | Informar senha incorreta | Resultado individual não recuperado | Não comprovado |
| AUT09 | Cadastrar e-mail duplicado | Resultado individual não recuperado | Não comprovado |
| AUT10 | Validar sessão na versão final | Necessita verificação específica | Pendente |

Os testes iniciais de autenticação ocorreram antes da implementação de todos os mecanismos atuais de segurança.

A autenticação baseada em sessões persistentes deve ser validada separadamente.

---

## 13. Testes de recuperação de senha

### 13.1 Objetivo

Verificar o processo de recuperação de acesso à conta.

### 13.2 Cenários

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| REC01 | Solicitar recuperação | Processar solicitação | Implementado |
| REC02 | Enviar e-mail de recuperação | Disponibilizar link ao usuário | Não comprovado |
| REC03 | Acessar link válido | Permitir redefinição | Não comprovado |
| REC04 | Informar nova senha válida | Atualizar credencial | Não comprovado |
| REC05 | Utilizar token expirado | Rejeitar solicitação | Pendente |
| REC06 | Reutilizar token utilizado | Rejeitar solicitação | Pendente |
| REC07 | Utilizar token inexistente | Rejeitar solicitação | Pendente |
| REC08 | Realizar login com nova senha | Permitir autenticação | Não comprovado |
| REC09 | Realizar login com senha anterior | Impedir autenticação | Pendente |
| REC10 | Verificar revogação de sessões antigas | Invalidar sessões conforme regra implementada | Pendente |

A recuperação de senha foi desenvolvida durante o projeto, mas não foi recuperado um relatório individual completo de execução desses cenários.

---

## 14. Testes de perfil

### 14.1 Objetivo

Verificar a apresentação, edição e persistência das informações do usuário.

### 14.2 Resultados históricos

Durante uma etapa de desenvolvimento do perfil, foram registrados 23 testes aprovados em um roteiro de 24 verificações.

Entre os comportamentos confirmados estavam:

- Exibição das informações do usuário.
- Edição de informações.
- Atualização de foto.
- Remoção de foto.
- Persistência de alterações.
- Funcionamento do logout.

A verificação de fechamento do modal por clique fora da área de edição permaneceu sem confirmação naquele roteiro.

### 14.3 Registro consolidado

| ID | Cenário | Resultado registrado | Status |
|---|---|---|---|
| PER01 | Exibir informações do usuário | Informações apresentadas | Aprovado |
| PER02 | Editar informações do perfil | Alterações realizadas | Aprovado |
| PER03 | Adicionar foto | Foto apresentada | Aprovado |
| PER04 | Remover foto | Foto removida | Aprovado |
| PER05 | Atualizar página após edição | Informações preservadas | Aprovado |
| PER06 | Realizar logout pelo perfil | Sessão encerrada no fluxo testado | Aprovado |
| PER07 | Abrir modal de edição | Modal funcional | Aprovado |
| PER08 | Fechar modal por clique externo | Resultado não confirmado | Pendente |
| PER09 | Enviar imagem incompatível | Deve rejeitar arquivo | Pendente |
| PER10 | Enviar imagem acima do limite | Deve rejeitar arquivo | Pendente |
| PER11 | Consultar favoritos no perfil | Funcionalidade integrada durante o projeto | Implementado |
| PER12 | Consultar indicadores atualizados | Necessita revisão da versão final | Não comprovado |

O roteiro consolidado apresenta os comportamentos recuperados e não reproduz integralmente os 24 casos históricos.

---

## 15. Testes de favoritos de destinos — API

### 15.1 Identificação

| Informação | Descrição |
|---|---|
| Módulo | Favoritos de destinos |
| Identificação | RTS-FD-API-001 |
| Período | 05 a 07/12/2026 |
| Ferramenta | Swagger UI |
| Tipo | Funcional, integração e regressão |
| Resultado histórico | 11 de 11 verificações aprovadas |

### 15.2 Objetivo

Verificar a inclusão, consulta, exclusão e persistência dos favoritos de destinos, além da integração com os indicadores do dashboard e os favoritos de experiências.

### 15.3 Resultados obtidos

| ID | Teste realizado | Resultado obtido | Status |
|---|---|---|---|
| FDA01 | Adicionar Gramado aos favoritos | HTTP 201 e registro criado | Aprovado |
| FDA02 | Consultar favoritos do usuário | HTTP 200 e destino retornado | Aprovado |
| FDA03 | Adicionar o mesmo destino novamente | HTTP 409 | Aprovado |
| FDA04 | Informar identificador de destino inválido | HTTP 422 | Aprovado |
| FDA05 | Utilizar identificador de usuário inexistente | HTTP 404 | Aprovado |
| FDA06 | Consultar favoritos de usuários diferentes | Separação dos registros confirmada | Aprovado |
| FDA07 | Consultar indicadores do dashboard | Favoritos de destinos e experiências contabilizados | Aprovado |
| FDA08 | Remover Gramado dos favoritos | HTTP 200 | Aprovado |
| FDA09 | Consultar favoritos após exclusão | Destino removido da listagem | Aprovado |
| FDA10 | Executar ciclo de favoritos de experiências | Inclusão, rejeição de duplicidade e remoção confirmadas | Aprovado |
| FDA11 | Verificar regressão entre os tipos de favoritos | Funcionalidades preservadas | Aprovado |

### 15.4 Resultado quantitativo

| Indicador | Quantidade |
|---|---:|
| Verificações planejadas | 11 |
| Verificações aprovadas | 11 |
| Verificações reprovadas ao final do roteiro | 0 |
| Aproveitamento do roteiro | 100% |

### 15.5 Considerações

Os resultados demonstraram o funcionamento do módulo de favoritos de destinos na versão submetida ao roteiro.

Foi identificada uma diferença entre os códigos utilizados para rejeição de duplicidade:

- Favoritos de destinos: HTTP 409.
- Favoritos de experiências: HTTP 400.

A diferença foi registrada como oportunidade de padronização da API.

Os códigos apresentados correspondem à versão testada naquele período.

---

## 16. Testes de favoritos de destinos — Interface

### 16.1 Identificação

| Informação | Descrição |
|---|---|
| Módulo | Favoritos de destinos |
| Identificação | RTS-FD-FRONT-001 |
| Período | 05 a 07/12/2026 |
| Tipo | Funcional, interface, integração e regressão |
| Resultado histórico | 14 de 14 verificações aprovadas |

### 16.2 Resultados obtidos

| ID | Teste realizado | Resultado obtido | Status |
|---|---|---|---|
| FDF01 | Acessar destino não favoritado | Ícone apresentado no estado inicial | Aprovado |
| FDF02 | Favoritar Gramado | Ícone atualizado e mensagem apresentada | Aprovado |
| FDF03 | Atualizar a página | Estado favoritado preservado | Aprovado |
| FDF04 | Consultar registro pelo Swagger | Favorito confirmado na API | Aprovado |
| FDF05 | Desfavoritar destino | Ícone atualizado e mensagem apresentada | Aprovado |
| FDF06 | Consultar registro após remoção | Ausência do favorito confirmada | Aprovado |
| FDF07 | Favoritar múltiplos destinos | Gramado, Salvador e Porto de Galinhas registrados | Aprovado |
| FDF08 | Utilizar contas diferentes | Favoritos separados por usuário | Aprovado |
| FDF09 | Realizar cliques rápidos | Não foram observados registros duplicados | Aprovado |
| FDF10 | Desligar o backend durante a operação | Mensagem de erro apresentada e estado preservado | Aprovado |
| FDF11 | Consultar dashboard | Indicador de favoritos atualizado | Aprovado |
| FDF12 | Executar roteiro de regressão | Funcionalidades verificadas preservadas | Aprovado |
| FDF13 | Verificar interface em 375 pixels | Roteiro responsivo aprovado | Aprovado |
| FDF14 | Realizar verificação final do módulo | Funcionamento confirmado | Aprovado |

### 16.3 Resultado quantitativo

| Indicador | Quantidade |
|---|---:|
| Verificações planejadas | 14 |
| Verificações aprovadas | 14 |
| Verificações reprovadas ao final do roteiro | 0 |
| Aproveitamento do roteiro | 100% |

### 16.4 Considerações

O módulo apresentou comportamento satisfatório nos cenários executados.

Foram verificadas a comunicação com a API, a persistência, a atualização visual, a separação entre usuários e a recuperação da interface diante de falhas de comunicação.

O teste com largura de 375 pixels foi específico para o módulo avaliado, não representando aprovação responsiva de todas as páginas.

---

## 17. Testes de favoritos de experiências

### 17.1 Identificação

| Informação | Descrição |
|---|---|
| Módulo | Favoritos de experiências |
| Identificação | RTS-FE-001 |
| Período | 07 a 08/12/2026 |
| Tipo | Funcional e integração |
| Roteiro planejado | 15 verificações |
| Confirmações individuais recuperadas | 4 |

### 17.2 Resultados confirmados

| ID | Teste realizado | Resultado obtido | Status |
|---|---|---|---|
| FEX01 | Verificar apresentação da experiência | Publicação, autor, avaliação e gasto apresentados | Aprovado |
| FEX02 | Favoritar experiência | Ícone atualizado e mensagem de sucesso apresentada | Aprovado |
| FEX03 | Atualizar a página com Ctrl+F5 | Estado favoritado preservado | Aprovado |
| FEX04 | Consultar favoritos pelo Swagger | Experiência associada ao usuário retornada | Aprovado |

### 17.3 Cenários complementares

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| FEX05 | Desfavoritar experiência pela interface | Remover favorito | Não comprovado |
| FEX06 | Atualizar página após remoção | Preservar estado desfavoritado | Não comprovado |
| FEX07 | Favoritar múltiplas experiências | Armazenar registros distintos | Não comprovado |
| FEX08 | Utilizar contas diferentes | Separar favoritos | Não comprovado |
| FEX09 | Realizar cliques rápidos | Evitar duplicidade | Não comprovado |
| FEX10 | Desligar backend | Apresentar mensagem de erro | Não comprovado |
| FEX11 | Consultar dashboard | Atualizar indicador | Não comprovado |
| FEX12 | Consultar favoritos no perfil | Apresentar experiências favoritas | Não comprovado |
| FEX13 | Verificar interface em tela reduzida | Preservar usabilidade | Não comprovado |
| FEX14 | Executar regressão de publicação e edição | Preservar funcionalidades | Não comprovado |
| FEX15 | Executar ciclo completo pela interface | Inclusão e remoção consistentes | Não comprovado |

Os cenários complementares foram reorganizados para esta documentação e não representam necessariamente a ordem exata do roteiro original.

### 17.4 Resultado quantitativo

| Indicador | Quantidade |
|---|---:|
| Verificações planejadas | 15 |
| Confirmações individuais | 4 |
| Verificações sem confirmação individual | 11 |
| Cobertura documental confirmada | 26,7% |

A cobertura de 26,7% não representa taxa de funcionamento da funcionalidade.

Esse percentual indica exclusivamente a quantidade de verificações com confirmação individual recuperada em relação ao roteiro planejado.

Também houve confirmação geral de funcionamento pelo Swagger durante o desenvolvimento, sem registro individual suficiente para classificar os demais casos como aprovados.

---

## 18. Testes de planejamento de viagens

### 18.1 Objetivo

Verificar a criação, organização, consulta e manutenção dos planejamentos de viagem.

### 18.2 Registros e cenários

| ID | Cenário | Resultado registrado ou esperado | Status |
|---|---|---|---|
| PLA01 | Abrir área de planejamento | Acesso à funcionalidade confirmado após correção | Corrigido |
| PLA02 | Criar planejamento | Criação confirmada | Aprovado |
| PLA03 | Consultar planejamento no dashboard | Funcionamento confirmado na etapa avaliada | Aprovado |
| PLA04 | Criar múltiplos planejamentos | Permitir registros sem limite de quantidade definido pela regra de negócio | Implementado |
| PLA05 | Editar planejamento | Atualizar informações | Não comprovado |
| PLA06 | Excluir planejamento | Remover registro autorizado | Não comprovado |
| PLA07 | Atualizar página | Preservar planejamentos | Não comprovado |
| PLA08 | Consultar planejamento de outra conta | Impedir acesso indevido | Pendente |
| PLA09 | Informar datas incompatíveis | Rejeitar informações inválidas | Pendente |
| PLA10 | Informar valores financeiros inválidos | Rejeitar informações inválidas | Pendente |

O planejamento foi registrado como funcional durante o desenvolvimento.

As operações individuais devem ser novamente verificadas na versão final quando não houver evidência específica recuperada.

---

## 19. Testes de controle financeiro

### 19.1 Objetivo

Verificar o acompanhamento de despesas, orçamentos e indicadores financeiros.

### 19.2 Cenários

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| FIN01 | Definir orçamento | Registrar valor planejado | Implementado |
| FIN02 | Registrar despesa | Atualizar informações financeiras | Implementado |
| FIN03 | Consultar total de despesas | Apresentar valor correspondente | Implementado |
| FIN04 | Consultar saldo disponível | Apresentar diferença entre orçamento e despesas | Implementado |
| FIN05 | Permanecer abaixo de 80% do orçamento | Apresentar estado correspondente | Não comprovado |
| FIN06 | Atingir de 80% a menos de 100% | Apresentar alerta de aproximação | Não comprovado |
| FIN07 | Atingir 100% do orçamento | Informar orçamento atingido | Não comprovado |
| FIN08 | Ultrapassar 100% do orçamento | Informar orçamento excedido | Pendente |
| FIN09 | Registrar nova despesa após ultrapassar orçamento | Permitir continuidade do acompanhamento | Implementado |
| FIN10 | Informar valor negativo | Rejeitar valor inválido | Pendente |

Os alertas financeiros foram incorporados ao backend e ao dashboard.

O cenário de ultrapassagem do orçamento não possui confirmação individual recuperada.

---

## 20. Testes da calculadora de viagens

### 20.1 Objetivo

Verificar a coerência das estimativas financeiras geradas a partir das informações fornecidas pelo usuário.

### 20.2 Roteiro complementar

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| CAL01 | Simular viagem individual | Gerar estimativa correspondente | Pendente |
| CAL02 | Simular viagem familiar | Considerar quantidade de viajantes | Pendente |
| CAL03 | Informar adultos e crianças | Processar composição da viagem | Pendente |
| CAL04 | Alterar duração da viagem | Atualizar estimativa | Pendente |
| CAL05 | Selecionar hospedagem | Considerar custos correspondentes | Pendente |
| CAL06 | Informar hospedagem gratuita | Aplicar regra de gratuidade | Pendente |
| CAL07 | Selecionar transporte | Considerar custo correspondente | Pendente |
| CAL08 | Selecionar passeios | Considerar atividades escolhidas | Pendente |
| CAL09 | Informar valores personalizados | Processar valores válidos | Pendente |
| CAL10 | Informar datas inválidas | Rejeitar solicitação | Pendente |
| CAL11 | Informar valores negativos | Rejeitar solicitação | Pendente |
| CAL12 | Informar quantidade inválida de viajantes | Rejeitar solicitação | Pendente |
| CAL13 | Verificar arredondamento monetário | Apresentar valores coerentes | Pendente |
| CAL14 | Comparar estimativa com despesas registradas | Apresentar informações consistentes | Pendente |

O código possui estruturas de validação relacionadas à calculadora.

Entretanto, a análise dessas estruturas não substitui a execução dos testes.

---

## 21. Testes de destinos turísticos

### 21.1 Objetivo

Verificar a apresentação das informações turísticas disponibilizadas pela plataforma.

| ID | Cenário | Resultado registrado ou esperado | Status |
|---|---|---|---|
| DES01 | Acessar listagem de destinos | Destinos apresentados | Aprovado |
| DES02 | Acessar detalhes de destino | Página de detalhes apresentada | Aprovado |
| DES03 | Consultar informações turísticas | Conteúdo disponibilizado | Implementado |
| DES04 | Consultar pontos turísticos | Informações apresentadas conforme cadastro | Implementado |
| DES05 | Consultar estimativas de gastos | Estimativas disponibilizadas | Implementado |
| DES06 | Consultar estimativas individuais e familiares | Comparação disponibilizada | Implementado |
| DES07 | Favoritar destino | Inclusão confirmada | Aprovado |
| DES08 | Remover destino dos favoritos | Remoção confirmada | Aprovado |
| DES09 | Publicar avaliação de destino | Registrar avaliação válida | Implementado |
| DES10 | Informar avaliação inválida | Rejeitar valor | Pendente |
| DES11 | Verificar carregamento de todas as imagens | Apresentar imagens correspondentes | Não comprovado |
| DES12 | Verificar os nove destinos da versão final | Confirmar conteúdo e navegação | Pendente |

As estimativas financeiras são referências de planejamento e não garantias de preços praticados por fornecedores.

---

## 22. Testes de experiências de viagem

### 22.1 Objetivo

Verificar a publicação, consulta e manutenção das experiências compartilhadas pelos usuários.

| ID | Cenário | Resultado registrado ou esperado | Status |
|---|---|---|---|
| EXP01 | Acessar listagem de experiências | Publicações apresentadas | Aprovado |
| EXP02 | Publicar experiência de teste | Registro criado | Aprovado |
| EXP03 | Consultar autor da publicação | Autor apresentado | Aprovado |
| EXP04 | Consultar avaliação da experiência | Estrelas apresentadas | Aprovado |
| EXP05 | Consultar gasto informado | Valor apresentado | Aprovado |
| EXP06 | Favoritar experiência | Operação confirmada | Aprovado |
| EXP07 | Atualizar página após favoritar | Estado preservado | Aprovado |
| EXP08 | Editar experiência própria | Atualizar publicação | Implementado |
| EXP09 | Excluir experiência própria | Remover publicação | Implementado |
| EXP10 | Editar experiência de outro usuário | Impedir alteração | Pendente |
| EXP11 | Excluir experiência de outro usuário | Impedir exclusão | Pendente |
| EXP12 | Publicar comentário | Registrar comentário válido | Implementado |
| EXP13 | Informar avaliação superior a 5 | Rejeitar valor | Pendente |
| EXP14 | Enviar imagem inválida | Rejeitar arquivo | Pendente |
| EXP15 | Publicar relato incompatível com as regras | Rejeitar solicitação | Pendente |

As confirmações relacionadas aos favoritos também aparecem no roteiro específico do módulo.

Esses registros não devem ser somados novamente para calcular uma taxa global de aprovação.

---

## 23. Testes de dicas de viagem

### 23.1 Objetivo

Verificar a apresentação e a organização dos conteúdos informativos.

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| DIC01 | Acessar página de dicas | Apresentar conteúdos | Implementado |
| DIC02 | Pesquisar por palavra-chave | Apresentar resultados correspondentes | Implementado |
| DIC03 | Selecionar categoria | Filtrar conteúdos | Implementado |
| DIC04 | Pesquisar sem resultados | Apresentar estado vazio | Implementado |
| DIC05 | Pesquisar palavras com acentos | Processar pesquisa normalizada | Implementado |
| DIC06 | Abrir conteúdo completo | Apresentar dica correspondente | Não comprovado |
| DIC07 | Verificar navegação por teclado | Permitir utilização dos controles | Pendente |
| DIC08 | Verificar tela reduzida | Preservar legibilidade | Pendente |

---

## 24. Testes do dashboard

### 24.1 Objetivo

Verificar a centralização e atualização das informações relacionadas à conta do usuário.

| ID | Cenário | Resultado registrado ou esperado | Status |
|---|---|---|---|
| DAS01 | Acessar dashboard autenticado | Página apresentada | Aprovado |
| DAS02 | Consultar planejamentos | Informações apresentadas | Aprovado |
| DAS03 | Consultar indicador de favoritos | Contabilização confirmada | Aprovado |
| DAS04 | Favoritar destino e retornar ao dashboard | Indicador atualizado | Aprovado |
| DAS05 | Consultar orçamento | Apresentar informações financeiras | Implementado |
| DAS06 | Consultar despesas | Apresentar informações registradas | Implementado |
| DAS07 | Consultar experiências | Apresentar indicador correspondente | Implementado |
| DAS08 | Acessar sem registros | Apresentar estado inicial adequado | Não comprovado |
| DAS09 | Verificar falha na comunicação com a API | Apresentar tratamento de erro | Pendente |
| DAS10 | Consultar dados de contas diferentes | Preservar separação das informações | Pendente |

---

## 25. Testes de interface e navegação

| ID | Cenário | Resultado registrado ou esperado | Status |
|---|---|---|---|
| NAV01 | Navegar entre página inicial e login | Fluxo confirmado | Aprovado |
| NAV02 | Navegar entre cadastro e autenticação | Fluxo confirmado | Aprovado |
| NAV03 | Acessar perfil após autenticação | Fluxo confirmado durante o desenvolvimento | Aprovado |
| NAV04 | Acessar detalhes de destino | Navegação confirmada | Aprovado |
| NAV05 | Abrir formulário de planejamento | Funcionamento confirmado após ajuste | Corrigido |
| NAV06 | Abrir modal de perfil | Funcionamento confirmado | Aprovado |
| NAV07 | Verificar animações de entrada | Aprovação visual em etapas de desenvolvimento | Aprovado |
| NAV08 | Verificar animação da página inicial | Aprovação visual registrada | Aprovado |
| NAV09 | Verificar transições entre todas as páginas | Preservar navegação sem interrupções | Pendente |
| NAV10 | Verificar menu em todas as páginas | Preservar opções correspondentes à sessão | Pendente |
| NAV11 | Verificar links do rodapé | Direcionar corretamente | Pendente |
| NAV12 | Verificar estados de carregamento | Apresentar retorno visual adequado | Pendente |

---

## 26. Testes de responsividade

### 26.1 Objetivo

Verificar a adaptação da aplicação a diferentes tamanhos de tela.

### 26.2 Critérios

- Ausência de sobreposição inadequada.
- Legibilidade dos textos.
- Funcionamento dos botões.
- Organização dos cards.
- Adequação dos formulários.
- Navegação utilizável.
- Preservação das funcionalidades.
- Ausência de rolagem horizontal indevida.

### 26.3 Registro

| ID | Cenário | Resultado | Status |
|---|---|---|---|
| RES01 | Favoritos de destinos em 375 px | Roteiro aprovado | Aprovado |
| RES02 | Página inicial em tela reduzida | Necessita validação final | Pendente |
| RES03 | Login e cadastro em tela reduzida | Necessita validação final | Pendente |
| RES04 | Perfil em tela reduzida | Necessita validação final | Pendente |
| RES05 | Dashboard em tela reduzida | Necessita validação final | Pendente |
| RES06 | Experiências em tela reduzida | Necessita validação final | Pendente |
| RES07 | Calculadora em tela reduzida | Necessita validação final | Pendente |
| RES08 | Dicas em tela reduzida | Necessita validação final | Pendente |
| RES09 | Menu em diferentes dimensões | Necessita validação final | Pendente |
| RES10 | Interface em tablets | Necessita validação final | Pendente |

---

## 27. Testes de segurança

### 27.1 Objetivo

Verificar a efetividade dos mecanismos de segurança identificados no código-fonte.

Os cenários abaixo complementam a documentação de segurança e não constituem declaração de aprovação.

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| SEG-T01 | Cadastrar senha inferior ao mínimo | HTTP 422 | Pendente |
| SEG-T02 | Cadastrar senha comum bloqueada | HTTP 422 | Pendente |
| SEG-T03 | Consultar armazenamento de nova senha | Credencial protegida por hash | Pendente |
| SEG-T04 | Acessar rota privada sem sessão | HTTP 401 | Pendente |
| SEG-T05 | Utilizar sessão expirada | HTTP 401 | Pendente |
| SEG-T06 | Utilizar sessão revogada | HTTP 401 | Pendente |
| SEG-T07 | Acessar recurso privado de outro usuário | HTTP 403 | Pendente |
| SEG-T08 | Alterar dados sem token CSRF | HTTP 403 | Pendente |
| SEG-T09 | Enviar token CSRF incorreto | HTTP 403 | Pendente |
| SEG-T10 | Enviar origem não autorizada | HTTP 403 | Pendente |
| SEG-T11 | Ultrapassar limite de tentativas | HTTP 429 | Pendente |
| SEG-T12 | Enviar arquivo incompatível | HTTP 400 | Pendente |
| SEG-T13 | Enviar imagem acima do limite | HTTP 413 | Pendente |
| SEG-T14 | Enviar requisição acima do limite declarado | HTTP 413 | Pendente |
| SEG-T15 | Informar dados incompatíveis com o schema | HTTP 422 | Pendente |
| SEG-T16 | Verificar revogação no logout | Sessão invalidada | Pendente |
| SEG-T17 | Verificar cookies em produção | Propriedades de segurança aplicadas | Pendente |
| SEG-T18 | Verificar cabeçalhos HTTP | Cabeçalhos esperados presentes | Pendente |
| SEG-T19 | Verificar registro de eventos | Evento registrado sem exposição de credenciais | Pendente |
| SEG-T20 | Solicitar exclusão de conta | Aplicar regras de autenticação e confirmação | Pendente |

A existência das funções correspondentes no código-fonte comprova sua implementação, mas não a cobertura integral das rotas nem sua efetividade em todos os cenários.

---

## 28. Testes de autenticação social

### 28.1 Objetivo

Verificar as integrações OAuth com Google e Facebook.

| ID | Cenário | Resultado esperado | Status |
|---|---|---|---|
| OAU01 | Iniciar autenticação Google | Redirecionar ao provedor | Pendente |
| OAU02 | Concluir autenticação Google | Validar identidade e criar sessão | Pendente |
| OAU03 | Iniciar autenticação Facebook | Redirecionar ao provedor | Pendente |
| OAU04 | Concluir autenticação Facebook | Validar identidade e criar sessão | Pendente |
| OAU05 | Utilizar estado OAuth inválido | Rejeitar autenticação | Pendente |
| OAU06 | Utilizar estado OAuth expirado | Rejeitar autenticação | Pendente |
| OAU07 | Reutilizar estado OAuth | Rejeitar solicitação | Pendente |
| OAU08 | Utilizar nonce Google incompatível | Rejeitar token | Pendente |
| OAU09 | Vincular identidade de outra conta | Impedir associação | Pendente |
| OAU10 | Utilizar e-mail social em conflito | Impedir vinculação automática indevida | Pendente |
| OAU11 | Informar redirecionamento incompatível | Utilizar destino autorizado | Pendente |
| OAU12 | Solicitar provedor não configurado | HTTP 503 | Pendente |

Os mecanismos de autenticação social estão presentes no código analisado.

Não foi recuperado um relatório individual de execução completa desses fluxos.

---

## 29. Testes de persistência

| ID | Cenário | Resultado registrado | Status |
|---|---|---|---|
| PST01 | Cadastrar usuário e consultar registro | Persistência confirmada durante o desenvolvimento | Aprovado |
| PST02 | Atualizar informações do perfil | Alterações preservadas | Aprovado |
| PST03 | Atualizar página após favoritar destino | Favorito preservado | Aprovado |
| PST04 | Consultar favorito de destino pela API | Registro confirmado | Aprovado |
| PST05 | Atualizar página após favoritar experiência | Favorito preservado | Aprovado |
| PST06 | Consultar favorito de experiência pela API | Registro confirmado | Aprovado |
| PST07 | Consultar banco ativo da versão final | Estrutura e registros existentes identificados | Aprovado |
| PST08 | Reiniciar servidor e consultar todos os módulos | Resultado não recuperado | Pendente |
| PST09 | Restaurar banco a partir de backup | Necessita procedimento de validação | Pendente |

Em uma verificação realizada em 12/12/2026, foi identificado um banco ativo contendo 16 tabelas e registros de usuários.

Essa consulta confirmou a existência de dados persistidos naquele banco, mas não constitui validação individual de todas as tabelas ou operações.

---

## 30. Testes de tratamento de erros

| ID | Cenário | Resultado registrado ou esperado | Status |
|---|---|---|---|
| ERR01 | Favoritar destino duplicado | Operação rejeitada com HTTP 409 | Aprovado |
| ERR02 | Favoritar experiência duplicada | Operação rejeitada com HTTP 400 na versão testada | Aprovado |
| ERR03 | Informar destino inválido | HTTP 422 | Aprovado |
| ERR04 | Informar usuário inexistente no roteiro de favoritos | HTTP 404 | Aprovado |
| ERR05 | Desligar backend durante inclusão de favorito | Mensagem apresentada e estado preservado | Aprovado |
| ERR06 | Realizar cliques rápidos em favorito de destino | Duplicidade não observada | Aprovado |
| ERR07 | Enviar formulário inválido | Apresentar mensagem de validação | Pendente |
| ERR08 | Simular falha no serviço SMTP | Tratar indisponibilidade | Pendente |
| ERR09 | Simular falha no provedor OAuth | Tratar indisponibilidade | Pendente |
| ERR10 | Simular falha de conexão com banco | Tratar erro sem exposição de credenciais | Pendente |

---

## 31. Registro de problemas identificados

Durante o desenvolvimento, foram identificados problemas de integração, apresentação visual, persistência e navegação.

| ID | Problema identificado | Ação realizada | Situação registrada |
|---|---|---|---|
| BUG01 | Falha de comunicação em requisição OPTIONS | Revisão da comunicação frontend e backend | Correção confirmada |
| BUG02 | Problemas no fluxo de logout e novo login | Revisão do gerenciamento de acesso | Correção confirmada na etapa |
| BUG03 | Imagens de destinos não apresentadas | Correção dos caminhos de arquivos | Correção confirmada na etapa |
| BUG04 | Botão de planejamento não abria corretamente | Revisão do evento e da interface | Correção confirmada |
| BUG05 | Diferença nos códigos de duplicidade dos favoritos | Registro para padronização | Revisão necessária |
| BUG06 | Espaçamento excessivo no relato de experiências | Identificação do problema visual | Correção final não comprovada |
| BUG07 | Animações provocavam piscadas na interface | Revisão das animações | Melhorias confirmadas visualmente |
| BUG08 | Menu desaparecia durante transições | Revisão dos efeitos de entrada | Revisão final necessária |
| BUG09 | Banco selecionado sem tabelas | Identificação de cópias válidas do banco | Banco ativo localizado |
| BUG10 | Funcionamento diferente entre acesso local e compartilhado | Revisão de origem e configuração de acesso | Validação externa pendente |

Os registros foram consolidados retrospectivamente e representam problemas observados em diferentes versões do projeto.

---

## 32. Processo de correção de defeitos

```mermaid
flowchart TD
    A["Identificar falha"] --> B["Reproduzir comportamento"]
    B --> C["Analisar interface e requisições"]
    C --> D["Identificar componente responsável"]
    D --> E["Realizar alteração"]
    E --> F["Reexecutar cenário"]
    F --> G{"Falha corrigida?"}
    G -->|Não| C
    G -->|Sim| H["Verificar funcionalidades relacionadas"]
    H --> I["Registrar resultado"]
```

O processo de correção envolveu a análise dos componentes responsáveis, a realização de ajustes e a repetição das verificações quando possível.

---

## 33. Indicadores consolidados dos roteiros históricos

Os seguintes roteiros possuem quantitativos históricos recuperados:

| Roteiro | Planejados | Aprovados individualmente | Sem confirmação |
|---|---:|---:|---:|
| Perfil | 24 | 23 | 1 |
| Favoritos de destinos — API | 11 | 11 | 0 |
| Favoritos de destinos — Interface | 14 | 14 | 0 |
| Favoritos de experiências — Interface | 15 | 4 | 11 |
| Total | 64 | 52 | 12 |

### 33.1 Indicadores

| Indicador | Resultado |
|---|---:|
| Verificações nos quatro roteiros | 64 |
| Aprovações registradas | 52 |
| Verificações sem confirmação individual | 12 |
| Proporção de aprovações registradas | 81,25% |
| Proporção sem confirmação individual | 18,75% |

```mermaid
pie showData
    title Resultados documentados dos quatro roteiros
    "Aprovações registradas" : 52
    "Sem confirmação individual" : 12
```

### 33.2 Interpretação dos resultados

Os indicadores representam exclusivamente os quatro roteiros históricos apresentados.

Não representam:

- Percentual de conclusão do TripInsight.
- Cobertura total dos requisitos.
- Cobertura de código.
- Taxa global de funcionamento.
- Aprovação integral da versão final.
- Resultado de auditoria de segurança.

As verificações sem confirmação individual não foram classificadas como reprovadas.

---

## 34. Matriz de rastreabilidade

A matriz relaciona grupos de requisitos aos respectivos roteiros de validação.

| Requisito ou grupo funcional | Roteiro relacionado |
|---|---|
| Cadastro e autenticação | AUT |
| Recuperação de senha | REC |
| Perfil | PER |
| Destinos turísticos | DES |
| Favoritos de destinos | FDA e FDF |
| Favoritos de experiências | FEX |
| Planejamento de viagens | PLA |
| Controle financeiro | FIN |
| Calculadora | CAL |
| Experiências | EXP |
| Dicas | DIC |
| Dashboard | DAS |
| Navegação | NAV |
| Responsividade | RES |
| Segurança | SEG-T |
| Autenticação social | OAU |
| Persistência | PST |
| Tratamento de erros | ERR |

A especificação dos requisitos está disponível no documento `requisitos.md`.

Os mecanismos de segurança e os cenários complementares estão detalhados em `seguranca.md`.

---

## 35. Evidências de testes

As evidências de testes podem ser constituídas por:

- Capturas de tela do Swagger.
- Respostas JSON da API.
- Capturas da interface.
- Registros de mensagens de sucesso.
- Registros de mensagens de erro.
- Consultas ao banco de dados.
- Capturas de testes responsivos.
- Gravações de funcionamento.
- Registros de execução de testes.
- Histórico de alterações no Git.

### 35.1 Organização recomendada

```text
docs/
└── evidencias/
    ├── README.md
    ├── autenticacao/
    ├── perfil/
    ├── favoritos-destinos/
    ├── favoritos-experiencias/
    ├── planejamento/
    ├── controle-financeiro/
    ├── calculadora/
    ├── seguranca/
    └── responsividade/
```

A estrutura representa uma proposta de organização.

Os arquivos devem ser adicionados somente quando existirem evidências correspondentes.

### 35.2 Identificação recomendada

| Identificador | Evidência correspondente |
|---|---|
| EVD01 | Cadastro realizado pelo Swagger |
| EVD02 | Autenticação realizada |
| EVD03 | Atualização de perfil |
| EVD04 | Inclusão de destino favorito |
| EVD05 | Rejeição de favorito duplicado |
| EVD06 | Consulta de favoritos pela API |
| EVD07 | Remoção de destino favorito |
| EVD08 | Atualização do dashboard |
| EVD09 | Inclusão de experiência favorita |
| EVD10 | Persistência após atualização da página |
| EVD11 | Tratamento de falha de comunicação |
| EVD12 | Teste responsivo em 375 pixels |
| EVD13 | Criação de planejamento |
| EVD14 | Funcionamento do controle financeiro |
| EVD15 | Funcionamento da calculadora |
| EVD16 | Validação de mecanismos de segurança |

Os identificadores são reservados para organização das evidências e não significam que os arquivos já estejam anexados.

### 35.3 Proteção de informações nas evidências

As evidências não devem expor:

- Senhas.
- Tokens de autenticação.
- Tokens CSRF.
- Cookies de sessão.
- Credenciais OAuth.
- Segredos de aplicações.
- Credenciais SMTP.
- Informações pessoais desnecessárias.
- Conteúdo do arquivo `.env`.

Sempre que necessário, informações pessoais devem ser ocultadas antes da publicação.

---

## 36. Modelo de registro individual de teste

| Campo | Preenchimento |
|---|---|
| Identificador | Código único do teste |
| Módulo | Funcionalidade avaliada |
| Requisito relacionado | Identificador do requisito |
| Data e horário | Momento da execução |
| Responsável | Integrante que realizou o teste |
| Versão | Versão ou commit avaliado |
| Ambiente | Local ou produção |
| Pré-condições | Condições necessárias |
| Dados de entrada | Informações utilizadas |
| Procedimento | Etapas realizadas |
| Resultado esperado | Comportamento previsto |
| Resultado obtido | Comportamento observado |
| Classificação | Aprovado ou reprovado |
| Evidência | Arquivo ou registro correspondente |
| Observações | Informações complementares |

---

## 37. Exemplo de registro de teste executado

### RTS-FD-API-001 — Inclusão de favorito

| Campo | Descrição |
|---|---|
| Projeto | TripInsight |
| Identificador | FDA01 |
| Módulo | Favoritos de destinos |
| Período | 05 a 07/12/2026 |
| Ambiente | Desenvolvimento local |
| Ferramenta | Swagger UI |
| Tipo | Teste funcional e de integração |
| Pré-condição | Usuário existente e destino válido |
| Entrada | Identificador do usuário e slug `gramado` |
| Resultado esperado | Criar favorito e retornar HTTP 201 |
| Resultado obtido | HTTP 201 e registro criado |
| Classificação | Aprovado |

### Procedimento

1. Iniciar o backend.
2. Acessar o Swagger UI.
3. Localizar a operação de inclusão de favoritos de destinos.
4. Informar o identificador do usuário utilizado no teste.
5. Informar o destino Gramado.
6. Executar a requisição.
7. Verificar a resposta.
8. Consultar a listagem de favoritos.

### Considerações

O resultado foi confirmado durante o desenvolvimento.

O procedimento descrito corresponde à versão histórica da API. Na versão atual, devem ser consideradas as exigências de autenticação e proteção CSRF.

---

## 38. Exemplo de teste negativo executado

### RTS-FD-API-002 — Favorito duplicado

| Campo | Descrição |
|---|---|
| Projeto | TripInsight |
| Identificador | FDA03 |
| Módulo | Favoritos de destinos |
| Ambiente | Desenvolvimento local |
| Ferramenta | Swagger UI |
| Tipo | Teste negativo |
| Pré-condição | Destino já favoritado |
| Entrada | Mesmo usuário e mesmo destino |
| Resultado esperado | Rejeitar duplicidade |
| Resultado obtido | HTTP 409 |
| Classificação | Aprovado |

### Considerações

O retorno de erro representa o comportamento esperado, pois a regra de negócio impede a inclusão duplicada do mesmo destino para determinado usuário.

---

## 39. Exemplo de teste de integração executado

### RTS-FD-FRONT-001 — Atualização do dashboard

| Campo | Descrição |
|---|---|
| Projeto | TripInsight |
| Identificador | FDF11 |
| Módulo | Favoritos e dashboard |
| Tipo | Teste de integração |
| Pré-condição | Usuário autenticado |
| Procedimento | Favoritar destino e consultar dashboard |
| Resultado esperado | Atualizar indicador de favoritos |
| Resultado obtido | Indicador atualizado |
| Classificação | Aprovado |

### Componentes envolvidos

```mermaid
sequenceDiagram
    actor U as Usuário
    participant F as Frontend
    participant A as API
    participant B as Banco de dados
    participant D as Dashboard

    U->>F: Favorita destino
    F->>A: Envia solicitação
    A->>B: Registra favorito
    B-->>A: Confirma registro
    A-->>F: Retorna sucesso
    U->>D: Acessa dashboard
    D->>A: Solicita indicadores
    A->>B: Consulta favoritos
    B-->>A: Retorna informações
    A-->>D: Retorna indicador atualizado
    D-->>U: Apresenta quantidade
```

---

## 40. Roteiro recomendado de validação final

Antes de uma publicação ou entrega definitiva, recomenda-se executar um fluxo integrado.

### Etapa 1 — Acesso

- Acessar página inicial.
- Criar conta.
- Realizar login.
- Verificar sessão.
- Consultar perfil.

### Etapa 2 — Destinos

- Consultar destinos.
- Abrir detalhes.
- Consultar informações turísticas.
- Favoritar destino.
- Consultar favoritos.

### Etapa 3 — Planejamento

- Criar planejamento.
- Informar datas e viajantes.
- Utilizar calculadora.
- Definir orçamento.
- Consultar planejamento no dashboard.

### Etapa 4 — Controle financeiro

- Registrar despesas.
- Consultar valores acumulados.
- Verificar saldo.
- Verificar alertas financeiros.

### Etapa 5 — Experiências

- Publicar experiência.
- Informar avaliação.
- Informar gasto.
- Favoritar experiência.
- Verificar comentários e avaliações disponíveis.

### Etapa 6 — Perfil

- Atualizar informações.
- Alterar foto.
- Consultar indicadores.
- Consultar favoritos.

### Etapa 7 — Segurança

- Verificar sessão.
- Verificar proteção de operações privadas.
- Realizar logout.
- Tentar acessar recurso protegido.
- Verificar recuperação de senha.

### Etapa 8 — Revisão

- Verificar persistência.
- Verificar responsividade.
- Verificar mensagens de erro.
- Verificar navegação.
- Registrar evidências.

---

## 41. Testes automatizados e cobertura

Os registros recuperados correspondem predominantemente a testes manuais, testes de API pelo Swagger e verificações realizadas diretamente na interface.

Não foi recuperado um relatório de execução de suíte automatizada contendo métricas de cobertura de código.

Como evolução, podem ser utilizados:

- Pytest.
- FastAPI TestClient.
- Playwright.
- Testes automatizados de integração.
- Testes automatizados de regressão.
- Ferramentas de análise de cobertura.

A adoção dessas ferramentas é apresentada como recomendação, não como funcionalidade já comprovadamente incorporada ao projeto.

---

## 42. Testes de desempenho

Não foi recuperado um relatório formal de testes de carga, estresse ou desempenho.

Portanto, não são declarados indicadores de:

- Tempo médio de resposta.
- Capacidade máxima de usuários simultâneos.
- Quantidade máxima de requisições por segundo.
- Disponibilidade percentual.
- Consumo médio de recursos.

Esses indicadores dependem da infraestrutura e da execução de testes específicos.

---

## 43. Testes em ambiente de produção

Os resultados históricos documentados foram obtidos principalmente em ambiente de desenvolvimento.

Para comprovar o funcionamento em produção, devem ser verificados:

- Disponibilidade do endereço público.
- Comunicação entre frontend e backend.
- Persistência do banco de dados.
- Configuração HTTPS.
- Cookies de autenticação.
- Origens autorizadas.
- Integrações OAuth.
- Serviço de e-mail.
- Armazenamento de imagens.
- Funcionamento em diferentes dispositivos.

A existência de uma execução local não comprova a disponibilidade pública da aplicação.

---

## 44. Classificação geral dos resultados

Os roteiros históricos com resultados recuperados demonstram funcionamento satisfatório das funcionalidades submetidas aos respectivos testes.

Destacam-se:

- Integração inicial de cadastro e autenticação.
- Persistência das informações de perfil.
- Inclusão e remoção de favoritos de destinos.
- Validação de duplicidade.
- Integração entre favoritos e dashboard.
- Persistência de favoritos de experiências.
- Tratamento de determinadas falhas de comunicação.
- Validação responsiva específica do módulo de destinos.

A classificação geral deve considerar a versão efetivamente avaliada e os cenários comprovados.

Não é declarada aprovação integral de todas as funcionalidades, pois existem verificações complementares sem registro individual suficiente.

---

## 45. Considerações finais

O processo de testes do TripInsight acompanhou diferentes etapas do desenvolvimento, permitindo identificar problemas, realizar correções e verificar a integração entre os componentes da aplicação.

A utilização do Swagger UI, das ferramentas de desenvolvedor do navegador e das verificações de persistência contribuiu para a análise do comportamento do sistema.

Os resultados recuperados demonstram a execução de testes funcionais, negativos, de integração, persistência, interface, regressão e responsividade.

A documentação também identifica cenários complementares relacionados à segurança, autenticação social, calculadora, controle financeiro e implantação.

A separação entre resultados confirmados e verificações pendentes preserva a confiabilidade dos registros e permite que futuras avaliações sejam realizadas de maneira organizada.

O processo de testes constitui uma atividade contínua e deve acompanhar alterações, correções e novas versões do TripInsight.

---

## 46. Registro de aceite técnico

| Informação | Preenchimento |
|---|---|
| Projeto | TripInsight |
| Versão avaliada | A preencher conforme entrega |
| Responsável pela validação | A preencher |
| Data da validação final | A preencher |
| Resultado geral | A definir após validação final |
| Observações | A preencher |

### Classificação do resultado final

- [ ] Produto considerado conforme.
- [ ] Produto considerado conforme com ressalvas.
- [ ] Produto considerado não conforme.

### Responsáveis

| Integrante | Assinatura |
|---|---|
| Bárbara Santana | |
| Bruna Luise | |
| Bruna Veloso | |

O preenchimento do aceite deve ocorrer após a avaliação da versão correspondente.

---

## 47. Referências técnicas

- [FastAPI — Testing](https://fastapi.tiangolo.com/tutorial/testing/)
- [Swagger](https://swagger.io/)
- [Pytest](https://docs.pytest.org/)
- [Playwright](https://playwright.dev/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [MDN — HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
- [Git](https://git-scm.com/)
- [GitHub](https://github.com/)

---

## 48. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Consolidação dos registros históricos de testes e elaboração dos roteiros complementares |

---

## 49. Documentações relacionadas

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados](banco-de-dados.md)
- [Documentação da API](api.md)
- [Segurança e LGPD](seguranca.md)

---

**TripInsight — Planeje com inteligência. Viaje com confiança.**

Projeto desenvolvido como Trabalho de Conclusão de Curso do SENAI.
