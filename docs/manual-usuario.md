
# Manual do Usuário — TripInsight

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Manual do Usuário |
| Identificação | MAN-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## 2. Apresentação

O TripInsight é uma plataforma web desenvolvida para auxiliar pessoas no planejamento de viagens, na organização financeira e na tomada de decisões relacionadas ao turismo.

A plataforma reúne informações sobre destinos, estimativas de gastos, experiências compartilhadas por outros viajantes, avaliações, dicas e ferramentas de planejamento.

Seu principal objetivo é proporcionar maior conforto, organização e confiança ao usuário durante todas as etapas de uma viagem.

O sistema permite comparar estimativas financeiras com gastos registrados e relatos de outros viajantes, contribuindo para um planejamento mais consciente.

---

## 3. Objetivo do manual

Este manual apresenta orientações para utilização das principais funcionalidades do TripInsight.

O documento foi elaborado para:

- Facilitar a utilização da plataforma.
- Orientar novos usuários.
- Apresentar os recursos disponíveis.
- Esclarecer dúvidas frequentes.
- Auxiliar na resolução de problemas comuns.
- Incentivar a utilização segura e responsável do sistema.

Não é necessário possuir conhecimentos de programação para utilizar a plataforma.

---

## 4. Requisitos para utilização

Para acessar o TripInsight, recomenda-se possuir:

- Computador, notebook, tablet ou smartphone.
- Navegador web atualizado.
- Conexão com a internet, quando utilizada uma versão hospedada.
- Endereço de e-mail válido para cadastro e recuperação de senha.

Navegadores recomendados:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

A disponibilidade de determinados recursos depende da configuração do servidor e dos serviços externos.

---

## 5. Acesso à plataforma

O usuário deve acessar o endereço em que o TripInsight estiver disponibilizado.

Durante a execução local, o endereço utilizado pode ser:

http://127.0.0.1:5500/frontend/index.html

Esse endereço somente funciona quando o ambiente local está configurado e em execução.

Para informações técnicas sobre instalação, consulte:

[Manual de Instalação e Implantação](implantacao.md)

---

## 6. Conhecendo o TripInsight

A plataforma está organizada em diferentes áreas.

| Área | Finalidade |
|---|---|
| Página inicial | Apresentação da plataforma |
| Cadastro | Criação de uma conta |
| Login | Acesso à conta |
| Destinos | Consulta de informações turísticas |
| Meu TripInsight | Organização das atividades do usuário |
| Planejamento | Criação e gerenciamento de viagens |
| Calculadora | Estimativa de custos |
| Controle financeiro | Registro e acompanhamento de despesas |
| Experiências | Compartilhamento de relatos |
| Favoritos | Organização de conteúdos de interesse |
| Avaliações | Consulta e compartilhamento de opiniões |
| Dicas | Orientações para viajantes |
| Perfil | Gerenciamento da conta |

---

## 7. Tipos de usuários

### 7.1 Visitante

O visitante é uma pessoa que ainda não possui uma sessão autenticada.

Pode conhecer a proposta da plataforma e consultar os conteúdos disponibilizados publicamente.

Para utilizar funcionalidades personalizadas, deverá criar uma conta ou realizar login.

### 7.2 Usuário autenticado

O usuário autenticado possui acesso às funcionalidades relacionadas à sua conta.

Entre elas:

- Criar planejamentos.
- Registrar despesas.
- Calcular estimativas.
- Publicar experiências.
- Favoritar conteúdos.
- Avaliar destinos.
- Gerenciar informações pessoais.

---

## 8. Fluxo geral de utilização

```mermaid
flowchart TD
    A["Acessar TripInsight"] --> B["Conhecer a plataforma"]
    B --> C{"Possui uma conta?"}
    C -->|Não| D["Realizar cadastro"]
    C -->|Sim| E["Realizar login"]
    D --> E
    E --> F["Meu TripInsight"]
    F --> G["Explorar destinos"]
    F --> H["Planejar viagens"]
    F --> I["Consultar experiências"]
    F --> J["Consultar dicas"]
    F --> K["Gerenciar perfil"]
    G --> L["Favoritar destinos"]
    H --> M["Calcular estimativas"]
    H --> N["Registrar despesas"]
    I --> O["Interagir com publicações"]
```

---

## 9. Página inicial

A página inicial apresenta o TripInsight e sua proposta.

Nela, o visitante pode conhecer os benefícios da plataforma, explorar os conteúdos disponíveis e encontrar opções para acessar ou criar uma conta.

A página funciona como ponto de entrada para novos usuários.

---

## 10. Criando uma conta

Para utilizar os recursos personalizados, é necessário possuir uma conta.

### Passo a passo

1. Acesse a página inicial.
2. Localize a opção de cadastro.
3. Informe seu nome.
4. Informe um endereço de e-mail válido.
5. Crie uma senha que atenda aos requisitos apresentados.
6. Confira as informações preenchidas.
7. Leia as informações de privacidade disponibilizadas.
8. Confirme o cadastro.

Após a criação da conta, utilize suas credenciais para acessar a plataforma.

### Recomendações

- Utilize um endereço de e-mail ao qual tenha acesso.
- Escolha uma senha forte.
- Não compartilhe suas credenciais.
- Evite utilizar senhas iguais às de outros serviços.

---

## 11. Realizando login

Caso já possua uma conta:

1. Acesse a página de login.
2. Informe seu e-mail.
3. Informe sua senha.
4. Confirme a autenticação.
5. Aguarde o direcionamento para a área autenticada.

Se as informações estiverem incorretas, revise os dados preenchidos.

---

## 12. Autenticação social

O TripInsight possui integração de autenticação com provedores externos.

Os provedores contemplados pelo backend são:

- Google.
- Facebook.

Quando a integração estiver disponível e configurada:

1. Acesse a página de login.
2. Selecione o provedor desejado.
3. Escolha sua conta.
4. Confira as permissões solicitadas.
5. Autorize a autenticação.
6. Aguarde o retorno ao TripInsight.

A disponibilidade dessa funcionalidade depende da configuração dos respectivos provedores.

---

## 13. Recuperação de senha

Caso esqueça sua senha, utilize a opção de recuperação.

### Passo a passo

1. Acesse a página de login.
2. Selecione a opção "Esqueci minha senha".
3. Informe o e-mail associado à conta.
4. Envie a solicitação.
5. Verifique sua caixa de entrada.
6. Abra o link recebido.
7. Informe uma nova senha.
8. Confirme a redefinição.
9. Retorne à página de login.

O link de recuperação possui validade limitada e não deve ser compartilhado.

Caso esteja expirado, solicite um novo link.

O envio depende da disponibilidade do serviço de e-mail configurado na aplicação.

---

## 14. Meu TripInsight

A área Meu TripInsight funciona como uma central de organização das atividades do usuário.

Seu objetivo é reunir informações importantes em um único ambiente.

Entre os recursos associados estão:

- Planejamentos de viagens.
- Indicadores de atividades.
- Experiências publicadas.
- Favoritos.
- Informações financeiras.
- Acesso às demais funcionalidades.

Os indicadores são atualizados conforme os registros associados à conta.

---

## 15. Explorando destinos

A área de destinos permite conhecer diferentes localidades brasileiras.

### Passo a passo

1. Acesse a opção Destinos.
2. Navegue pelos destinos apresentados.
3. Escolha uma localidade de interesse.
4. Selecione a opção de exploração do destino.
5. Consulte as informações disponíveis.

A funcionalidade auxilia na escolha de lugares para futuras viagens.

---

## 16. Destinos de destaque

Entre os destinos contemplados pelo catálogo original do TripInsight estão:

| Destino | Estado |
|---|---|
| Gramado | Rio Grande do Sul |
| Porto de Galinhas | Pernambuco |
| Salvador | Bahia |
| Rio de Janeiro | Rio de Janeiro |
| Foz do Iguaçu | Paraná |
| Maragogi | Alagoas |
| Lençóis Maranhenses | Maranhão |
| Bonito | Mato Grosso do Sul |
| Campos do Jordão | São Paulo |

A disponibilidade de outros destinos pode variar conforme a versão do catálogo.

---

## 17. Consultando detalhes de um destino

Ao selecionar um destino, o usuário pode consultar informações que auxiliam na organização da viagem.

Entre os conteúdos apresentados estão:

- Informações gerais sobre a localidade.
- Principais pontos turísticos.
- Sugestões de passeios.
- Atividades disponíveis.
- Melhor época para viajar.
- Informações de transporte.
- Informações de hospedagem.
- Estimativas de gastos.
- Avaliações.
- Referências de preços, quando disponíveis.

Essas informações auxiliam o usuário a conhecer melhor o destino antes de realizar um planejamento.

---

## 18. Consultando estimativas de gastos

O TripInsight disponibiliza informações financeiras para auxiliar na preparação de viagens.

As estimativas podem considerar categorias como:

| Categoria | Exemplos |
|---|---|
| Hospedagem | Hotéis, pousadas e acomodações |
| Alimentação | Refeições e bebidas |
| Transporte | Deslocamentos e passagens |
| Passeios | Ingressos e atividades turísticas |
| Outros | Gastos adicionais |

Os valores apresentados podem variar conforme:

- Época do ano.
- Quantidade de viajantes.
- Duração da viagem.
- Estilo de viagem.
- Disponibilidade de serviços.
- Alterações nos preços.

As estimativas não representam preços garantidos ou reservas realizadas pela plataforma.

---

## 19. Favoritando destinos

A funcionalidade de favoritos permite salvar destinos de interesse.

### Passo a passo

1. Acesse a área de destinos.
2. Escolha uma localidade.
3. Abra os detalhes do destino.
4. Selecione o ícone de coração.
5. Aguarde a confirmação da operação.

O destino será associado à lista de favoritos da conta autenticada.

Para remover um destino, selecione novamente o coração ou utilize a opção correspondente na área de favoritos.

---

## 20. Avaliando destinos

A avaliação de destinos permite compartilhar opiniões sobre localidades turísticas.

Quando a opção estiver disponível na interface:

1. Acesse o destino desejado.
2. Localize a área de avaliações.
3. Selecione uma nota de uma a cinco estrelas.
4. Preencha o comentário, quando desejado.
5. Confirme a avaliação.

### Interpretação das notas

| Nota | Interpretação sugerida |
|---|---|
| 1 estrela | Muito insatisfatório |
| 2 estrelas | Insatisfatório |
| 3 estrelas | Regular |
| 4 estrelas | Bom |
| 5 estrelas | Excelente |

As avaliações devem representar opiniões verdadeiras e respeitosas.

O sistema possui recursos para atualização e exclusão das avaliações associadas à própria conta.

---

## 21. Planejamento de viagens

O planejamento é uma das principais funcionalidades do TripInsight.

Ele permite organizar informações relacionadas a viagens futuras, em andamento ou concluídas.

Cada usuário pode manter múltiplos planejamentos, sem uma quantidade máxima definida pela regra de negócio do projeto.

---

## 22. Criando um planejamento

### Passo a passo

1. Realize login.
2. Acesse Meu TripInsight.
3. Localize a opção de planejar uma viagem.
4. Informe os dados solicitados.
5. Confira as informações.
6. Confirme a criação do planejamento.

O planejamento poderá reunir informações como:

| Informação | Descrição |
|---|---|
| Nome da viagem | Identificação do planejamento |
| Destino | Localidade escolhida |
| Cidade de origem | Local de partida |
| Data de ida | Início da viagem |
| Data de volta | Encerramento da viagem |
| Viajantes | Quantidade de participantes |
| Perfil de viagem | Características dos viajantes |
| Estilo de viagem | Preferência de gastos e conforto |
| Orçamento | Valor planejado |
| Observações | Informações complementares |

Os campos obrigatórios e opcionais são definidos pelo formulário apresentado.

---

## 23. Exemplo de planejamento

O exemplo abaixo é fictício e possui finalidade exclusivamente demonstrativa.

| Informação | Exemplo |
|---|---|
| Nome da viagem | Férias em Gramado |
| Destino | Gramado |
| Cidade de origem | São Paulo |
| Data de ida | 15/07/2027 |
| Data de volta | 20/07/2027 |
| Viajantes | 2 pessoas |
| Estilo | Intermediário |
| Orçamento | R$ 5.000,00 |

O usuário pode adaptar as informações de acordo com suas necessidades.

---

## 24. Gerenciando planejamentos

Após criar um planejamento, o usuário poderá consultar os registros associados à sua conta.

Entre as operações disponíveis estão:

- Visualizar informações.
- Atualizar dados.
- Alterar orçamento.
- Acompanhar despesas.
- Consultar estimativas.
- Atualizar a situação da viagem.
- Excluir planejamentos.

A exclusão de um planejamento pode remover informações financeiras e estimativas relacionadas.

Confira os dados antes de confirmar uma exclusão.

---

## 25. Situação da viagem

Os planejamentos podem possuir diferentes situações.

| Situação | Significado |
|---|---|
| Planejada | Viagem ainda não iniciada |
| Em andamento | Viagem atualmente em realização |
| Concluída | Viagem finalizada |
| Cancelada | Viagem que não será realizada |

A atualização da situação contribui para a organização dos planejamentos.

---

## 26. Calculadora de viagens

A calculadora auxilia na estimativa de custos antes da realização de uma viagem.

Seu objetivo é fornecer uma referência financeira considerando as características informadas pelo usuário.

A ferramenta não realiza reservas, compras ou pagamentos.

---

## 27. Utilizando a calculadora

1. Acesse a ferramenta de estimativas.
2. Selecione o destino.
3. Informe o período da viagem.
4. Informe a quantidade de viajantes.
5. Configure as preferências disponíveis.
6. Informe os custos personalizados, quando necessário.
7. Solicite o cálculo.
8. Analise o resultado apresentado.

Dependendo da configuração, a estimativa pode considerar:

- Quantidade de dias e noites.
- Adultos e crianças.
- Hospedagem.
- Quantidade de quartos.
- Alimentação.
- Transporte.
- Passagens.
- Passeios.
- Transfers.
- Temporada.
- Estilo de viagem.
- Gastos adicionais.

---

## 28. Estilos de viagem

A calculadora contempla diferentes estilos de viagem.

| Estilo | Característica |
|---|---|
| Econômico | Prioriza redução de custos |
| Intermediário | Busca equilíbrio entre preço e conforto |
| Confortável | Prioriza maior conforto e serviços |

A escolha influencia os parâmetros considerados na estimativa.

---

## 29. Interpretando uma estimativa

Os resultados podem apresentar:

- Valor mínimo estimado.
- Valor máximo estimado, quando disponível.
- Valor de referência.
- Custos por categoria.
- Fontes de preços.
- Data de referência.
- Avisos.
- Categorias pendentes.

### Exemplo ilustrativo

| Categoria | Valor fictício |
|---|---:|
| Hospedagem | R$ 1.500,00 |
| Alimentação | R$ 900,00 |
| Transporte | R$ 800,00 |
| Passeios | R$ 600,00 |
| Outros | R$ 200,00 |
| **Total** | **R$ 4.000,00** |

Os valores acima não representam uma pesquisa real de preços.

Foram utilizados apenas para demonstrar a interpretação de uma estimativa.

---

## 30. Estimativas parciais

Uma estimativa pode ser classificada como parcial quando não existem informações suficientes para calcular todos os custos necessários.

Nessa situação:

- Consulte os avisos apresentados.
- Identifique as categorias pendentes.
- Pesquise os valores ausentes.
- Informe valores personalizados, quando possível.
- Recalcule a estimativa.

Uma estimativa parcial não deve ser interpretada como o custo completo da viagem.

---

## 31. Salvando estimativas

O sistema permite associar estimativas aos planejamentos de viagem.

As estimativas salvas podem auxiliar na consulta posterior e na comparação com despesas registradas.

O backend mantém versões das estimativas associadas aos planejamentos.

Isso permite preservar referências de cálculos realizados em diferentes momentos.

---

## 32. Controle financeiro

O controle financeiro auxilia no acompanhamento dos gastos relacionados às viagens.

O usuário pode registrar despesas e acompanhar sua relação com o orçamento planejado.

A ferramenta possui finalidade organizacional e não realiza movimentações bancárias.

---

## 33. Registrando despesas

1. Acesse o planejamento desejado.
2. Localize a área financeira.
3. Selecione a opção de adicionar uma despesa.
4. Informe a descrição.
5. Selecione a categoria.
6. Informe o valor.
7. Informe a data.
8. Preencha as informações complementares, quando necessário.
9. Confirme o registro.

---

## 34. Categorias de despesas

| Categoria | Exemplos |
|---|---|
| Hospedagem | Hotel e pousada |
| Alimentação | Restaurantes e refeições |
| Transporte | Passagens e deslocamentos |
| Passeios | Ingressos e atividades |
| Compras | Presentes e lembranças |
| Documentação | Taxas e documentos |
| Saúde | Medicamentos e assistência |
| Outros | Despesas adicionais |

A classificação facilita a identificação das categorias que representam maior impacto financeiro.

---

## 35. Acompanhando o orçamento

O usuário pode acompanhar a diferença entre o orçamento planejado e os gastos registrados.

### Exemplo ilustrativo

| Informação | Valor |
|---|---:|
| Orçamento planejado | R$ 5.000,00 |
| Gastos registrados | R$ 3.500,00 |
| Saldo disponível | R$ 1.500,00 |
| Percentual utilizado | 70% |

Nesse exemplo, ainda existem R$ 1.500,00 disponíveis dentro do orçamento definido.

Os valores apresentados são fictícios.

---

## 36. Alertas financeiros

O sistema pode apresentar indicadores relacionados ao comprometimento do orçamento.

O backend considera um limite de atenção de 80% do orçamento.

| Situação | Interpretação |
|---|---|
| Abaixo de 80% | Orçamento ainda não atingiu o limite de atenção |
| A partir de 80% | Atenção ao orçamento disponível |
| Acima de 100% | Gastos superiores ao orçamento planejado |

Os indicadores auxiliam na tomada de decisões, mas não impedem automaticamente a realização de gastos.

---

## 37. Comparação financeira

O TripInsight permite comparar estimativas de custos com despesas efetivamente registradas.

Essa comparação auxilia na identificação de diferenças entre o planejamento inicial e os gastos realizados.

### Exemplo ilustrativo

| Categoria | Estimado | Registrado |
|---|---:|---:|
| Hospedagem | R$ 1.500,00 | R$ 1.400,00 |
| Alimentação | R$ 900,00 | R$ 1.000,00 |
| Transporte | R$ 800,00 | R$ 750,00 |
| Passeios | R$ 600,00 | R$ 500,00 |
| Outros | R$ 200,00 | R$ 150,00 |
| **Total** | **R$ 4.000,00** | **R$ 3.800,00** |

Nesse cenário fictício, os gastos registrados ficaram R$ 200,00 abaixo da estimativa.

Comparações devem considerar estimativas completas e compatíveis com as características da viagem.

---

## 38. Fluxo de planejamento financeiro

```mermaid
flowchart TD
    A["Criar planejamento"] --> B["Definir orçamento"]
    B --> C["Calcular estimativa"]
    C --> D["Analisar custos"]
    D --> E["Registrar despesas"]
    E --> F["Acompanhar orçamento"]
    F --> G["Comparar estimativa e gastos"]
    G --> H["Avaliar resultado financeiro"]
```

---

## 39. Comunidade de experiências

A área de experiências permite consultar relatos compartilhados por outros viajantes.

Seu objetivo é complementar as informações turísticas e financeiras com perspectivas de pessoas que realizaram viagens.

O usuário pode conhecer:

- Relatos de viagens.
- Avaliações.
- Destinos visitados.
- Gastos declarados.
- Informações sobre a experiência.
- Imagens compartilhadas.
- Interações da comunidade.

Os relatos representam informações fornecidas pelos próprios autores.

A plataforma não garante a veracidade independente de todos os valores publicados.

---

## 40. Consultando experiências

1. Acesse a área Experiências.
2. Navegue pelas publicações.
3. Escolha um relato de interesse.
4. Consulte as informações apresentadas.
5. Utilize os recursos de interação disponíveis.

Quando disponibilizados na interface, os filtros podem auxiliar na localização de experiências por destino, avaliação, pesquisa textual e gastos.

---

## 41. Publicando uma experiência

1. Realize login.
2. Acesse a área Experiências.
3. Selecione a opção de publicação.
4. Informe o destino visitado.
5. Informe um título.
6. Escreva seu relato.
7. Preencha os gastos e informações complementares, quando aplicável.
8. Selecione uma avaliação.
9. Adicione uma imagem, quando desejado.
10. Confira as informações.
11. Confirme a publicação.

---

## 42. Informações de uma experiência

Uma publicação pode reunir:

| Informação | Finalidade |
|---|---|
| Destino | Identificar o local visitado |
| Título | Apresentar o assunto |
| Relato | Descrever a experiência |
| Gasto total | Informar o valor declarado |
| Avaliação | Representar a satisfação |
| Período | Informar quando ocorreu a viagem |
| Duração | Informar a quantidade de dias |
| Viajantes | Informar a quantidade de participantes |
| Tipo de viagem | Contextualizar a experiência |
| Imagem | Complementar visualmente o relato |

A disponibilidade e obrigatoriedade dos campos dependem do formulário utilizado.

---

## 43. Exemplo de publicação

**Título:** Uma experiência incrível em Gramado

**Destino:** Gramado — Rio Grande do Sul

**Duração:** 5 dias

**Quantidade de viajantes:** 2 pessoas

**Gasto total:** R$ 4.200,00

**Avaliação:** 5 estrelas

**Relato:**

Durante nossa viagem, conhecemos diversos pontos turísticos e aproveitamos a gastronomia local. Organizar os gastos antecipadamente ajudou a controlar o orçamento e aproveitar melhor os passeios.

Este exemplo é fictício e não representa um relato real de usuário.

---

## 44. Editando uma experiência

O usuário pode atualizar suas próprias publicações.

1. Localize uma experiência publicada pela sua conta.
2. Selecione a opção de edição.
3. Atualize as informações desejadas.
4. Confira as alterações.
5. Confirme a atualização.

O usuário não deve possuir permissão para editar publicações pertencentes a outras contas.

---

## 45. Excluindo uma experiência

1. Localize sua publicação.
2. Selecione a opção de exclusão.
3. Leia a mensagem de confirmação, quando apresentada.
4. Confirme a operação.

A exclusão pode remover também informações associadas à publicação, como comentários e favoritos.

Realize essa operação somente quando tiver certeza.

---

## 46. Favoritando experiências

1. Acesse a comunidade.
2. Localize uma publicação de interesse.
3. Selecione o ícone de favorito.
4. Aguarde a confirmação.

A publicação será associada à conta autenticada.

Para removê-la dos favoritos, selecione novamente a opção correspondente.

---

## 47. Comentários

O sistema possui recursos de backend para criação, consulta e exclusão de comentários relacionados às experiências.

Quando disponibilizados na interface:

1. Acesse uma publicação.
2. Localize a área de comentários.
3. Escreva sua mensagem.
4. Confirme o envio.

Os comentários devem respeitar os demais usuários e manter relação com o conteúdo publicado.

---

## 48. Denúncia de conteúdo

O backend possui suporte ao registro de denúncias relacionadas às experiências.

Quando a funcionalidade estiver disponível na interface, o usuário poderá informar conteúdos considerados inadequados.

Exemplos de situações que podem justificar uma denúncia:

- Conteúdo ofensivo.
- Informações enganosas.
- Publicações inadequadas.
- Exposição indevida de informações pessoais.
- Conteúdo que desrespeite outros usuários.

Uma denúncia não significa necessariamente que a publicação será removida automaticamente.

---

## 49. Dicas de viagem

A área de dicas reúne orientações que auxiliam na preparação de viagens.

Os conteúdos podem abordar:

- Organização financeira.
- Planejamento antecipado.
- Economia.
- Segurança.
- Documentação.
- Hospedagem.
- Transporte.
- Organização de bagagens.

O objetivo é auxiliar o usuário a realizar viagens mais organizadas e conscientes.

---

## 50. Pesquisando dicas

1. Acesse a opção Dicas.
2. Localize o campo de pesquisa.
3. Digite uma palavra relacionada ao assunto desejado.
4. Consulte os resultados apresentados.
5. Utilize as categorias disponíveis para refinar a pesquisa.

Caso nenhum resultado seja encontrado, tente utilizar palavras mais abrangentes.

---

## 51. Perfil do usuário

A área de perfil reúne informações relacionadas à conta.

Entre os recursos associados estão:

- Nome.
- E-mail.
- Foto de perfil.
- Experiências.
- Favoritos.
- Avaliações.
- Configurações da conta.

O perfil permite personalizar e gerenciar informações individuais.

---

## 52. Editando informações pessoais

1. Acesse seu perfil.
2. Selecione a opção de edição.
3. Atualize o nome ou e-mail.
4. Confira as informações.
5. Salve as alterações.

O e-mail informado deve ser válido e não pode estar associado indevidamente a outra conta.

---

## 53. Alterando a foto de perfil

1. Acesse seu perfil.
2. Abra a opção de edição.
3. Selecione uma imagem do dispositivo.
4. Confira a imagem selecionada.
5. Confirme a alteração.

O arquivo deve atender aos formatos, dimensões e limites de tamanho aceitos pelo sistema.

Caso a imagem seja rejeitada, selecione outro arquivo.

---

## 54. Removendo a foto de perfil

1. Acesse a edição do perfil.
2. Localize a opção de remoção da foto.
3. Confirme a operação.
4. Salve as alterações, quando solicitado.

Após a remoção, a interface poderá apresentar uma representação padrão do usuário.

---

## 55. Consultando favoritos

A área de favoritos permite reunir conteúdos salvos durante a utilização da plataforma.

Os favoritos podem incluir:

- Destinos.
- Experiências de outros viajantes.

Essa funcionalidade facilita o acesso posterior aos conteúdos de interesse.

Os favoritos são associados individualmente à conta do usuário.

---

## 56. Alterando a senha

O backend possui suporte à alteração de senha de contas autenticadas.

Quando a opção estiver disponível nas configurações:

1. Acesse as configurações da conta.
2. Localize a opção de alteração de senha.
3. Informe a senha atual, quando exigida.
4. Informe a nova senha.
5. Confirme a alteração.

Após a atualização, outras sessões podem ser encerradas por segurança.

---

## 57. Gerenciando contas vinculadas

O sistema possui suporte ao gerenciamento de identidades sociais.

Quando a funcionalidade estiver disponível na interface, o usuário poderá consultar os provedores vinculados à sua conta.

O sistema possui mecanismos para evitar a remoção do único método de autenticação disponível.

Isso contribui para prevenir a perda de acesso à conta.

---

## 58. Exclusão da conta

O backend possui uma funcionalidade de exclusão de conta.

Quando disponibilizada nas configurações da interface:

1. Acesse as configurações da conta.
2. Localize a opção de exclusão.
3. Leia as informações apresentadas.
4. Informe a senha, quando exigida.
5. Realize a confirmação solicitada.
6. Confirme a operação.

A exclusão pode remover:

- Informações pessoais.
- Planejamentos.
- Despesas.
- Estimativas.
- Experiências.
- Comentários.
- Avaliações.
- Favoritos.
- Sessões.
- Identidades vinculadas.

A operação deve ser realizada com atenção, pois os dados excluídos podem não ser recuperáveis.

---

## 59. Encerrando a sessão

Para sair da plataforma:

1. Localize a opção de sair da conta.
2. Selecione a opção correspondente.
3. Aguarde o encerramento da sessão.

Recomenda-se realizar logout ao utilizar computadores compartilhados ou públicos.

---

## 60. Contato

O sistema possui suporte de backend ao envio de mensagens de contato.

Quando disponibilizado na interface, o formulário poderá ser utilizado para encaminhar dúvidas, sugestões ou informações relacionadas à plataforma.

O funcionamento depende da configuração do serviço de envio de e-mails.

Não envie senhas, documentos pessoais ou informações financeiras confidenciais pelo formulário.

---

## 61. Segurança durante a utilização

Para contribuir com a proteção da conta:

- Utilize senhas fortes.
- Não compartilhe credenciais.
- Não divulgue links de recuperação.
- Encerre sessões em computadores públicos.
- Mantenha o navegador atualizado.
- Evite acessar links suspeitos.
- Utilize conexões confiáveis.
- Confira as informações antes de publicá-las.
- Não compartilhe dados bancários nas experiências.
- Utilize imagens que possua autorização para publicar.

A segurança também depende do comportamento responsável dos usuários.

---

## 62. Privacidade e proteção de dados

O TripInsight utiliza informações necessárias ao funcionamento das contas e funcionalidades.

O usuário deve evitar publicar informações pessoais desnecessárias.

Exemplos:

- Número de documentos.
- Endereço residencial completo.
- Dados bancários.
- Senhas.
- Informações privadas de terceiros.
- Comprovantes contendo dados confidenciais.

Para informações técnicas sobre os mecanismos de proteção:

[Segurança da Informação e LGPD](seguranca.md)

---

## 63. Utilização responsável da comunidade

Os usuários devem contribuir para um ambiente respeitoso e colaborativo.

Recomenda-se:

- Compartilhar experiências verdadeiras.
- Informar gastos de maneira responsável.
- Respeitar opiniões diferentes.
- Evitar conteúdos ofensivos.
- Não publicar informações falsas intencionalmente.
- Respeitar direitos autorais.
- Não divulgar informações pessoais de terceiros sem autorização.

As experiências devem auxiliar outros viajantes na tomada de decisões.

---

## 64. Limitações das informações financeiras

Os valores apresentados no TripInsight possuem finalidade informativa e de planejamento.

A plataforma não garante:

- Disponibilidade de hospedagens.
- Preços fixos de passagens.
- Disponibilidade de passeios.
- Manutenção de tarifas.
- Valores idênticos aos relatados por outros usuários.
- Realização de reservas.
- Economia financeira garantida.

O usuário deve confirmar preços e condições diretamente com os fornecedores antes de contratar serviços.

---

## 65. Solução de problemas

| Problema | Possível solução |
|---|---|
| Não consigo acessar minha conta | Confira o e-mail e a senha |
| Esqueci minha senha | Utilize a recuperação de senha |
| Não recebi o e-mail | Confira a caixa de spam e solicite novamente, quando permitido |
| Link de recuperação expirado | Solicite um novo link |
| Página não carrega | Verifique a conexão e atualize a página |
| Não foi possível conectar ao servidor | Verifique a disponibilidade da aplicação |
| Imagem rejeitada | Utilize um arquivo compatível |
| Não consigo favoritar | Verifique se está autenticado |
| Não consigo editar uma publicação | Confira se a publicação pertence à sua conta |
| Estimativa incompleta | Consulte os avisos e categorias pendentes |
| Sessão expirada | Realize login novamente |
| Login social indisponível | Utilize outro método de acesso disponível |
| Muitas tentativas realizadas | Aguarde o período informado pelo sistema |

Caso o problema persista, procure o responsável pela manutenção da aplicação.

---

## 66. Perguntas frequentes

### Preciso criar uma conta para conhecer os destinos?

Não necessariamente. Os conteúdos públicos podem ser consultados sem autenticação.

### Posso criar mais de uma viagem?

Sim. O TripInsight permite manter múltiplos planejamentos associados à mesma conta.

### Os preços apresentados são garantidos?

Não. Os preços são referências e podem sofrer alterações.

### O TripInsight realiza reservas?

Não. Seu objetivo é auxiliar no planejamento e na organização de viagens.

### Posso registrar meus próprios gastos?

Sim. O controle financeiro permite registrar despesas relacionadas aos planejamentos.

### Posso compartilhar minhas experiências?

Sim. Usuários autenticados podem publicar relatos de viagens.

### Posso editar minhas experiências?

Sim. As publicações podem ser atualizadas pelo próprio autor.

### Posso editar a experiência de outra pessoa?

Não. A edição deve ser restrita ao responsável pela publicação.

### Meus favoritos são compartilhados com outras contas?

Os favoritos são associados individualmente à conta autenticada.

### Posso utilizar o TripInsight no celular?

A plataforma foi desenvolvida considerando a adaptação da interface a diferentes tamanhos de tela. A compatibilidade pode variar conforme o navegador e o dispositivo.

### O sistema realiza pagamentos?

Não. O controle financeiro possui finalidade de registro e acompanhamento.

### Posso excluir minha conta?

O backend possui suporte à exclusão de conta, mediante as verificações de segurança necessárias.

---

## 67. Glossário

| Termo | Significado |
|---|---|
| Login | Processo de acesso à conta |
| Logout | Encerramento da sessão |
| Cadastro | Criação de uma conta |
| Dashboard | Painel de informações |
| Planejamento | Organização de uma viagem |
| Orçamento | Valor financeiro planejado |
| Estimativa | Previsão aproximada de custos |
| Despesa | Gasto registrado |
| Favorito | Conteúdo salvo pelo usuário |
| Avaliação | Opinião representada por nota |
| Experiência | Relato compartilhado por um viajante |
| Temporada | Período que pode influenciar preços |
| Transfer | Serviço de deslocamento |
| Sessão | Período de acesso autenticado |
| OAuth | Mecanismo de autorização utilizado em integrações de autenticação |

---

## 68. Fluxo completo de utilização

```mermaid
flowchart TD
    A["Acessar TripInsight"] --> B["Criar conta ou entrar"]
    B --> C["Explorar destinos"]
    C --> D["Consultar informações"]
    D --> E["Consultar experiências"]
    E --> F["Escolher destino"]
    F --> G["Criar planejamento"]
    G --> H["Calcular estimativa"]
    H --> I["Definir orçamento"]
    I --> J["Realizar viagem"]
    J --> K["Registrar despesas"]
    K --> L["Comparar gastos"]
    L --> M["Concluir planejamento"]
    M --> N["Compartilhar experiência"]
    N --> O["Auxiliar outros viajantes"]
```

---

## 69. Benefícios da plataforma

O TripInsight reúne ferramentas que contribuem para:

- Maior organização de viagens.
- Planejamento financeiro antecipado.
- Identificação de possíveis despesas.
- Comparação entre estimativas e gastos registrados.
- Consulta de informações turísticas.
- Compartilhamento de experiências.
- Centralização de planejamentos.
- Tomada de decisões mais consciente.
- Redução de imprevistos financeiros.
- Maior autonomia durante o planejamento.

---

## 70. Considerações finais

O TripInsight foi desenvolvido para tornar o planejamento de viagens mais acessível, organizado e informativo.

A integração entre informações turísticas, estimativas financeiras, controle de despesas e experiências compartilhadas permite que o usuário organize diferentes etapas de uma viagem em um único ambiente.

A plataforma busca incentivar decisões mais conscientes, proporcionando maior autonomia e confiança aos viajantes.

Este manual apresenta os principais fluxos de utilização e deve ser atualizado conforme novas funcionalidades forem disponibilizadas.

Os nomes e a localização de determinados controles podem variar conforme a versão da interface.

Recursos identificados como disponíveis no backend dependem de sua integração com a interface e da configuração do ambiente para utilização pelo usuário.

---

## 71. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Elaboração do manual de utilização da plataforma |

---

## 72. Documentações relacionadas

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados](banco-de-dados.md)
- [Documentação da API](api.md)
- [Segurança e LGPD](seguranca.md)
- [Documentação de testes](testes.md)
- [Manual de instalação e implantação](implantacao.md)

---

**TripInsight — Planeje com inteligência. Viaje com confiança.**

Projeto desenvolvido como Trabalho de Conclusão de Curso do SENAI.
