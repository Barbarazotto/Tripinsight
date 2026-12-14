
# Pesquisas, Fundamentação e Metodologia de Estimativas — TripInsight

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | TripInsight |
| Documento | Pesquisas e Fundamentação |
| Identificação | PES-001 |
| Versão | 1.0 |
| Data | 14/12/2026 |
| Instituição | SENAI |
| Curso | Técnico em Desenvolvimento de Sistemas |
| Equipe | Bárbara Santana, Bruna Luise e Bruna Veloso |

---

## 2. Introdução

O TripInsight foi desenvolvido a partir da identificação de dificuldades relacionadas ao planejamento turístico e financeiro de viagens.

A organização de uma viagem envolve diferentes decisões, como escolha do destino, hospedagem, alimentação, transporte, passeios e definição de orçamento.

Essas informações frequentemente estão distribuídas entre diferentes plataformas, dificultando a organização e a comparação dos custos.

Diante desse cenário, o TripInsight propõe a centralização de informações turísticas, estimativas financeiras, ferramentas de planejamento e experiências compartilhadas por viajantes.

Este documento apresenta a fundamentação da proposta, as referências registradas no projeto, a metodologia utilizada na calculadora de viagens e as limitações das informações disponibilizadas.

---

## 3. Problema identificado

O problema central abordado pelo TripInsight é a dificuldade de organizar uma viagem considerando seus possíveis custos e as despesas efetivamente realizadas.

Entre as dificuldades consideradas estão:

- Falta de centralização das informações turísticas.
- Dificuldade para prever o custo total de uma viagem.
- Variação de preços conforme o período.
- Diferenças entre estimativas e gastos efetivos.
- Dificuldade para encontrar informações contextualizadas.
- Necessidade de utilizar diferentes ferramentas de planejamento.
- Falta de acompanhamento das despesas.
- Dificuldade para comparar experiências de outros viajantes.

Esses aspectos fundamentam a proposta do sistema, mas não representam resultados quantitativos de uma pesquisa estatística com usuários.

---

## 4. Pergunta norteadora

Como uma plataforma digital pode auxiliar viajantes a planejar suas viagens, estimar despesas, acompanhar gastos e consultar experiências compartilhadas, contribuindo para decisões financeiras mais conscientes?

---

## 5. Hipótese do projeto

A centralização de informações turísticas, ferramentas financeiras e experiências de viajantes pode facilitar a organização de viagens e melhorar a compreensão dos possíveis custos envolvidos.

A utilização de estimativas personalizadas e registros de despesas permite ao usuário acompanhar diferenças entre os valores planejados e os gastos realizados.

Essa hipótese orienta a proposta do TripInsight.

Sua comprovação quantitativa dependeria de estudos específicos de utilização e avaliação com usuários.

---

## 6. Objetivo geral

Desenvolver uma plataforma web capaz de auxiliar usuários no planejamento de viagens, reunindo informações turísticas, estimativas financeiras, controle de despesas e experiências compartilhadas.

---

## 7. Objetivos específicos

- Organizar informações sobre destinos turísticos.
- Identificar categorias relevantes de despesas.
- Disponibilizar referências de preços.
- Permitir estimativas personalizadas.
- Considerar diferentes perfis de viajantes.
- Considerar diferentes estilos de viagem.
- Permitir a organização de múltiplos planejamentos.
- Facilitar o acompanhamento financeiro.
- Comparar estimativas com despesas registradas.
- Incentivar o compartilhamento de experiências.
- Apresentar limitações das informações financeiras.
- Promover decisões mais conscientes.

---

## 8. Justificativa

O planejamento financeiro é uma etapa importante da organização de viagens.

A ausência de uma previsão adequada pode dificultar a definição do orçamento e a identificação de despesas adicionais.

Além disso, valores apresentados em diferentes fontes podem considerar condições distintas, como quantidade de pessoas, duração da viagem, localização da hospedagem e serviços incluídos.

O TripInsight busca reduzir essa dificuldade por meio de uma estrutura que permite contextualizar as informações financeiras e personalizar os cálculos.

A proposta não consiste em garantir preços ou substituir fornecedores turísticos, mas em oferecer ferramentas de apoio ao planejamento.

---

## 9. Caracterização da pesquisa

A fundamentação do projeto apresenta características de pesquisa aplicada, exploratória e documental.

| Classificação | Aplicação |
|---|---|
| Aplicada | Desenvolvimento de uma solução tecnológica para um problema identificado |
| Exploratória | Investigação das necessidades relacionadas ao planejamento turístico |
| Documental | Consulta a informações, referências e materiais disponíveis |
| Qualitativa | Análise das características dos destinos e serviços |
| Quantitativa | Tratamento matemático dos valores utilizados nas estimativas |

A classificação quantitativa refere-se ao processamento dos dados financeiros.

Não representa a realização de uma pesquisa estatística com uma amostra de participantes.

---

## 10. Metodologia de levantamento das informações

A estrutura de pesquisa e organização das informações pode ser representada pelas seguintes etapas:

1. Identificação dos destinos.
2. Identificação das principais categorias de despesas.
3. Consulta a referências turísticas e financeiras.
4. Organização dos valores por unidade de cobrança.
5. Identificação de informações indisponíveis.
6. Estruturação de faixas de preços.
7. Registro das referências disponíveis.
8. Implementação das regras de cálculo.
9. Apresentação de avisos e limitações.
10. Possibilidade de personalização pelo usuário.

O processo busca transformar informações de diferentes naturezas em uma estrutura utilizável pela aplicação.

---

## 11. Fluxo da metodologia

```mermaid
flowchart TD
    A["Identificação do problema"] --> B["Levantamento de informações"]
    B --> C["Pesquisa de destinos"]
    C --> D["Referências de preços"]
    D --> E["Organização por categoria"]
    E --> F["Base centralizada"]
    F --> G["Calculadora de viagens"]
    G --> H["Estimativa personalizada"]
    H --> I["Registro de despesas"]
    I --> J["Comparação financeira"]
```

---

## 12. Fontes primárias e secundárias

O projeto diferencia informações conforme sua origem.

### Fontes primárias

Podem incluir:

- Tarifas divulgadas diretamente por atrações.
- Informações oficiais de fornecedores.
- Pesquisas publicadas por órgãos públicos.
- Despesas registradas pelo próprio viajante.
- Relatos publicados diretamente pelos usuários.

### Fontes secundárias

Podem incluir:

- Guias turísticos.
- Blogs de viagens.
- Plataformas de estimativas.
- Roteiros publicados.
- Materiais informativos sobre destinos.

A origem de uma informação não garante automaticamente sua precisão ou atualização.

---

## 13. Classificação das informações financeiras

| Tipo | Descrição |
|---|---|
| Referência pesquisada | Valor associado a uma fonte registrada |
| Tarifa divulgada | Preço informado por fornecedor ou atração |
| Faixa estimada | Intervalo utilizado como referência |
| Hipótese de simulação | Valor utilizado sem verificação suficiente |
| Valor personalizado | Informação fornecida pelo usuário |
| Despesa registrada | Gasto informado no controle financeiro |
| Relato declarado | Valor compartilhado em uma experiência |
| Informação indisponível | Categoria sem referência suficiente |

Essas classificações evitam tratar informações de naturezas diferentes como se possuíssem o mesmo nível de confiabilidade.

---

## 14. Critérios de seleção das informações

Os critérios recomendados para seleção e atualização das referências incluem:

- Identificação da origem.
- Relação com o destino.
- Clareza sobre a unidade de cobrança.
- Identificação do serviço.
- Disponibilidade da informação.
- Data de referência.
- Condições de utilização.
- Possibilidade de atualização.
- Identificação de restrições.
- Distinção entre preço inicial e preço completo.

A base atual possui status preliminar e deve continuar sendo revisada.

---

## 15. Destinos contemplados

A base centralizada de preços possui 17 destinos cadastrados.

### 15.1 Destinos originais

| Destino | UF | Identificador |
|---|---|---|
| Gramado | RS | gramado |
| Porto de Galinhas | PE | porto-de-galinhas |
| Salvador | BA | salvador |
| Rio de Janeiro | RJ | rio-de-janeiro |
| Foz do Iguaçu | PR | foz-do-iguacu |
| Maragogi | AL | maragogi |
| Lençóis Maranhenses | MA | lencois-maranhenses |
| Bonito | MS | bonito |
| Campos do Jordão | SP | campos-do-jordao |

### 15.2 Destinos adicionais da base de preços

| Destino | UF | Identificador |
|---|---|---|
| São Paulo | SP | sao-paulo |
| Florianópolis | SC | florianopolis |
| Fortaleza | CE | fortaleza |
| Natal | RN | natal |
| Recife e Olinda | PE | recife-e-olinda |
| Brasília | DF | brasilia |
| Búzios | RJ | buzios |
| Manaus | AM | manaus |

A presença de um destino na base de preços do backend não significa necessariamente que ele esteja disponível em todas as páginas do catálogo visual.

---

## 16. Status das informações

Os destinos originais possuem referências financeiras registradas, embora determinadas categorias ainda apresentem informações incompletas.

Os oito destinos adicionais foram inicialmente estruturados com hipóteses de simulação para hospedagem, alimentação e transporte.

Essas hipóteses não devem ser apresentadas como preços efetivamente pesquisados ou comprovados.

Referências complementares de atrações também foram registradas para determinados destinos adicionais.

A existência dessas referências não valida automaticamente todas as categorias financeiras do destino.

---

## 17. Base centralizada de preços

O arquivo responsável pela organização das referências financeiras é:

`backend/precos_destinos.py`

A centralização permite que diferentes funcionalidades utilizem uma estrutura comum de informações.

Entre os benefícios estão:

- Redução da duplicidade de dados.
- Organização das referências.
- Facilidade de manutenção.
- Padronização das categorias.
- Reutilização das informações.
- Identificação de valores indisponíveis.
- Integração com a calculadora.
- Registro das fontes utilizadas.

---

## 18. Configurações da base

| Configuração | Valor |
|---|---|
| Moeda | BRL |
| Data de referência geral | 09/12/2026 |
| Consultas complementares registradas | 11/12/2026 |
| Destinos cadastrados | 17 |
| Estilos de viagem | 3 |
| Categorias financeiras | 7 |
| Status de verificação | Preliminar |

As datas representam os registros existentes no código-fonte.

Não constituem comprovação de que todos os preços estavam vigentes nessas datas.

---

## 19. Estrutura das informações

Cada destino pode reunir informações como:

| Campo | Finalidade |
|---|---|
| slug | Identificador do destino |
| nome | Nome apresentado |
| estado | Estado brasileiro |
| uf | Unidade federativa |
| imagem | Referência visual |
| moeda | Moeda utilizada |
| data_referencia | Data de referência |
| status_verificacao | Situação da verificação |
| hospedagem | Referências de hospedagem |
| alimentacao | Referências de alimentação |
| transporte | Referências de transporte |
| passeios | Atrações cadastradas |
| transfers | Serviços de deslocamento |
| taxas | Custos adicionais |
| passagens | Informações sobre passagens |
| fontes_referencia | Referências registradas |
| relatos_reais | Estrutura para relatos |
| aviso | Informações e limitações |

---

## 20. Categorias financeiras

A calculadora utiliza sete categorias.

| Categoria | Descrição |
|---|---|
| Hospedagem | Custos relacionados à acomodação |
| Alimentação | Despesas com refeições |
| Transporte | Deslocamentos locais e transfers |
| Passeios | Atividades e atrações selecionadas |
| Passagens | Deslocamento de ida e volta até o destino |
| Taxas | Cobranças adicionais cadastradas |
| Outros | Gastos complementares informados |

As categorias permitem apresentar os custos de forma organizada.

---

## 21. Estilos de viagem

A base contempla três estilos.

### Econômico

Prioriza referências de menor custo.

### Intermediário

Busca representar uma combinação entre conforto e custo.

### Confortável

Utiliza referências relacionadas a serviços de maior conforto.

Nem todos os destinos possuem informações suficientes para todas as categorias e estilos.

Quando uma referência estiver indisponível, o sistema não deve inventar automaticamente um valor para preencher a lacuna.

---

## 22. Perfis de viajantes

A estrutura da calculadora permite considerar diferentes configurações de viagem.

Exemplos:

- Viajante individual.
- Casal.
- Família.
- Grupo de amigos.
- Adultos acompanhados de crianças.

Os cálculos consideram os parâmetros efetivamente informados, como quantidade de adultos, crianças, quartos, dias e atividades.

Não existe um multiplicador financeiro universal aplicado apenas pelo nome do perfil de viagem.

---

## 23. Unidades de cobrança

| Unidade | Interpretação |
|---|---|
| quarto_noite | Valor por quarto e por noite |
| pessoa_dia | Valor por pessoa e por dia |
| pessoa | Valor individual |
| grupo | Valor por grupo |
| veiculo | Valor por veículo |
| pessoa_dia_passeio | Valor por pessoa e dia de passeio |
| valor_total | Valor total informado |

A identificação da unidade é essencial para evitar multiplicações incorretas.

---

## 24. Estrutura das faixas de preços

A base utiliza valores mínimos e máximos.

```python
{
    "minimo": Decimal("250.00"),
    "maximo": Decimal("420.00")
}
```

Quando o valor máximo não estiver disponível, ele pode ser representado por `None`.

Isso permite diferenciar uma faixa completa de um serviço que possui somente preço inicial conhecido.

---

## 25. Exemplo de referência existente — Gramado

A tabela abaixo apresenta valores cadastrados na base para Gramado.

| Categoria | Estilo | Unidade | Mínimo | Máximo |
|---|---|---|---:|---:|
| Hospedagem | Econômico | Quarto/noite | R$ 250 | R$ 420 |
| Hospedagem | Intermediário | Quarto/noite | R$ 450 | R$ 800 |
| Hospedagem | Confortável | Quarto/noite | R$ 800 | R$ 1.620 |
| Alimentação | Econômico | Pessoa/dia | R$ 80 | R$ 115 |
| Transporte | Econômico | Pessoa/dia | R$ 10 | R$ 25 |

Os valores correspondem às referências cadastradas no código-fonte.

Não representam cotações realizadas em tempo real.

As referências intermediárias e confortáveis de alimentação e transporte encontram-se indisponíveis nessa estrutura.

---

## 26. Hipóteses dos destinos adicionais

Os valores abaixo correspondem às hipóteses econômicas inicialmente cadastradas para simulação.

| Destino | Hospedagem por quarto/noite | Alimentação por pessoa/dia | Transporte por pessoa/dia |
|---|---:|---:|---:|
| São Paulo | R$ 180–320 | R$ 65–110 | R$ 15–35 |
| Florianópolis | R$ 180–350 | R$ 70–120 | R$ 20–50 |
| Fortaleza | R$ 150–300 | R$ 60–105 | R$ 15–40 |
| Natal | R$ 150–300 | R$ 60–105 | R$ 20–45 |
| Recife e Olinda | R$ 160–320 | R$ 65–110 | R$ 15–40 |
| Brasília | R$ 180–340 | R$ 70–120 | R$ 20–45 |
| Búzios | R$ 200–400 | R$ 75–130 | R$ 20–50 |
| Manaus | R$ 160–320 | R$ 65–115 | R$ 20–45 |

**Atenção:** esses valores são hipóteses de simulação não verificadas.

Não devem ser utilizados como evidência de pesquisa de mercado concluída.

---

## 27. Arquitetura da calculadora

O arquivo responsável pelo processamento das estimativas é:

`backend/calculadora_viagem.py`

A calculadora utiliza informações provenientes da base centralizada e parâmetros fornecidos pelo usuário.

```mermaid
flowchart LR
    A["Usuário"] --> B["Interface"]
    B --> C["API FastAPI"]
    C --> D["Validação Pydantic"]
    D --> E["Calculadora"]
    F["precos_destinos.py"] --> E
    E --> G["Custos por categoria"]
    G --> H["Totais e avisos"]
    H --> C
    C --> B
    H --> I["Persistência quando solicitada"]
```

---

## 28. Parâmetros da estimativa

Entre os parâmetros considerados estão:

- Destino.
- Cidade-base.
- Quantidade de dias.
- Quantidade de noites.
- Data de ida e volta.
- Quantidade de adultos.
- Quantidade de crianças.
- Idades das crianças.
- Perfil de viagem.
- Estilo de viagem.
- Temporada.
- Quantidade de quartos.
- Hospedagem gratuita.
- Alimentação inclusa.
- Tipo de transporte.
- Transfers selecionados.
- Passeios selecionados.
- Quantidade de visitas.
- Dias de passeio.
- Valor das passagens.
- Valores personalizados.
- Outros gastos.

Essas informações permitem adaptar a estimativa às características da viagem.

---

## 29. Precisão monetária

A calculadora utiliza o tipo `Decimal` do Python para representar valores financeiros.

```python
ZERO = Decimal("0.00")
CENTAVOS = Decimal("0.01")
```

O arredondamento utiliza:

```python
ROUND_HALF_UP
```

Os valores monetários são organizados com duas casas decimais.

Essa abordagem evita determinadas imprecisões associadas ao uso de números de ponto flutuante em operações financeiras.

---

## 30. Cálculo de faixas

A função `calcular_faixa()` multiplica uma referência de preço pela quantidade correspondente.

### Fórmulas

```text
Custo mínimo = Preço mínimo × Quantidade

Custo máximo = Preço máximo × Quantidade
```

Quando ambos os limites estiverem disponíveis:

```text
Valor de referência = (Custo mínimo + Custo máximo) / 2
```

O valor de referência corresponde ao ponto médio da faixa.

Não representa uma média estatística obtida de uma amostra de preços.

Quando a quantidade for zero, o custo é classificado como gratuito.

Quando não existir referência de preço, o custo é classificado como indisponível.

---

## 31. Cálculo de hospedagem

A função `calcular_hospedagem()` considera:

- Quantidade de quartos.
- Quantidade de noites.
- Estilo de viagem.
- Hospedagem gratuita.
- Valor personalizado.

### Fórmula

```text
Quantidade de diárias = Quartos × Noites

Hospedagem mínima = Diárias × Preço mínimo por quarto/noite

Hospedagem máxima = Diárias × Preço máximo por quarto/noite
```

### Exemplo

Considerando a referência econômica cadastrada para Gramado:

```text
Quartos: 1
Noites: 4

Preço mínimo: R$ 250
Preço máximo: R$ 420

Mínimo = 1 × 4 × 250 = R$ 1.000

Máximo = 1 × 4 × 420 = R$ 1.680

Referência = (1.000 + 1.680) / 2

Referência = R$ 1.340
```

O exemplo demonstra a fórmula utilizando os valores cadastrados.

Não representa uma reserva de hospedagem.

---

## 32. Hospedagem gratuita e personalizada

Quando a viagem não possui pernoite, a hospedagem recebe custo zero.

Quando o usuário informa hospedagem gratuita, o custo também recebe valor zero.

Caso seja informado um valor personalizado, ele substitui a faixa padrão, desde que a hospedagem não tenha sido anteriormente classificada como gratuita.

O valor personalizado representa o custo total informado pelo usuário.

---

## 33. Cálculo de alimentação

A função `calcular_alimentacao()` considera o número total de viajantes e a duração da viagem.

### Fórmulas

```text
Viajantes = Adultos + Crianças

Alimentação mínima =
Viajantes × Dias × Preço mínimo diário

Alimentação máxima =
Viajantes × Dias × Preço máximo diário
```

### Exemplo

```text
Viajantes: 2
Dias: 5

Preço mínimo diário: R$ 80
Preço máximo diário: R$ 115

Mínimo = 2 × 5 × 80 = R$ 800

Máximo = 2 × 5 × 115 = R$ 1.150

Referência = R$ 975
```

Quando a alimentação estiver totalmente inclusa, o custo adicional da categoria será zero.

O usuário também pode informar um valor personalizado.

---

## 34. Alimentação infantil

Na ausência de valores personalizados ou alimentação inclusa, a calculadora utiliza a mesma referência diária para adultos e crianças.

O sistema apresenta um aviso sobre essa condição.

Essa regra representa uma simplificação do modelo de cálculo.

Não significa que os custos reais de alimentação infantil sejam necessariamente iguais aos de adultos.

---

## 35. Cálculo de transporte local

Na modalidade de estimativa padrão:

```text
Transporte mínimo =
Viajantes × Dias × Preço mínimo diário

Transporte máximo =
Viajantes × Dias × Preço máximo diário
```

A calculadora também considera:

- Transporte sem custo.
- Valores personalizados.
- Transfers.
- Modalidades sem tarifa cadastrada.

Quando não existir uma referência adequada, o sistema informa a indisponibilidade e pode solicitar um valor personalizado.

---

## 36. Cálculo de transfers

A função `calcular_transfer()` considera:

- Quantidade de viajantes.
- Quantidade de trechos.
- Trechos incluídos no serviço.
- Unidade de cobrança.
- Capacidade dos veículos.
- Quantidade de veículos.
- Valor personalizado.

### Quantidade de pacotes

```text
Pacotes = Arredondamento para cima(
    Trechos solicitados / Trechos incluídos
)
```

A função `ceil()` é utilizada para arredondar a quantidade para cima.

---

## 37. Transfers cobrados por pessoa

Quando a unidade de cobrança é individual:

```text
Quantidade = Viajantes × Pacotes

Custo = Quantidade × Tarifa individual
```

Caso existam crianças, a tarifa por pessoa também é aplicada a elas.

A calculadora apresenta um aviso sobre essa condição.

---

## 38. Transfers cobrados por veículo ou grupo

Quando existe capacidade cadastrada:

```text
Quantidade mínima de veículos =
Arredondamento para cima(
    Viajantes / Capacidade
)
```

Posteriormente:

```text
Quantidade de cobranças =
Veículos × Pacotes
```

### Exemplo ilustrativo

```text
Viajantes: 7
Capacidade: 4 pessoas

Veículos necessários = ceil(7 / 4)

Veículos necessários = 2
```

Se o usuário informar uma quantidade inferior à necessária, a calculadora gera um erro.

Quando a capacidade não estiver disponível, a calculadora pode solicitar informações complementares.

---

## 39. Transporte personalizado

O usuário pode informar o valor total de transporte.

Quando esse valor é utilizado, ele substitui os custos calculados de transporte local e transfers.

Caso existam transfers selecionados, o sistema apresenta um aviso sobre a substituição.

Isso evita que o mesmo custo seja somado duas vezes.

---

## 40. Cálculo de passeios

A função `calcular_passeio()` considera:

- Atração selecionada.
- Quantidade de adultos.
- Crianças participantes.
- Idades.
- Quantidade de visitas.
- Unidade de cobrança.
- Capacidade.
- Temporada.
- Tarifas infantis.
- Valores personalizados.

O cálculo é realizado individualmente para cada passeio.

Posteriormente, os custos são somados na categoria correspondente.

---

## 41. Passeios cobrados por pessoa

### Fórmula geral

```text
Custo dos adultos =
Adultos participantes × Visitas × Tarifa adulta

Custo das crianças =
Soma das tarifas aplicáveis × Visitas

Custo total =
Custo dos adultos + Custo das crianças
```

Quando uma atração possui faixa de preços, os limites mínimo e máximo são processados separadamente.

---

## 42. Tarifas infantis

A base permite cadastrar tarifas infantis considerando intervalos de idade.

```python
{
    "idade_minima": 3,
    "idade_maxima": 15,
    "preco": {
        "minimo": Decimal("78"),
        "maximo": Decimal("78")
    }
}
```

Esse exemplo corresponde à estrutura de tarifa infantil cadastrada para o Mini Mundo.

Quando a idade estiver dentro do intervalo, a tarifa infantil correspondente é utilizada.

Quando não existir uma tarifa infantil confirmada para a idade informada, a calculadora utiliza a tarifa adulta como referência e apresenta um aviso.

---

## 43. Exemplo de cálculo de passeio

Considerando as tarifas cadastradas para o Mini Mundo:

```text
Tarifa adulta: R$ 156
Tarifa infantil aplicável: R$ 78

Adultos: 2
Crianças elegíveis: 1
Visitas: 1

Custo dos adultos = 2 × 156 = R$ 312

Custo infantil = 1 × 78 = R$ 78

Total = R$ 390
```

Os valores representam dados cadastrados no projeto.

Sua vigência deve ser confirmada diretamente com a atração.

---

## 44. Passeios gratuitos

Quando um passeio está identificado como gratuito, seu custo padrão é representado por zero.

Um valor personalizado informado para o passeio possui precedência sobre essa classificação.

A gratuidade da atração não significa necessariamente ausência de despesas relacionadas ao deslocamento, alimentação ou outros serviços.

---

## 45. Passeios cobrados por grupo ou veículo

A calculadora considera a capacidade cadastrada para determinar a quantidade mínima necessária.

```text
Grupos necessários =
Arredondamento para cima(
    Participantes / Capacidade
)

Quantidade de cobranças =
Grupos × Visitas
```

Quando a capacidade não estiver disponível, o usuário poderá precisar informar a quantidade de grupos ou um valor personalizado.

---

## 46. Sazonalidade

A função `obter_preco_passeio()` contempla tratamento específico de temporada para determinadas atrações de Bonito.

Os identificadores considerados são:

- gruta-lago-azul
- rio-da-prata

### Baixa temporada

Utiliza o limite mínimo cadastrado como valor fixo da faixa.

### Alta temporada

Utiliza o limite máximo cadastrado como valor fixo, quando disponível.

### Temporada indefinida

Preserva a faixa original.

Essa regra não representa um reajuste sazonal automático aplicado a todos os destinos ou serviços.

---

## 47. Cálculo de passagens

A calculadora não realiza cotação automática de passagens.

O usuário deve informar o valor total das passagens de ida e volta de todos os viajantes.

Quando o valor não for informado:

- A categoria recebe o status `nao_incluido`.
- A categoria é identificada como pendente.
- A estimativa é classificada como parcial.
- Um aviso é apresentado.

Dessa forma, a ausência do valor não é interpretada como passagem gratuita.

---

## 48. Cálculo de taxas

As taxas podem utilizar diferentes unidades de cobrança.

| Unidade | Quantidade considerada |
|---|---|
| pessoa_dia_passeio | Viajantes × Dias de passeio |
| pessoa_dia | Viajantes × Dias da viagem |
| pessoa | Total de viajantes |
| grupo | Uma cobrança |

O usuário pode substituir os valores calculados por um valor personalizado.

Quando existirem possíveis isenções, a calculadora pode apresentar um aviso para confirmação das condições com o fornecedor.

---

## 49. Outros gastos

A categoria de outros gastos utiliza o valor informado pelo usuário.

Pode representar despesas adicionais, como:

- Compras.
- Lembranças.
- Serviços complementares.
- Gastos não contemplados nas categorias anteriores.

O valor informado é incorporado diretamente ao cálculo.

---

## 50. Valores personalizados

A calculadora permite substituir determinadas referências por valores fornecidos pelo usuário.

Essa funcionalidade é importante quando o viajante possui:

- Cotação própria.
- Reserva previamente realizada.
- Hospedagem com familiares.
- Tarifas promocionais.
- Pacotes turísticos.
- Informações mais atualizadas.
- Condições específicas de contratação.

Os valores personalizados devem ser informados corretamente para evitar distorções no resultado.

---

## 51. Status dos custos

| Status | Significado |
|---|---|
| calculado | Custo processado a partir das referências |
| gratuito | Custo representado por zero |
| personalizado | Valor fornecido pelo usuário |
| indisponivel | Informação insuficiente |
| parcial | Categoria com componentes pendentes |
| nao_incluido | Custo não informado ou não contemplado |

O status calculado não garante que o preço seja atualizado ou verificado.

Também não garante a existência de um limite máximo.

---

## 52. Estimativas parciais

Uma estimativa é classificada como parcial quando pelo menos uma categoria apresenta um dos seguintes status:

- indisponivel
- nao_incluido
- parcial

Nessa situação, o sistema soma os valores mínimos conhecidos.

O total máximo e o valor de referência geral permanecem indisponíveis.

O usuário é informado de que existem categorias ainda não calculadas.

---

## 53. Estimativas sem limite máximo

Uma estimativa pode não possuir categorias pendentes e, ainda assim, não apresentar um limite máximo.

Isso ocorre quando algum serviço possui somente um preço inicial conhecido.

Nesse caso:

- O total mínimo é apresentado.
- O total máximo permanece indisponível.
- O valor de referência geral permanece indisponível.
- Um aviso informa a ausência de limite máximo.

Essa situação é diferente de uma estimativa classificada como parcial.

---

## 54. Cálculo do total mínimo

O total mínimo corresponde à soma dos valores mínimos conhecidos das categorias.

```text
Total mínimo =
Hospedagem mínima
+ Alimentação mínima
+ Transporte mínimo
+ Passeios mínimos
+ Passagens informadas
+ Taxas mínimas
+ Outros gastos
```

Categorias sem valor conhecido não contribuem numericamente para essa soma.

Quando existem pendências, o resultado não deve ser interpretado como o custo mínimo garantido da viagem completa.

---

## 55. Cálculo do total máximo

O total máximo somente é calculado quando:

- A estimativa não possui categorias pendentes.
- Todas as categorias possuem valor máximo disponível.

```text
Total máximo =
Soma dos valores máximos das categorias
```

Quando essas condições não forem atendidas, o resultado permanece indisponível.

---

## 56. Cálculo do valor de referência

Quando os limites mínimo e máximo estiverem disponíveis:

```text
Total de referência =
(Total mínimo + Total máximo) / 2
```

### Exemplo ilustrativo

```text
Total mínimo: R$ 3.000

Total máximo: R$ 5.000

Referência = (3.000 + 5.000) / 2

Referência = R$ 4.000
```

O resultado representa o ponto médio matemático da faixa.

Não representa uma previsão probabilística ou garantia de gasto.

---

## 57. Estimativa por pessoa

Quando existe um total de referência:

```text
Estimativa por pessoa =
Total de referência / Quantidade de viajantes
```

Essa divisão representa uma distribuição média do custo total.

Não significa que cada viajante terá exatamente o mesmo gasto individual.

---

## 58. Estimativa por dia

Quando existe um total de referência:

```text
Estimativa por dia =
Total de referência / Quantidade de dias
```

Esse indicador auxilia na compreensão do custo diário médio da viagem.

Não corresponde necessariamente ao valor gasto em cada dia.

---

## 59. Simulação comparativa — viajante individual e família

A simulação utiliza as referências econômicas cadastradas para Gramado.

### Parâmetros

| Informação | Individual | Família |
|---|---:|---:|
| Viajantes | 1 | 4 |
| Dias | 5 | 5 |
| Noites | 4 | 4 |
| Quartos informados | 1 | 2 |

### Resultados

| Categoria | Individual | Família |
|---|---:|---:|
| Hospedagem mínima | R$ 1.000 | R$ 2.000 |
| Hospedagem máxima | R$ 1.680 | R$ 3.360 |
| Alimentação mínima | R$ 400 | R$ 1.600 |
| Alimentação máxima | R$ 575 | R$ 2.300 |
| Transporte mínimo | R$ 50 | R$ 200 |
| Transporte máximo | R$ 125 | R$ 500 |
| Subtotal mínimo | R$ 1.450 | R$ 3.800 |
| Subtotal máximo | R$ 2.380 | R$ 6.160 |

Os valores representam somente as três categorias apresentadas.

Não incluem passagens, passeios, taxas ou outros gastos.

A simulação demonstra que determinados custos variam por pessoa, enquanto outros dependem da quantidade de quartos.

---

## 60. Fluxo completo da calculadora

```mermaid
flowchart TD
    A["Receber parâmetros"] --> B["Validar dados"]
    B --> C["Localizar destino"]
    C --> D["Validar passeios e transfers"]
    D --> E["Calcular hospedagem"]
    E --> F["Calcular alimentação"]
    F --> G["Calcular transporte"]
    G --> H["Calcular passeios"]
    H --> I["Processar passagens"]
    I --> J["Calcular taxas e outros"]
    J --> K["Identificar categorias pendentes"]
    K --> L["Somar mínimos conhecidos"]
    L --> M{"Máximo disponível?"}
    M -->|Sim| N["Calcular máximo e referência"]
    M -->|Não| O["Manter máximo indisponível"]
    N --> P["Calcular médias"]
    P --> Q["Organizar resultado"]
    O --> Q
    Q --> R["Retornar fontes e avisos"]
```

---

## 61. Validação das informações

A calculadora utiliza os modelos:

- `EstimativaViagemCreate`
- `EstimativaViagemResponse`

Esses modelos são definidos no arquivo `schemas.py`.

A validação contribui para impedir a utilização de parâmetros incompatíveis.

Entre as verificações relacionadas estão:

- Destinos reconhecidos.
- Quantidade de viajantes.
- Duração da viagem.
- Idades das crianças.
- Valores monetários.
- Identificadores de passeios.
- Identificadores de transfers.
- Quantidades selecionadas.
- Capacidade dos serviços.

A existência de validações no código não substitui os testes de execução.

---

## 62. Avisos apresentados

A calculadora possui mecanismos para comunicar limitações.

Entre os avisos possíveis estão:

- Base de preços preliminar.
- Cidade-base diferente da referência.
- Tarifas infantis não confirmadas.
- Alimentação calculada igualmente para adultos e crianças.
- Capacidade de veículos não confirmada.
- Transporte adicional não informado.
- Passagens não incluídas.
- Nenhum passeio selecionado.
- Categorias pendentes.
- Ausência de limite máximo.
- Necessidade de confirmação com fornecedores.

Os avisos repetidos são removidos antes da preparação do resultado.

---

## 63. Cidade-base de referência

Determinados destinos podem possuir uma cidade-base utilizada como referência financeira.

Quando o usuário seleciona uma cidade-base diferente daquela registrada, a calculadora apresenta um aviso.

Os preços não são automaticamente recalculados para a nova cidade-base.

Essa limitação evita interpretar uma referência regional como se fosse uma cotação específica de outra localidade.

---

## 64. Resultado da estimativa

A resposta da calculadora pode reunir:

- Parâmetros informados.
- Nome do destino.
- Cidade-base.
- Custos por categoria.
- Total mínimo.
- Total máximo.
- Total de referência.
- Indicador de estimativa parcial.
- Categorias pendentes.
- Moeda.
- Data de referência dos preços.
- Fontes de referência.
- Dados da base utilizada.
- Avisos.
- Quantidade de viajantes.
- Estimativa por pessoa.
- Estimativa por dia.

Essa estrutura permite apresentar resultados contextualizados.

---

## 65. Persistência e rastreabilidade

O sistema possui suporte ao armazenamento de estimativas associadas aos planejamentos.

A função `preparar_estimativa_banco()` organiza os dados para persistência.

Entre as informações preservadas estão:

- Parâmetros utilizados.
- Custos por categoria.
- Totais calculados.
- Fontes de referência.
- Data de referência.
- Dados da base de preços utilizada.
- Categorias pendentes.
- Avisos.

Os campos derivados de quantidade total de viajantes, estimativa por pessoa e estimativa por dia são removidos nessa preparação por não possuírem colunas próprias na tabela.

A preservação das referências contribui para compreender posteriormente as condições consideradas no cálculo.

---

## 66. Versionamento das estimativas

A modelagem de dados permite associar diferentes versões de estimativas ao mesmo planejamento.

Isso possibilita preservar referências de cálculos realizados em momentos distintos.

Uma estimativa anteriormente salva não deve ser interpretada automaticamente como uma cotação atualizada.

---

## 67. Controle financeiro

O controle financeiro permite registrar despesas associadas a um planejamento.

Diferentemente da calculadora, que trabalha com referências e valores previstos, o controle financeiro utiliza informações declaradas pelo usuário sobre seus gastos.

A distinção é importante:

| Informação | Natureza |
|---|---|
| Estimativa | Previsão de custos |
| Orçamento | Limite financeiro planejado |
| Despesa | Gasto registrado |
| Saldo | Diferença entre orçamento e despesas |

---

## 68. Comparação entre orçamento e despesas

### Fórmulas

```text
Total gasto = Soma das despesas registradas

Saldo = Orçamento - Total gasto
```

Quando o orçamento é positivo:

```text
Percentual utilizado =
(Total gasto / Orçamento) × 100
```

### Exemplo ilustrativo

```text
Orçamento: R$ 5.000

Despesas: R$ 3.800

Saldo = 5.000 - 3.800

Saldo = R$ 1.200

Percentual utilizado = 76%
```

---

## 69. Comparação entre estimativa e gastos

A comparação financeira permite analisar diferenças entre uma referência estimada e os gastos registrados.

### Fórmula conceitual

```text
Diferença = Gasto registrado - Estimativa de referência
```

### Interpretação

| Resultado | Significado |
|---|---|
| Negativo | Gasto inferior à referência |
| Zero | Gasto igual à referência |
| Positivo | Gasto superior à referência |

A comparação deve considerar estimativas completas e compatíveis com as características da viagem.

A ausência de categorias relevantes pode produzir uma comparação inadequada.

---

## 70. Exemplo de comparação financeira

Os valores abaixo são fictícios e possuem finalidade demonstrativa.

| Categoria | Estimativa | Despesa registrada | Diferença |
|---|---:|---:|---:|
| Hospedagem | R$ 1.500 | R$ 1.400 | -R$ 100 |
| Alimentação | R$ 900 | R$ 1.000 | +R$ 100 |
| Transporte | R$ 800 | R$ 750 | -R$ 50 |
| Passeios | R$ 600 | R$ 500 | -R$ 100 |
| Outros | R$ 200 | R$ 150 | -R$ 50 |
| Total | R$ 4.000 | R$ 3.800 | -R$ 200 |

Nesse cenário, as despesas registradas ficaram R$ 200 abaixo da estimativa.

O exemplo não representa uma viagem efetivamente realizada.

---

## 71. Experiências compartilhadas

A comunidade de experiências permite que usuários publiquem informações relacionadas às viagens realizadas.

Entre os dados previstos estão:

- Destino.
- Relato.
- Gasto total.
- Avaliação.
- Duração.
- Período.
- Quantidade de viajantes.
- Tipo de viagem.
- Categorias de despesas.
- Imagem.

Essas informações podem complementar as referências financeiras disponibilizadas pelo sistema.

---

## 72. Distinção entre relatos e preços pesquisados

Os relatos publicados pelos usuários representam informações autodeclaradas.

A plataforma não realiza necessariamente uma verificação independente de comprovantes ou documentos financeiros.

Por esse motivo, um relato deve ser interpretado considerando:

- Contexto da viagem.
- Quantidade de viajantes.
- Período.
- Serviços incluídos.
- Duração.
- Características individuais.

A estrutura estática `relatos_reais` encontra-se vazia na base de preços analisada.

Portanto, não são apresentados relatos reais estáticos como evidência de pesquisa concluída.

As experiências cadastradas pelos usuários constituem uma fonte dinâmica e separada.

---

## 73. Comparabilidade das informações

A comparação de gastos entre diferentes viagens deve considerar condições semelhantes.

| Fator | Influência |
|---|---|
| Destino | Diferenças regionais de preços |
| Temporada | Variação de demanda e tarifas |
| Duração | Quantidade de dias e noites |
| Viajantes | Quantidade de participantes |
| Hospedagem | Tipo e quantidade de quartos |
| Alimentação | Serviços e refeições incluídos |
| Transporte | Modalidade de deslocamento |
| Passeios | Atividades selecionadas |
| Passagens | Cidade de origem e período |
| Estilo | Preferências de conforto |

Comparar somente o valor total pode gerar interpretações incorretas.

---

## 74. Referências financeiras registradas

As referências abaixo estão registradas na base de preços do projeto.

### Gramado

- [Maro Tecnologia — Quanto custa viajar para Gramado](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/gramado/)
- [Ouviram — Lugares para viajar no Brasil](https://ouviram.com.br/turismo/lugares-para-viajar-no-brasil)

### Porto de Galinhas

- [Maro Tecnologia — Quanto custa viajar para Porto de Galinhas](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/porto-de-galinhas/)

### Salvador

- [Maro Tecnologia — Quanto custa viajar para Salvador](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/salvador/)

### Rio de Janeiro

- [Maro Tecnologia — Quanto custa viajar para o Rio de Janeiro](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/rio-de-janeiro/)
- [Maro Tecnologia — Ferramenta de custos de viagem](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/)

### Foz do Iguaçu

- [Maro Tecnologia — Quanto custa viajar para Foz do Iguaçu](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/foz-do-iguacu/)

### Maragogi

- [Destinos Definitivos — Roteiro de quatro dias em Maragogi](https://destinosdefinitivos.com.br/roteiro-4-dias-maragogi-barato/)

### Lençóis Maranhenses

- [Viaja na Milha — Turistômetro Lençóis Maranhenses](https://viajanamilha.com.br/turistometro/lencois-maranhenses)
- [Visite Lençóis Maranhenses — Quanto custa](https://visitelencoismaranhenses.com.br/quanto-custa/)
- [Tripvelio — Quanto custa viajar para os Lençóis Maranhenses](https://tripvelio.com/roteiros/lencois-maranhenses/quanto-custa/)

### Bonito

- [Maro Tecnologia — Quanto custa viajar para Bonito](https://www.marotecnologia.com.br/ferramentas/quanto-custa-viajar/bonito/)

### Campos do Jordão

- [Procon-SP — Pesquisa de hospedagem e alimentação em destinos de inverno](https://www.procon.sp.gov.br/precos-de-hospedagem-e-alimentacao-em-campos-do-jordao-sao-roque-e-serra-negra-procon-sp-divulga-pesquisa-para-auxiliar-o-consumidor-a-planejar-suas-ferias-em-alguns-destinos-de-inverno/)
- [Procon-SP — Relatório Projeto Inverno 2026](https://www.procon.sp.gov.br/wp-content/uploads/2026/07/Relatorio-Projeto-Inverno-2026.pdf)

As referências foram reproduzidas conforme os registros do código-fonte.

Sua disponibilidade, conteúdo e vigência devem ser conferidos antes de novas atualizações financeiras.

---

## 75. Referências complementares de atrações

### São Paulo

- [MASP](https://masp.com.br/pt-br/visite)
- [Aquário de São Paulo](https://aquariodesp.com.br/site/preco-e-horarios/)
- [Pinacoteca de São Paulo](https://pinacoteca.org.br/visita/ingresso/)
- [Museu do Futebol](https://museudofutebol.org.br/horarios-e-ingressos/)

### Florianópolis

- [Discover Florianópolis — Ilha do Campeche](https://discoverflorianopolis.org/ilha-do-campeche/)
- [Projeto Tamar](https://tamar.com.br/centros_visitantes.php?cod=8)

### Fortaleza e região

- [Beach Park — Aqua Park](https://ingresso.beachpark.com.br/aqua-park/p)

### Natal

- [Passeios Abertos — Buggy pelo litoral norte](https://passeiosabertos.com/passeios/buggy-litoral-norte)

### Recife e Olinda

- [Instituto Ricardo Brennand](https://www.institutoricardobrennand.org.br/index.php/horarioseingressos)
- [Oficina Francisco Brennand](https://oficinafranciscobrennand.org.br/visite/)

### Brasília

- [Cadastro Nacional de Museus — Memorial JK](https://cadastro.museus.gov.br/museus/memorial-jk/)

### Búzios

- [Agência Búzios — Passeio de escuna](https://agenciabuzios.com.br/passeio-escuna-tradicional)
- [Nomades — Passeio de escuna em Búzios](https://www.nomades.com/pt/buzios/passeio-escuna-id1595)

### Manaus

- [Teatro Amazonas](https://teatroamazonas.com.br/horarios/)
- [Museu da Amazônia](https://museudaamazonia.org.br/visita/)

Essas referências complementam a identificação de atrações e serviços turísticos.

Não validam automaticamente as hipóteses financeiras de hospedagem, alimentação e transporte dos destinos adicionais.

---

## 76. Confiabilidade das informações

A confiabilidade de uma referência depende de diferentes fatores.

| Critério | Importância |
|---|---|
| Origem identificada | Permite consultar a informação original |
| Data de referência | Auxilia na avaliação da atualidade |
| Unidade de cobrança | Evita interpretações incorretas |
| Condições comerciais | Identifica restrições |
| Abrangência | Define quais serviços estão incluídos |
| Atualização | Reduz o risco de valores desatualizados |
| Transparência | Permite reconhecer limitações |

A base atual deve ser considerada preliminar.

Não foi estabelecida uma certificação independente da precisão de todos os preços.

---

## 77. Limitações da pesquisa

Entre as limitações identificadas estão:

- Variação constante dos preços turísticos.
- Ausência de cotação em tempo real.
- Informações incompletas em determinadas categorias.
- Ausência de referências para alguns estilos.
- Hipóteses não verificadas em destinos adicionais.
- Ausência de relatos reais na estrutura estática.
- Diferenças entre cidades-base.
- Tarifas infantis nem sempre disponíveis.
- Capacidade de determinados serviços não confirmada.
- Possibilidade de taxas adicionais.
- Dependência de informações fornecidas pelo usuário.
- Ausência de estudo estatístico de precisão das estimativas.
- Ausência de garantia de disponibilidade dos serviços.

Essas limitações devem ser consideradas durante a utilização da plataforma.

---

## 78. Limitações matemáticas

O modelo utiliza faixas de preços e operações aritméticas determinísticas.

Ele não utiliza:

- Inteligência artificial para previsão de preços.
- Modelos de aprendizado de máquina.
- Distribuições probabilísticas.
- Intervalos estatísticos de confiança.
- Previsão automática de inflação.
- Cotação automática de passagens.
- Monitoramento contínuo de tarifas.

O valor de referência corresponde ao ponto médio matemático das faixas disponíveis.

---

## 79. Estratégia de atualização das referências

Recomenda-se realizar atualizações periódicas da base.

### Procedimento

1. Identificar referências desatualizadas.
2. Consultar fontes disponíveis.
3. Confirmar unidades de cobrança.
4. Verificar condições comerciais.
5. Registrar os valores encontrados.
6. Atualizar as datas de referência.
7. Registrar as fontes.
8. Identificar informações indisponíveis.
9. Revisar os avisos.
10. Executar testes da calculadora.
11. Registrar as alterações no GitHub.

---

## 80. Fluxo de manutenção da pesquisa

```mermaid
flowchart TD
    A["Identificar referência"] --> B["Consultar fonte"]
    B --> C{"Informação suficiente?"}
    C -->|Sim| D["Atualizar preço e condições"]
    C -->|Não| E["Registrar indisponibilidade"]
    D --> F["Atualizar data e referência"]
    E --> F
    F --> G["Revisar cálculos"]
    G --> H["Testar"]
    H --> I["Versionar alteração"]
```

---

## 81. Cenários recomendados para validação financeira

| ID | Cenário | Resultado esperado |
|---|---|---|
| PF-001 | Hospedagem por quarto/noite | Multiplicação correta |
| PF-002 | Viagem sem pernoite | Hospedagem com custo zero |
| PF-003 | Hospedagem gratuita | Custo zero |
| PF-004 | Alimentação por pessoa/dia | Multiplicação correta |
| PF-005 | Alimentação inclusa | Custo adicional zero |
| PF-006 | Tarifa infantil disponível | Aplicação da tarifa correspondente |
| PF-007 | Tarifa infantil indisponível | Referência adulta e aviso |
| PF-008 | Passeio gratuito | Custo padrão zero |
| PF-009 | Passeio com múltiplas visitas | Multiplicação correta |
| PF-010 | Transfer por pessoa | Cobrança proporcional |
| PF-011 | Transfer por veículo | Respeito à capacidade |
| PF-012 | Veículos insuficientes | Rejeição da configuração |
| PF-013 | Passagens não informadas | Estimativa parcial |
| PF-014 | Categoria indisponível | Identificação da pendência |
| PF-015 | Preço somente inicial | Ausência de total máximo |
| PF-016 | Valores personalizados | Substituição da referência |
| PF-017 | Baixa temporada em atração aplicável | Utilização do mínimo |
| PF-018 | Alta temporada em atração aplicável | Utilização do máximo |
| PF-019 | Estimativa completa | Cálculo dos totais |
| PF-020 | Estimativa parcial | Soma dos mínimos conhecidos |
| PF-021 | Arredondamento monetário | Duas casas decimais |
| PF-022 | Destino inexistente | Rejeição |
| PF-023 | Passeio de outro destino | Rejeição |
| PF-024 | Cidade-base diferente | Apresentação de aviso |
| PF-025 | Salvamento da estimativa | Preservação das referências |

Os cenários representam testes recomendados.

Sua inclusão neste documento não significa que tenham sido executados ou aprovados.

---

## 82. Ética na apresentação dos dados

O TripInsight deve apresentar informações financeiras de maneira responsável.

Entre os princípios considerados estão:

- Não apresentar hipóteses como pesquisas comprovadas.
- Não inventar relatos de viajantes.
- Não garantir preços futuros.
- Identificar informações indisponíveis.
- Registrar referências.
- Informar limitações.
- Diferenciar estimativas de despesas.
- Respeitar direitos autorais.
- Proteger informações pessoais.
- Incentivar a confirmação dos valores com fornecedores.

A transparência é fundamental para preservar a confiança dos usuários.

---

## 83. Resultados técnicos da pesquisa

A análise das informações permitiu estruturar uma solução composta por:

- Base centralizada de preços.
- Organização por destinos.
- Categorias financeiras.
- Faixas de preços.
- Unidades de cobrança.
- Estilos de viagem.
- Tarifas infantis.
- Regras de capacidade.
- Tratamento específico de sazonalidade.
- Personalização de valores.
- Identificação de pendências.
- Cálculo monetário com Decimal.
- Registro das referências.
- Persistência de estimativas.
- Comparação com despesas registradas.

Esses resultados representam entregas técnicas identificadas no código.

Não representam comprovação de economia financeira obtida por usuários.

---

## 84. Contribuição do TripInsight

O principal diferencial proposto pelo TripInsight consiste na integração de informações turísticas e ferramentas financeiras em um único ambiente.

A plataforma busca permitir que o usuário:

1. Conheça um destino.
2. Consulte referências financeiras.
3. Personalize sua estimativa.
4. Organize um planejamento.
5. Registre despesas.
6. Compare valores previstos e registrados.
7. Compartilhe sua experiência.

Esse fluxo contribui para uma visão mais organizada das diferentes etapas de uma viagem.

---

## 85. Possibilidades de evolução

Entre as possibilidades futuras estão:

- Ampliação das referências verificadas.
- Atualização periódica dos preços.
- Integração com fornecedores turísticos.
- Cotação de passagens.
- Ampliação das tarifas infantis.
- Melhoria das referências por temporada.
- Pesquisa com usuários.
- Validação estatística das estimativas.
- Análise de diferenças entre estimativas e despesas.
- Ampliação do catálogo.
- Monitoramento da qualidade das informações.
- Automação de testes financeiros.

Essas possibilidades não são apresentadas como funcionalidades concluídas.

---

## 86. Referências tecnológicas

- [Python Documentation](https://docs.python.org/3/)
- [Python Decimal](https://docs.python.org/3/library/decimal.html)
- [Python Math](https://docs.python.org/3/library/math.html)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Pydantic](https://docs.pydantic.dev/)
- [SQLAlchemy](https://docs.sqlalchemy.org/)
- [SQLite](https://www.sqlite.org/docs.html)
- [MySQL](https://dev.mysql.com/doc/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [GitHub Documentation](https://docs.github.com/)

As referências tecnológicas auxiliam na compreensão das ferramentas e métodos utilizados na implementação.

---

## 87. Arquivos relacionados

| Arquivo | Responsabilidade |
|---|---|
| precos_destinos.py | Base centralizada de referências financeiras |
| calculadora_viagem.py | Processamento das estimativas |
| schemas.py | Validação dos parâmetros e resultados |
| models.py | Estrutura de persistência |
| main.py | Integração com a API e operações do sistema |
| database.py | Configuração da conexão com o banco |

---

## 88. Considerações finais

O desenvolvimento do TripInsight demonstra a aplicação de conhecimentos de programação, modelagem de dados, desenvolvimento web e processamento de informações financeiras em uma solução voltada ao planejamento turístico.

A estrutura de estimativas permite considerar diferentes configurações de viagem, unidades de cobrança, tarifas, valores personalizados e informações indisponíveis.

A centralização das referências e o registro das condições utilizadas contribuem para a transparência e manutenção da aplicação.

A comparação entre estimativas e despesas registradas representa uma das principais propostas de valor do sistema.

Entretanto, os resultados devem ser interpretados como ferramentas de apoio ao planejamento, e não como garantias de preços ou previsões financeiras exatas.

O TripInsight busca proporcionar maior autonomia, organização e confiança ao usuário durante o planejamento de suas viagens.

---

## 89. Histórico de revisões

| Versão | Data | Descrição |
|---|---|---|
| 1.0 | 14/12/2026 | Consolidação da fundamentação, referências e metodologia financeira |

---

## 90. Documentações relacionadas

- [README principal](../README.md)
- [Requisitos do sistema](requisitos.md)
- [Arquitetura do sistema](arquitetura.md)
- [Banco de dados](banco-de-dados.md)
- [Documentação da API](api.md)
- [Segurança e LGPD](seguranca.md)
- [Documentação de testes](testes.md)
- [Manual de instalação e implantação](implantacao.md)
- [Manual do usuário](manual-usuario.md)
- [Gestão e desenvolvimento do projeto](gestao-projeto.md)

---

**TripInsight — Planeje com inteligência. Viaje com confiança.**

Projeto desenvolvido como Trabalho de Conclusão de Curso do SENAI.
