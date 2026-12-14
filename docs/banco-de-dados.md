# TripInsight — Modelagem e dicionário de dados

**Documento:** MBD-001 | **Versão:** 1.0 | **Data:** 14/12/2026

**Equipe:** Bárbara Santana, Bruna Luise e Bruna Veloso — SENAI

## 1. Escopo

Modelagem retrospectiva extraída das declarações SQLAlchemy do `models.py` fornecido. São 16 tabelas. O documento descreve o esquema declarado, não uma inspeção do banco em execução. O mecanismo efetivo depende de `database.py` e da configuração do ambiente.
## 2. Entidades
| Tabela | Finalidade |
|---|---|
| `usuarios` | Contas, credenciais e consentimento de privacidade. |
| `experiencias` | Relatos, avaliações e gastos declarados por viajantes. |
| `favoritos` | Associação entre usuários e experiências favoritas. |
| `favoritos_destinos` | Destinos favoritos identificados por slug. |
| `avaliacoes_destinos` | Notas e comentários sobre destinos. |
| `comentarios` | Comentários associados a experiências e autores. |
| `controle_financeiro` | Estrutura financeira anterior preservada. |
| `planejamentos_viagem` | Viagens planejadas e seus parâmetros. |
| `estimativas_viagem` | Simulações financeiras versionadas, fontes e preços utilizados. |
| `despesas_viagem` | Despesas efetivamente registradas para uma viagem. |
| `recuperacao_senhas` | Hashes e validade de tokens de recuperação. |
| `sessoes_usuarios` | Sessões, tokens CSRF, expiração e revogação. |
| `identidades_sociais` | Vínculos com provedores de identidade. |
| `estados_oauth` | Estados temporários para fluxos OAuth. |
| `tentativas_seguranca` | Contadores e janelas de bloqueio. |
| `denuncias_experiencias` | Registros de denúncias para moderação. |
## 3. DER lógico
```mermaid
erDiagram
    usuarios ||--o{ experiencias : "usuario_id"
    usuarios ||--o{ favoritos : "usuario_id"
    experiencias ||--o{ favoritos : "experiencia_id"
    usuarios ||--o{ favoritos_destinos : "usuario_id"
    usuarios ||--o{ avaliacoes_destinos : "usuario_id"
    experiencias ||--o{ comentarios : "experiencia_id"
    usuarios ||--o{ comentarios : "usuario_id"
    usuarios ||--o{ controle_financeiro : "usuario_id"
    usuarios ||--o{ planejamentos_viagem : "usuario_id"
    planejamentos_viagem ||--o{ estimativas_viagem : "planejamento_id"
    planejamentos_viagem ||--o{ despesas_viagem : "planejamento_id"
    usuarios ||--o{ recuperacao_senhas : "usuario_id"
    usuarios ||--o{ sessoes_usuarios : "usuario_id"
    usuarios ||--o{ identidades_sociais : "usuario_id"
    usuarios o|--o{ estados_oauth : "usuario_id"
    experiencias ||--o{ denuncias_experiencias : "experiencia_id"
    usuarios ||--o{ denuncias_experiencias : "usuario_id"
    tentativas_seguranca {
        int id PK
        string categoria
        string chave
    }
```
Cada filho possui um pai obrigatório, exceto `estados_oauth.usuario_id`, que é opcional. Um pai pode ter zero ou muitos filhos. Favoritos, comentários e denúncias associam usuários a experiências. Não existe tabela de destinos neste modelo: os slugs são campos textuais, sem FK para catálogo.
## 4. Dicionário de dados
Tipos conforme SQLAlchemy. PK = chave primária; FK = chave estrangeira; UQ = unicidade; IDX = índice declarado. Padrões Python (`default`) e SQL (`server_default`) são distintos. Nulo indica permissão de NULL.
### 4.1. `usuarios`
Classe: `Usuario`. Contas, credenciais e consentimento de privacidade.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `nome` | `String(100)` | Não | — | — |
| `email` | `String(150)` | Sim | UQ | — |
| `senha` | `String(255)` | Sim | — | — |
| `consentimento_privacidade` | `Boolean` | Não | — | default: `True`; server_default: `text('1')` |
| `consentimento_em` | `DateTime` | Sim | — | — |
| `data_cadastro` | `DateTime` | Sim | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `foto_perfil` | `String(255)` | Sim | — | — |
### 4.2. `experiencias`
Classe: `Experiencia`. Relatos, avaliações e gastos declarados por viajantes.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id (ON DELETE CASCADE) | — |
| `destino` | `String(100)` | Não | IDX | — |
| `destino_slug` | `String(100)` | Sim | IDX | — |
| `titulo` | `String(150)` | Não | — | — |
| `relato` | `Text` | Não | — | — |
| `gasto_total` | `Numeric(10, 2)` | Sim | — | — |
| `avaliacao` | `Integer` | Sim | — | — |
| `periodo_viagem` | `String(60)` | Sim | — | — |
| `duracao_dias` | `Integer` | Sim | — | — |
| `quantidade_viajantes` | `Integer` | Sim | — | — |
| `tipo_viagem` | `String(50)` | Sim | — | — |
| `categorias_despesas` | `JSON` | Sim | — | — |
| `o_que_inclui` | `Text` | Sim | — | — |
| `imagem_url` | `String(255)` | Sim | — | — |
| `data_publicacao` | `DateTime` | Sim | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `data_atualizacao` | `DateTime` | Sim | — | — |
### 4.3. `favoritos`
Classe: `Favorito`. Associação entre usuários e experiências favoritas.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id (ON DELETE CASCADE) | — |
| `experiencia_id` | `Integer` | Não | IDX, FK → experiencias.id (ON DELETE CASCADE) | — |

**Restrições declaradas:**

- `uq_usuario_experiencia_favorito` — UniqueConstraint: `usuario_id, experiencia_id`.
### 4.4. `favoritos_destinos`
Classe: `FavoritoDestino`. Destinos favoritos identificados por slug.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id | — |
| `destino_slug` | `String(100)` | Não | — | — |
| `data_adicao` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |

**Restrições declaradas:**

- `uq_usuario_destino_favorito` — UniqueConstraint: `usuario_id, destino_slug`.
### 4.5. `avaliacoes_destinos`
Classe: `AvaliacaoDestino`. Notas e comentários sobre destinos.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id | — |
| `destino_slug` | `String(100)` | Não | IDX | — |
| `nota` | `Integer` | Não | — | — |
| `comentario` | `Text` | Sim | — | — |
| `data_avaliacao` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `data_atualizacao` | `DateTime` | Sim | — | onupdate: `text('CURRENT_TIMESTAMP')` |

**Restrições declaradas:**

- `uq_usuario_avaliacao_destino` — UniqueConstraint: `usuario_id, destino_slug`.
- `ck_avaliacao_destino_nota` — CheckConstraint: `nota >= 1 AND nota <= 5`.
### 4.6. `comentarios`
Classe: `Comentario`. Comentários associados a experiências e autores.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `experiencia_id` | `Integer` | Não | FK → experiencias.id | — |
| `usuario_id` | `Integer` | Não | FK → usuarios.id | — |
| `comentario` | `Text` | Não | — | — |
| `data_comentario` | `DateTime` | Sim | — | server_default: `text('CURRENT_TIMESTAMP')` |
### 4.7. `controle_financeiro`
Classe: `ControleFinanceiro`. Estrutura financeira anterior preservada.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | FK → usuarios.id | — |
| `nome_viagem` | `String(100)` | Não | — | — |
| `orcamento_planejado` | `Numeric(10, 2)` | Não | — | — |
| `gasto_atual` | `Numeric(10, 2)` | Sim | — | server_default: `text('0.00')` |
### 4.8. `planejamentos_viagem`
Classe: `PlanejamentoViagem`. Viagens planejadas e seus parâmetros.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id | — |
| `nome_viagem` | `String(150)` | Não | — | — |
| `destino` | `String(100)` | Não | — | — |
| `destino_slug` | `String(100)` | Sim | IDX | — |
| `cidade_origem` | `String(100)` | Sim | — | — |
| `data_ida` | `Date` | Sim | — | — |
| `data_volta` | `Date` | Sim | — | — |
| `quantidade_viajantes` | `Integer` | Não | — | default: `1`; server_default: `text('1')` |
| `perfil_viagem` | `String(50)` | Sim | — | — |
| `estilo_viagem` | `String(50)` | Sim | — | — |
| `orcamento_planejado` | `Numeric(12, 2)` | Sim | — | — |
| `observacoes` | `Text` | Sim | — | — |
| `status` | `String(30)` | Não | — | default: `'planejada'`; server_default: `text("'planejada'")` |
| `identificador_legado` | `String(150)` | Sim | — | — |
| `data_criacao` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `data_atualizacao` | `DateTime` | Sim | — | onupdate: `text('CURRENT_TIMESTAMP')` |

**Restrições declaradas:**

- `ck_planejamento_quantidade_viajantes` — CheckConstraint: `quantidade_viajantes >= 1 AND quantidade_viajantes <= 100`.
- `ck_planejamento_orcamento` — CheckConstraint: `orcamento_planejado IS NULL OR orcamento_planejado >= 0`.
- `ck_planejamento_datas` — CheckConstraint: `data_ida IS NULL OR data_volta IS NULL OR data_volta >= data_ida`.
- `ck_planejamento_status` — CheckConstraint: `status IN ('planejada', 'em_andamento', 'concluida', 'cancelada')`.
- `uq_planejamento_importacao` — UniqueConstraint: `usuario_id, identificador_legado`.
### 4.9. `estimativas_viagem`
Classe: `EstimativaViagem`. Simulações financeiras versionadas, fontes e preços utilizados.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `planejamento_id` | `Integer` | Não | IDX, FK → planejamentos_viagem.id (ON DELETE CASCADE) | — |
| `versao` | `Integer` | Não | — | default: `1`; server_default: `text('1')` |
| `destino` | `String(100)` | Não | — | — |
| `destino_slug` | `String(100)` | Sim | IDX | — |
| `cidade_base` | `String(100)` | Sim | — | — |
| `quantidade_dias` | `Integer` | Não | — | — |
| `quantidade_noites` | `Integer` | Não | — | — |
| `data_ida` | `Date` | Sim | — | — |
| `data_volta` | `Date` | Sim | — | — |
| `quantidade_adultos` | `Integer` | Não | — | default: `1`; server_default: `text('1')` |
| `quantidade_criancas` | `Integer` | Não | — | default: `0`; server_default: `text('0')` |
| `idades_criancas` | `JSON` | Não | — | default: `list` |
| `perfil_viagem` | `String(50)` | Sim | — | — |
| `estilo_viagem` | `String(30)` | Não | — | default: `'economico'`; server_default: `text("'economico'")` |
| `temporada` | `String(20)` | Não | — | default: `'indefinida'`; server_default: `text("'indefinida'")` |
| `quantidade_quartos` | `Integer` | Não | — | default: `0`; server_default: `text('0')` |
| `hospedagem_gratuita` | `Boolean` | Não | — | default: `False`; server_default: `text('0')` |
| `alimentacao_inclusa` | `Boolean` | Não | — | default: `False`; server_default: `text('0')` |
| `tipo_transporte` | `String(50)` | Sim | — | — |
| `passeios_selecionados` | `JSON` | Não | — | default: `list` |
| `transfers_selecionados` | `JSON` | Não | — | default: `list` |
| `dias_passeios` | `Integer` | Não | — | default: `0`; server_default: `text('0')` |
| `valor_passagens` | `Numeric(12, 2)` | Sim | — | — |
| `valor_outros` | `Numeric(12, 2)` | Não | — | default: `0`; server_default: `text('0.00')` |
| `valores_personalizados` | `JSON` | Não | — | default: `dict` |
| `custos_categorias` | `JSON` | Não | — | default: `dict` |
| `total_minimo` | `Numeric(12, 2)` | Não | — | — |
| `total_maximo` | `Numeric(12, 2)` | Sim | — | — |
| `total_referencia` | `Numeric(12, 2)` | Sim | — | — |
| `estimativa_parcial` | `Boolean` | Não | — | default: `True`; server_default: `text('1')` |
| `categorias_pendentes` | `JSON` | Não | — | default: `list` |
| `moeda` | `String(3)` | Não | — | default: `'BRL'`; server_default: `text("'BRL'")` |
| `data_referencia_precos` | `Date` | Sim | — | — |
| `fontes_referencia` | `JSON` | Não | — | default: `list` |
| `precos_utilizados` | `JSON` | Não | — | default: `dict` |
| `avisos` | `JSON` | Não | — | default: `list` |
| `data_criacao` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |

**Restrições declaradas:**

- `uq_estimativa_planejamento_versao` — UniqueConstraint: `planejamento_id, versao`.
- `ck_estimativa_versao` — CheckConstraint: `versao >= 1`.
- `ck_estimativa_dias` — CheckConstraint: `quantidade_dias >= 1`.
- `ck_estimativa_noites` — CheckConstraint: `quantidade_noites >= 0 AND quantidade_noites < quantidade_dias`.
- `ck_estimativa_viajantes` — CheckConstraint: `quantidade_adultos >= 1 AND quantidade_criancas >= 0 AND quantidade_adultos + quantidade_criancas <= 100`.
- `ck_estimativa_quartos` — CheckConstraint: `quantidade_quartos >= 0`.
- `ck_estimativa_estilo` — CheckConstraint: `estilo_viagem IN ('economico', 'intermediario', 'confortavel')`.
- `ck_estimativa_temporada` — CheckConstraint: `temporada IN ('baixa', 'alta', 'indefinida')`.
- `ck_estimativa_total_minimo` — CheckConstraint: `total_minimo >= 0`.
- `ck_estimativa_total_maximo` — CheckConstraint: `total_maximo IS NULL OR total_maximo >= total_minimo`.
- `ck_estimativa_total_referencia` — CheckConstraint: `total_referencia IS NULL OR (total_referencia >= total_minimo AND (total_maximo IS NULL OR total_referencia <= total_maximo))`.
- `ck_estimativa_passagens` — CheckConstraint: `valor_passagens IS NULL OR valor_passagens >= 0`.
- `ck_estimativa_outros` — CheckConstraint: `valor_outros >= 0`.
- `ck_estimativa_dias_passeios` — CheckConstraint: `dias_passeios >= 0 AND dias_passeios <= quantidade_dias`.
### 4.10. `despesas_viagem`
Classe: `DespesaViagem`. Despesas efetivamente registradas para uma viagem.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `planejamento_id` | `Integer` | Não | IDX, FK → planejamentos_viagem.id (ON DELETE CASCADE) | — |
| `descricao` | `String(150)` | Não | — | — |
| `categoria` | `String(50)` | Não | — | — |
| `valor` | `Numeric(12, 2)` | Não | — | — |
| `data_despesa` | `Date` | Não | — | — |
| `forma_pagamento` | `String(50)` | Sim | — | — |
| `observacoes` | `Text` | Sim | — | — |
| `data_criacao` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `data_atualizacao` | `DateTime` | Sim | — | onupdate: `text('CURRENT_TIMESTAMP')` |

**Restrições declaradas:**

- `ck_despesa_valor_positivo` — CheckConstraint: `valor > 0`.
- `ck_despesa_categoria` — CheckConstraint: `categoria IN ('hospedagem', 'alimentacao', 'transporte', 'passeios', 'compras', 'documentacao', 'saude', 'outros')`.
### 4.11. `recuperacao_senhas`
Classe: `RecuperacaoSenha`. Hashes e validade de tokens de recuperação.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | FK → usuarios.id | — |
| `token_hash` | `String(64)` | Não | UQ | — |
| `expira_em` | `DateTime` | Não | — | — |
| `usado_em` | `DateTime` | Sim | — | — |
| `criado_em` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
### 4.12. `sessoes_usuarios`
Classe: `SessaoUsuario`. Sessões, tokens CSRF, expiração e revogação.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id (ON DELETE CASCADE) | — |
| `token_hash` | `String(64)` | Não | UQ, IDX | — |
| `csrf_token` | `String(64)` | Não | — | — |
| `expira_em` | `DateTime` | Não | IDX | — |
| `ultimo_acesso` | `DateTime` | Não | — | — |
| `criado_em` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `revogada_em` | `DateTime` | Sim | — | — |
| `ip_origem` | `String(64)` | Sim | — | — |
| `user_agent` | `String(255)` | Sim | — | — |
### 4.13. `identidades_sociais`
Classe: `IdentidadeSocial`. Vínculos com provedores de identidade.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id (ON DELETE CASCADE) | — |
| `provedor` | `String(30)` | Não | — | — |
| `provedor_usuario_id` | `String(150)` | Não | — | — |
| `email_provedor` | `String(150)` | Sim | — | — |
| `email_verificado` | `Boolean` | Não | — | default: `False`; server_default: `text('0')` |
| `nome_provedor` | `String(150)` | Sim | — | — |
| `foto_provedor` | `String(500)` | Sim | — | — |
| `criado_em` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
| `atualizado_em` | `DateTime` | Sim | — | — |

**Restrições declaradas:**

- `uq_identidade_provedor_uid` — UniqueConstraint: `provedor, provedor_usuario_id`.
- `uq_usuario_provedor_social` — UniqueConstraint: `usuario_id, provedor`.
### 4.14. `estados_oauth`
Classe: `EstadoOAuth`. Estados temporários para fluxos OAuth.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `state_hash` | `String(64)` | Não | UQ, IDX | — |
| `provedor` | `String(30)` | Não | — | — |
| `acao` | `String(20)` | Não | — | default: `'login'` |
| `usuario_id` | `Integer` | Sim | FK → usuarios.id (ON DELETE CASCADE) | — |
| `nonce` | `String(128)` | Sim | — | — |
| `code_verifier` | `String(128)` | Sim | — | — |
| `redirect_to` | `String(255)` | Sim | — | — |
| `expira_em` | `DateTime` | Não | — | — |
| `usado_em` | `DateTime` | Sim | — | — |
| `criado_em` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |
### 4.15. `tentativas_seguranca`
Classe: `TentativaSeguranca`. Contadores e janelas de bloqueio.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `categoria` | `String(50)` | Não | IDX | — |
| `chave` | `String(150)` | Não | IDX | — |
| `tentativas` | `Integer` | Não | — | default: `0` |
| `janela_inicio` | `DateTime` | Não | — | — |
| `bloqueado_ate` | `DateTime` | Sim | — | — |
| `atualizado_em` | `DateTime` | Não | — | — |

**Restrições declaradas:**

- `uq_tentativa_categoria_chave` — UniqueConstraint: `categoria, chave`.
### 4.16. `denuncias_experiencias`
Classe: `DenunciaExperiencia`. Registros de denúncias para moderação.
| Campo | Tipo | Nulo | Chaves e índices | Padrões / atualização |
|---|---|---|---|---|
| `id` | `Integer` | Não | PK, IDX | — |
| `experiencia_id` | `Integer` | Não | IDX, FK → experiencias.id (ON DELETE CASCADE) | — |
| `usuario_id` | `Integer` | Não | IDX, FK → usuarios.id (ON DELETE CASCADE) | — |
| `motivo` | `String(50)` | Não | — | — |
| `detalhes` | `String(500)` | Sim | — | — |
| `status` | `String(30)` | Não | — | default: `'pendente'`; server_default: `text("'pendente'")` |
| `criado_em` | `DateTime` | Não | — | server_default: `text('CURRENT_TIMESTAMP')` |

**Restrições declaradas:**

- `uq_denuncia_usuario_experiencia` — UniqueConstraint: `usuario_id, experiencia_id`.
## 5. Integridade e exclusão
As chaves estrangeiras marcadas com `ON DELETE CASCADE` declaram exclusão em cascata no banco. Os relacionamentos ORM com `cascade="all, delete-orphan"` também permitem exclusão de dependentes via SQLAlchemy; não equivalem a uma cascata SQL. A aplicação efetiva depende do esquema instalado e da configuração do banco, inclusive ativação de FKs no SQLite.
As estimativas e despesas pertencem ao planejamento; o controle financeiro anterior possui vínculo direto com usuário, sem FK para planejamento. A unicidade de planejamento e identificador legado protege importações com identificador preenchido, sem impor limite geral de viagens.
## 6. Estimativas e comparação financeira
O modelo preserva versões de estimativas por planejamento, incluindo fontes, data de referência, preços utilizados e custos por categoria. Valores máximos e de referência podem ser nulos; estimativas parciais registram categorias pendentes. Passagens nulas significam valor não informado, enquanto zero indica ausência desse custo. Despesas registram valores reais declarados. A lógica de cálculo e a preservação efetiva das versões devem ser verificadas no backend.
## 7. Segurança e privacidade
O modelo prevê hashes de tokens de recuperação e sessão, expiração, revogação, token CSRF, estados OAuth com nonce e code_verifier, controle de tentativas e registro de consentimento. Email e senha são anuláveis no modelo de usuário. A existência desses campos não comprova a execução correta dos controles nem conformidade integral com a LGPD. Não publicar registros reais, tokens, credenciais ou arquivos de banco com dados pessoais.
## 8. Verificações recomendadas
- Comparar o esquema instalado com os modelos e verificar migrações.
- Testar unicidade, chaves estrangeiras, restrições CHECK e exclusão de dependentes.
- Confirmar autorização por titularidade, expiração e revogação de sessões.
- Verificar versionamento de estimativas e persistência de despesas.
- Verificar tratamento de notas de experiências e valores financeiros que não possuem CHECK explícito no modelo.
Essas verificações são propostas, não resultados de testes executados.
## 9. Histórico
| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 14/12/2026 | Documentação do esquema declarado no models.py fornecido. |
[Retornar ao README](../README.md)
