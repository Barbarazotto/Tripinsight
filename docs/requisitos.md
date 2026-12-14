
# TripInsight — Especificação de Requisitos de Software

## Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Especificação de Requisitos de Software |
| Identificação | ERS-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## 1. Introdução

Este documento apresenta a especificação dos requisitos funcionais, requisitos não funcionais, regras de negócio e critérios de aceitação do TripInsight.

Sua finalidade é estabelecer uma referência para o desenvolvimento, a validação, a manutenção e a avaliação do sistema, permitindo identificar as necessidades atendidas pela aplicação.

---

## 2. Escopo do sistema

O TripInsight é uma plataforma web destinada ao planejamento de viagens, à organização financeira e ao compartilhamento de experiências entre viajantes.

O sistema contempla os seguintes módulos:

- Cadastro e autenticação.
- Recuperação de senha.
- Gerenciamento de perfil.
- Exploração de destinos turísticos.
- Planejamento de viagens.
- Organização financeira.
- Compartilhamento de experiências.
- Avaliações.
- Favoritos.
- Dicas de viagem.
- Dashboard personalizado.

O sistema não tem como finalidade realizar reservas de hospedagens, comercializar passagens ou processar pagamentos.

As estimativas financeiras possuem caráter informativo e não representam garantias de preços.

---

## 3. Público-alvo

A plataforma é destinada a pessoas interessadas em realizar viagens nacionais, especialmente usuários que desejam:

- Organizar viagens individuais ou familiares.
- Conhecer destinos turísticos brasileiros.
- Estimar despesas antes de viajar.
- Consultar experiências de outros viajantes.
- Centralizar informações relacionadas ao planejamento.
- Acompanhar informações financeiras de suas viagens.

---

## 4. Atores do sistema

| Ator | Descrição |
|---|---|
| Visitante | Pessoa que acessa as áreas públicas sem possuir uma sessão autenticada. |
| Usuário autenticado | Pessoa cadastrada que possui acesso às funcionalidades privadas da plataforma. |
| Serviço de e-mail | Serviço externo responsável pelo envio de mensagens de recuperação de senha. |

---

## 5. Classificação de prioridades

Os requisitos são classificados de acordo com sua importância para o funcionamento do sistema.

| Prioridade | Descrição |
|---|---|
| Essencial | Necessário para o funcionamento dos fluxos principais. |
| Importante | Contribui diretamente para a experiência e os objetivos do sistema. |
| Desejável | Complementa as funcionalidades principais. |

---

## 6. Requisitos funcionais

Os requisitos funcionais descrevem as operações que o sistema deve disponibilizar.

### 6.1. Cadastro e autenticação

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Permitir o cadastro de novos usuários. | Essencial |
| RF02 | Validar os dados informados durante o cadastro. | Essencial |
| RF03 | Permitir a autenticação por meio de credenciais. | Essencial |
| RF04 | Permitir o encerramento da sessão. | Essencial |
| RF05 | Restringir o acesso às funcionalidades privadas. | Essencial |
| RF06 | Permitir a solicitação de recuperação de senha. | Importante |
| RF07 | Enviar instruções de recuperação por e-mail. | Importante |
| RF08 | Permitir a redefinição de senha mediante token válido. | Importante |

### 6.2. Perfil do usuário

| ID | Requisito | Prioridade |
|---|---|---|
| RF09 | Exibir as informações do usuário autenticado. | Essencial |
| RF10 | Permitir a atualização do nome e do e-mail. | Importante |
| RF11 | Permitir o envio de foto de perfil. | Desejável |
| RF12 | Permitir a alteração ou remoção da foto de perfil. | Desejável |
| RF13 | Disponibilizar indicadores relacionados às atividades do usuário. | Importante |

### 6.3. Destinos turísticos

| ID | Requisito | Prioridade |
|---|---|---|
| RF14 | Disponibilizar uma listagem de destinos turísticos. | Essencial |
| RF15 | Permitir a consulta de detalhes dos destinos. | Essencial |
| RF16 | Apresentar informações sobre pontos turísticos e passeios. | Importante |
| RF17 | Apresentar informações sobre hospedagem e transporte. | Importante |
| RF18 | Disponibilizar estimativas de gastos. | Essencial |
| RF19 | Apresentar estimativas para diferentes perfis de viajantes. | Importante |
| RF20 | Permitir favoritar destinos turísticos. | Importante |
| RF21 | Permitir remover destinos dos favoritos. | Importante |

### 6.4. Planejamento de viagens

| ID | Requisito | Prioridade |
|---|---|---|
| RF22 | Permitir a criação de planejamentos de viagem. | Essencial |
| RF23 | Permitir a consulta dos planejamentos do usuário. | Essencial |
| RF24 | Permitir a atualização de planejamentos existentes. | Essencial |
| RF25 | Permitir a exclusão de planejamentos. | Essencial |
| RF26 | Permitir a criação de múltiplos planejamentos por usuário. | Essencial |
| RF27 | Permitir o registro de informações financeiras relacionadas às viagens. | Essencial |
| RF28 | Disponibilizar informações para acompanhamento financeiro. | Essencial |

### 6.5. Experiências de viagem

| ID | Requisito | Prioridade |
|---|---|---|
| RF29 | Permitir a visualização de experiências compartilhadas. | Essencial |
| RF30 | Permitir a publicação de experiências de viagem. | Essencial |
| RF31 | Permitir o registro de avaliações. | Importante |
| RF32 | Permitir o registro de valores gastos durante a viagem. | Essencial |
| RF33 | Permitir a edição de publicações próprias. | Importante |
| RF34 | Permitir a exclusão de publicações próprias. | Importante |
| RF35 | Permitir favoritar experiências. | Importante |
| RF36 | Permitir remover experiências dos favoritos. | Importante |
| RF37 | Permitir a consulta das experiências favoritas. | Importante |
| RF38 | Permitir comentários em experiências. | Desejável |

### 6.6. Dicas de viagem

| ID | Requisito | Prioridade |
|---|---|---|
| RF39 | Disponibilizar dicas relacionadas a viagens. | Importante |
| RF40 | Permitir a pesquisa de dicas. | Desejável |
| RF41 | Permitir a filtragem de dicas por categoria. | Desejável |

### 6.7. Dashboard

| ID | Requisito | Prioridade |
|---|---|---|
| RF42 | Disponibilizar uma área personalizada ao usuário. | Essencial |
| RF43 | Apresentar indicadores relacionados aos planejamentos. | Importante |
| RF44 | Apresentar indicadores relacionados às experiências. | Importante |
| RF45 | Apresentar indicadores relacionados aos favoritos. | Importante |

---

## 7. Requisitos não funcionais

Os requisitos não funcionais estabelecem características de qualidade, segurança, manutenção e utilização do sistema.

### 7.1. Usabilidade e acessibilidade

| ID | Requisito | Critério de verificação |
|---|---|---|
| RNF01 | A interface deve apresentar navegação intuitiva. | Verificação dos principais fluxos de navegação. |
| RNF02 | O sistema deve apresentar identidade visual consistente. | Comparação visual entre as páginas. |
| RNF03 | A interface deve adaptar-se a diferentes dimensões de tela. | Testes em resoluções desktop e mobile. |
| RNF04 | O sistema deve apresentar mensagens de sucesso e erro compreensíveis. | Simulação de operações válidas e inválidas. |
| RNF05 | Os elementos interativos devem possuir identificação adequada. | Inspeção dos controles, rótulos e elementos de interface. |
| RNF06 | O sistema deve considerar a navegação por teclado. | Verificação de foco e acesso aos controles. |

### 7.2. Segurança da informação

| ID | Requisito | Critério de verificação |
|---|---|---|
| RNF07 | As senhas não devem ser armazenadas em texto puro. | Inspeção dos registros e da implementação de hash. |
| RNF08 | Os dados recebidos pela API devem ser validados. | Envio de informações inválidas às rotas. |
| RNF09 | As credenciais privadas devem permanecer fora do código-fonte público. | Inspeção das configurações e do repositório. |
| RNF10 | Os tokens de recuperação devem possuir validade limitada. | Teste de tokens válidos e expirados. |
| RNF11 | O sistema deve impedir operações privadas não autorizadas. | Testes de acesso entre contas distintas. |
| RNF12 | O sistema deve considerar mecanismos de proteção de sessão. | Inspeção da implementação de autenticação. |
| RNF13 | O ambiente de produção deve utilizar comunicação segura. | Verificação da configuração HTTPS. |
| RNF14 | O tratamento de dados pessoais deve considerar os princípios da LGPD. | Análise das informações coletadas e medidas de proteção. |

### 7.3. Persistência e integridade

| ID | Requisito | Critério de verificação |
|---|---|---|
| RNF15 | As informações devem ser armazenadas em banco de dados relacional. | Inspeção da estrutura de persistência. |
| RNF16 | Os registros devem permanecer disponíveis após o encerramento da sessão. | Testes de persistência e novo acesso. |
| RNF17 | O sistema deve preservar a integridade dos relacionamentos. | Inspeção das chaves e restrições. |
| RNF18 | O sistema deve evitar registros duplicados quando proibidos pelas regras de negócio. | Tentativas de criação de registros duplicados. |
| RNF19 | Falhas de persistência devem receber tratamento adequado. | Simulação controlada de erros. |

### 7.4. Arquitetura e manutenção

| ID | Requisito | Critério de verificação |
|---|---|---|
| RNF20 | O sistema deve separar apresentação, processamento e persistência. | Inspeção da arquitetura. |
| RNF21 | A comunicação entre frontend e backend deve utilizar uma API. | Inspeção das requisições HTTP. |
| RNF22 | O código deve possuir organização e nomenclatura compreensíveis. | Revisão do código-fonte. |
| RNF23 | As dependências devem ser documentadas. | Inspeção do requirements.txt. |
| RNF24 | O projeto deve utilizar controle de versão. | Inspeção do histórico do GitHub. |
| RNF25 | O sistema deve possuir documentação técnica. | Verificação dos artefatos disponíveis. |
| RNF26 | A API deve possuir documentação de suas operações. | Consulta ao Swagger UI. |

### 7.5. Desempenho e compatibilidade

| ID | Requisito | Critério de verificação |
|---|---|---|
| RNF27 | O sistema deve apresentar respostas adequadas durante a utilização. | Avaliação dos principais fluxos. |
| RNF28 | A aplicação deve funcionar em navegadores modernos compatíveis. | Testes de execução em navegadores. |
| RNF29 | O sistema deve apresentar tratamento para falhas de comunicação. | Simulação de indisponibilidade do backend. |
| RNF30 | Operações assíncronas devem evitar envios duplicados quando aplicável. | Testes de cliques consecutivos. |

Não foram estabelecidos limites quantitativos de desempenho sem medições específicas. A validação desses requisitos deve considerar os resultados efetivamente obtidos.

---

## 8. Regras de negócio

As regras de negócio representam condições que orientam o comportamento e as operações da plataforma.

| ID | Regra |
|---|---|
| RN01 | Cada usuário deve possuir uma identificação individual. |
| RN02 | O cadastro deve impedir a utilização duplicada de um e-mail quando associado a uma conta existente. |
| RN03 | As funcionalidades privadas devem exigir autenticação. |
| RN04 | As senhas devem respeitar os critérios de validação definidos pelo sistema. |
| RN05 | A recuperação de senha deve utilizar um token temporário. |
| RN06 | Tokens expirados ou utilizados não devem permitir novas redefinições de senha. |
| RN07 | Cada usuário pode criar múltiplos planejamentos, sem limite de quantidade definido pela regra de negócio. |
| RN08 | Os planejamentos devem estar associados ao usuário responsável. |
| RN09 | A edição e a exclusão de planejamentos devem respeitar a titularidade dos registros. |
| RN10 | As experiências publicadas devem estar associadas ao usuário responsável. |
| RN11 | As avaliações de experiências devem utilizar uma escala de 1 a 5. |
| RN12 | A edição e a exclusão de experiências devem respeitar a autoria da publicação. |
| RN13 | Um usuário não deve possuir registros duplicados de uma mesma experiência favorita. |
| RN14 | Um usuário não deve possuir registros duplicados de um mesmo destino favorito. |
| RN15 | Os favoritos devem estar associados individualmente à conta do usuário. |
| RN16 | As informações financeiras devem utilizar valores compatíveis com as validações estabelecidas. |
| RN17 | Os valores informados como estimativas não representam preços garantidos. |
| RN18 | Os gastos compartilhados pelos usuários representam informações declaradas pelos próprios viajantes. |
| RN19 | Os destinos favoritos devem corresponder aos destinos reconhecidos pelo sistema. |
| RN20 | O encerramento da sessão deve impedir a continuidade do acesso autenticado. |

---

## 9. Casos de uso

| ID | Caso de uso | Ator principal |
|---|---|---|
| UC01 | Cadastrar conta | Visitante |
| UC02 | Realizar login | Visitante |
| UC03 | Recuperar senha | Visitante |
| UC04 | Consultar destinos | Visitante ou usuário |
| UC05 | Gerenciar perfil | Usuário autenticado |
| UC06 | Criar planejamento | Usuário autenticado |
| UC07 | Gerenciar planejamento | Usuário autenticado |
| UC08 | Consultar informações financeiras | Usuário autenticado |
| UC09 | Publicar experiência | Usuário autenticado |
| UC10 | Consultar experiências | Usuário autenticado |
| UC11 | Gerenciar favoritos | Usuário autenticado |
| UC12 | Consultar dicas | Usuário autenticado |
| UC13 | Consultar dashboard | Usuário autenticado |
| UC14 | Encerrar sessão | Usuário autenticado |

---

## 10. Especificação dos principais casos de uso

### UC01 — Cadastrar conta

**Ator:** Visitante.

**Pré-condição:** Não possuir uma conta associada ao e-mail informado.

**Fluxo principal:**

1. O visitante acessa a página de cadastro.
2. Informa os dados solicitados.
3. Envia o formulário.
4. O backend valida as informações.
5. A senha é processada por um mecanismo de hash.
6. Os dados são armazenados.
7. O sistema informa o resultado da operação.

**Fluxos alternativos:**

- Informações obrigatórias ausentes.
- Credenciais fora dos critérios estabelecidos.
- E-mail já cadastrado.
- Falha de comunicação com o servidor.

**Pós-condição:** Conta registrada após uma operação bem-sucedida.

### UC02 — Realizar login

**Ator:** Visitante.

**Pré-condição:** Possuir uma conta cadastrada.

**Fluxo principal:**

1. O visitante acessa a página de login.
2. Informa suas credenciais.
3. O backend verifica os dados.
4. A autenticação é realizada.
5. O usuário recebe acesso às funcionalidades privadas.

**Fluxos alternativos:**

- Credenciais inválidas.
- Conta não encontrada.
- Servidor indisponível.

**Pós-condição:** Usuário autenticado.

### UC03 — Recuperar senha

**Ator:** Visitante.

**Pré-condição:** Possuir uma conta cadastrada e acesso ao e-mail correspondente.

**Fluxo principal:**

1. O usuário solicita a recuperação.
2. Informa o endereço de e-mail.
3. O sistema processa a solicitação.
4. Um token temporário é gerado.
5. O serviço SMTP envia as instruções.
6. O usuário acessa o endereço de recuperação.
7. Informa uma nova senha.
8. O backend valida o token e atualiza a credencial.

**Fluxos alternativos:**

- Token inválido.
- Token expirado.
- Falha no serviço de e-mail.
- Nova senha fora dos critérios de validação.

**Pós-condição:** Senha atualizada após validação bem-sucedida.

### UC06 — Criar planejamento

**Ator:** Usuário autenticado.

**Pré-condição:** Possuir uma sessão válida.

**Fluxo principal:**

1. O usuário acessa a área de planejamento.
2. Seleciona a opção de criar uma viagem.
3. Preenche as informações solicitadas.
4. Confirma a operação.
5. O frontend envia os dados à API.
6. O backend valida as informações.
7. O planejamento é armazenado.
8. O sistema apresenta o registro criado.

**Fluxos alternativos:**

- Informações obrigatórias ausentes.
- Dados inválidos.
- Falha de comunicação.
- Falha de persistência.

**Pós-condição:** Planejamento associado ao usuário.

### UC09 — Publicar experiência

**Ator:** Usuário autenticado.

**Pré-condição:** Possuir uma sessão válida.

**Fluxo principal:**

1. O usuário acessa a área de experiências.
2. Seleciona a opção de publicação.
3. Preenche as informações sobre a viagem.
4. Informa sua avaliação e os dados financeiros solicitados.
5. Envia a publicação.
6. O backend valida as informações.
7. A experiência é armazenada.
8. A publicação é disponibilizada na plataforma.

**Fluxos alternativos:**

- Campos obrigatórios ausentes.
- Avaliação inválida.
- Valor financeiro inválido.
- Falha de comunicação.

**Pós-condição:** Experiência registrada e associada ao autor.

### UC11 — Gerenciar favoritos

**Ator:** Usuário autenticado.

**Pré-condição:** Possuir uma sessão válida.

**Fluxo principal:**

1. O usuário acessa um destino ou experiência.
2. Seleciona a opção de favoritar.
3. O frontend envia a solicitação à API.
4. O backend verifica as condições da operação.
5. O favorito é registrado.
6. A interface atualiza seu estado visual.
7. O usuário pode posteriormente remover o favorito.

**Fluxos alternativos:**

- Registro já favoritado.
- Destino ou experiência inexistente.
- Falha de comunicação.
- Operação não autorizada.

**Pós-condição:** Lista de favoritos atualizada.

---

## 11. Critérios de aceitação

Os critérios de aceitação estabelecem os comportamentos esperados para considerar os principais requisitos atendidos.

| ID | Cenário | Resultado esperado |
|---|---|---|
| CA01 | Cadastro com informações válidas. | Conta criada. |
| CA02 | Cadastro com informações inválidas. | Operação rejeitada com mensagem adequada. |
| CA03 | Cadastro com e-mail duplicado. | Duplicidade impedida. |
| CA04 | Login com credenciais válidas. | Acesso autenticado permitido. |
| CA05 | Login com credenciais inválidas. | Acesso rejeitado. |
| CA06 | Recuperação com token válido. | Redefinição permitida. |
| CA07 | Recuperação com token expirado. | Redefinição rejeitada. |
| CA08 | Atualização de perfil. | Informações atualizadas e persistidas. |
| CA09 | Criação de planejamento válido. | Planejamento registrado. |
| CA10 | Criação de múltiplos planejamentos. | Registros mantidos individualmente. |
| CA11 | Publicação de experiência válida. | Experiência disponibilizada. |
| CA12 | Avaliação fora da escala permitida. | Operação rejeitada. |
| CA13 | Favoritar um destino. | Favorito registrado. |
| CA14 | Favoritar novamente o mesmo destino. | Duplicidade impedida. |
| CA15 | Remover um destino favorito. | Registro removido. |
| CA16 | Favoritar uma experiência. | Favorito registrado. |
| CA17 | Atualizar a página após favoritar. | Estado do favorito preservado. |
| CA18 | Consultar favoritos em contas diferentes. | Registros separados por usuário. |
| CA19 | Tentar alterar registros de outra conta. | Operação não autorizada rejeitada. |
| CA20 | Utilizar o sistema com backend indisponível. | Falha tratada sem confirmação indevida de sucesso. |
| CA21 | Encerrar a sessão. | Acesso autenticado encerrado. |
| CA22 | Consultar a interface em tela reduzida. | Elementos apresentados de forma utilizável. |

Os resultados esperados não representam automaticamente resultados aprovados. A execução e a classificação dos testes devem ser registradas no relatório correspondente.

---

## 12. Matriz de rastreabilidade

A matriz de rastreabilidade relaciona os requisitos aos módulos, regras de negócio e critérios de aceitação.

| Módulo | Requisitos | Regras relacionadas | Critérios de aceitação |
|---|---|---|---|
| Cadastro | RF01, RF02 | RN01, RN02, RN04 | CA01, CA02, CA03 |
| Autenticação | RF03, RF04, RF05 | RN03, RN20 | CA04, CA05, CA21 |
| Recuperação de senha | RF06 a RF08 | RN05, RN06 | CA06, CA07 |
| Perfil | RF09 a RF13 | RN01, RN03 | CA08 |
| Destinos | RF14 a RF19 | RN17 | Verificação das informações apresentadas |
| Favoritos de destinos | RF20, RF21 | RN14, RN15, RN19 | CA13, CA14, CA15, CA17, CA18 |
| Planejamento | RF22 a RF26 | RN07, RN08, RN09 | CA09, CA10, CA19 |
| Controle financeiro | RF27, RF28 | RN16, RN17 | Validação e persistência dos valores |
| Experiências | RF29 a RF34 | RN10, RN11, RN12, RN18 | CA11, CA12, CA19 |
| Favoritos de experiências | RF35 a RF37 | RN13, RN15 | CA16, CA17, CA18 |
| Comentários | RF38 | RN03 | Validação específica pendente |
| Dicas | RF39 a RF41 | Não aplicável | Verificação de pesquisa e filtragem |
| Dashboard | RF42 a RF45 | RN03, RN15 | Conferência dos indicadores |
| Segurança | RNF07 a RNF14 | RN03 a RN06, RN20 | CA05, CA07, CA19, CA21 |
| Responsividade | RNF03 | Não aplicável | CA22 |
| Tratamento de erros | RNF04, RNF19, RNF29 | Não aplicável | CA20 |

---

## 13. Controle de implementação e validação

A especificação de um requisito não significa necessariamente que ele esteja integralmente implementado ou validado.

Para fins de acompanhamento, são consideradas as seguintes classificações:

| Situação | Descrição |
|---|---|
| Implementado | Funcionalidade identificada no sistema. |
| Validado | Funcionalidade submetida a teste com resultado satisfatório. |
| Parcial | Funcionalidade com implementação ou validação incompleta. |
| Pendente | Funcionalidade ainda não implementada ou não confirmada. |

Durante o desenvolvimento, foram registrados testes relacionados à autenticação, perfil, planejamentos, favoritos, persistência e integração com a API.

A funcionalidade de comentários possui estrutura prevista no projeto, mas sua disponibilidade na interface final deve ser confirmada.

Os requisitos de segurança, autorização, responsividade e implantação também devem ser avaliados de acordo com a versão final entregue.

A classificação detalhada será apresentada no relatório de testes.

---

## 14. Restrições e dependências

- Disponibilidade do backend para operações que utilizam a API.
- Disponibilidade do banco de dados.
- Configuração adequada das variáveis de ambiente.
- Disponibilidade do serviço SMTP para recuperação de senha.
- Compatibilidade do navegador com as tecnologias utilizadas.
- Conexão de rede para acesso a serviços externos.
- Variação dos preços utilizados nas estimativas de viagem.
- Dependência das informações declaradas pelos usuários nas experiências compartilhadas.

---

## 15. Gestão de mudanças

Alterações nos requisitos devem ser registradas considerando:

1. Identificação do requisito afetado.
2. Descrição da alteração.
3. Justificativa.
4. Impacto nas funcionalidades.
5. Impacto no banco de dados e na API.
6. Necessidade de novos testes.
7. Atualização da documentação.
8. Registro da alteração no controle de versão.

Esse procedimento constitui uma referência para a manutenção e evolução do projeto.

---

## 16. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Consolidação da especificação de requisitos para a documentação da entrega final. |

---

## 17. Documentos relacionados

- README.md
- Documentação de arquitetura.
- Documentação de banco de dados.
- Documentação da API.
- Documentação de segurança e LGPD.
- Plano e relatório de testes.
- Manual do usuário.
- Manual de instalação e implantação.

---

## 18. Considerações finais

A especificação de requisitos estabelece uma referência para compreender as funcionalidades, restrições e características de qualidade do TripInsight.

O documento contribui para a organização do desenvolvimento, a rastreabilidade das funcionalidades, a identificação de necessidades de validação e a manutenção do sistema.

Sua atualização deve acompanhar as alterações realizadas na aplicação.

---

**TripInsight — SENAI | 2026**
