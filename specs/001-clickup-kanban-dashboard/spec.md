# Feature Specification: ClickUp Kanban Dashboard

**Feature Branch**: `001-clickup-kanban-dashboard`

**Created**: 2026-05-31

**Status**: Draft

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar Tarefas em Painel Kanban (Priority: P1)

Um gestor/líder de equipe acessa o dashboard e visualiza todas as tarefas da lista do ClickUp organizadas em três colunas (To Do, Doing, Done), com nome, responsável e data exibidos em cada card.

**Why this priority**: É o núcleo do produto. Sem a renderização correta das tarefas por status, nenhuma outra funcionalidade faz sentido. Entrega visibilidade operacional imediata.

**Independent Test**: Pode ser validado abrindo o dashboard e verificando que os cards aparecem nas colunas corretas, com as informações essenciais visíveis.

**Acceptance Scenarios**:

1. **Given** o dashboard está aberto, **When** os dados são carregados do backend, **Then** as tarefas aparecem distribuídas corretamente nas colunas To Do, Doing e Done conforme o status definido no ClickUp.
2. **Given** uma tarefa está na coluna Doing, **When** o gestor visualiza o card, **Then** vê o nome da tarefa, o responsável e a data de última atualização.
3. **Given** não há tarefas em uma coluna, **When** o dashboard carrega, **Then** a coluna é exibida vazia (sem erros ou mensagens confusas).

---

### User Story 2 - Identificar Tarefas Críticas Visualmente (Priority: P2)

Um gestor bate o olho no dashboard e identifica imediatamente quais tarefas exigem atenção, pois cards com `status_critico: true` possuem marcação visual distinta (borda vermelha, ícone de alerta ou cor contrastante).

**Why this priority**: É o diferencial estratégico do produto. A identificação visual de criticidade transforma o dashboard de uma lista de tarefas em uma ferramenta de gestão de risco operacional.

**Independent Test**: Pode ser testado inserindo uma tarefa urgente ou sem atualização há mais de 3 dias no ClickUp e verificando que o card correspondente recebe a marcação visual de alerta no dashboard.

**Acceptance Scenarios**:

1. **Given** uma tarefa tem prioridade "urgent" no ClickUp, **When** o dashboard carrega, **Then** o card dessa tarefa exibe marcação visual de crítico (ex: borda vermelha ou ícone de alerta).
2. **Given** uma tarefa não foi atualizada há mais de 72 horas, **When** o dashboard carrega, **Then** o card exibe a mesma marcação visual de crítico.
3. **Given** uma tarefa é urgente E sem atualização há mais de 72 horas, **When** o dashboard carrega, **Then** o card exibe a marcação visual de crítico (regra OR, não AND).
4. **Given** uma tarefa tem prioridade normal e foi atualizada nas últimas 72 horas, **When** o dashboard carrega, **Then** o card não exibe nenhuma marcação de crítico.

---

### User Story 3 - Consultar Visão Analítica Resumida (Priority: P3)

Um gestor visualiza no topo do dashboard um bloco numérico com os totais: Total de Tarefas, Tarefas Concluídas e Tarefas Críticas, obtendo uma leitura executiva instantânea da saúde do projeto.

**Why this priority**: Complementa a visão Kanban com dados agregados que permitem ao gestor quantificar o risco operacional sem precisar contar os cards manualmente.

**Independent Test**: Pode ser testado verificando que os números no bloco analítico correspondem à contagem manual dos cards no painel.

**Acceptance Scenarios**:

1. **Given** o dashboard está carregado, **When** o gestor olha o topo da página, **Then** vê três métricas: total de tarefas, tarefas concluídas e tarefas críticas.
2. **Given** há 10 tarefas no total, 3 concluídas e 2 críticas, **When** o bloco analítico é exibido, **Then** os números correspondem exatamente a 10, 3 e 2.

---

### User Story 4 - Filtrar Tarefas por Nome ou Responsável (Priority: P4)

Um gestor digita o nome de uma pessoa ou parte do nome de uma tarefa no campo de filtro e o painel atualiza instantaneamente, exibindo apenas os cards correspondentes.

**Why this priority**: Facilita a gestão individual de membros da equipe e permite foco em tarefas específicas sem precisar vasculhar o painel completo.

**Independent Test**: Pode ser testado digitando o nome de um responsável e verificando que apenas seus cards são exibidos nas colunas.

**Acceptance Scenarios**:

1. **Given** o dashboard exibe múltiplas tarefas, **When** o gestor digita parte do nome de um responsável no filtro, **Then** apenas os cards desse responsável são exibidos nas colunas.
2. **Given** um filtro de texto está ativo, **When** o gestor apaga o texto, **Then** todos os cards voltam a ser exibidos.

---

### Edge Cases

- O que acontece quando a lista do ClickUp não tem tarefas? O dashboard deve exibir as colunas vazias sem erro.
- O que acontece quando o token do ClickUp é inválido ou expirado? O backend deve retornar erro claro e o frontend deve exibir mensagem amigável de falha.
- O que acontece quando a API do ClickUp retorna erro de limite de taxa (rate limit)? O backend deve registrar o erro e retornar resposta HTTP de erro com detalhes.
- O que acontece quando `date_updated` de uma tarefa está ausente ou malformado? O campo deve ser tratado como "não atualizado recentemente", ativando o critério de criticidade por data.
- O que acontece quando o backend está indisponível? O frontend deve exibir estado de erro sem travar ou mostrar dados parciais inconsistentes.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE buscar tarefas de uma lista específica do ClickUp usando o endpoint oficial da API, autenticado via token de API armazenado exclusivamente no backend.
- **FR-002**: O sistema DEVE calcular o campo `status_critico` para cada tarefa: o valor é `true` se a prioridade for "urgent" OU se a data de última atualização for anterior a 72 horas em relação ao momento da execução.
- **FR-003**: O sistema DEVE entregar ao frontend um payload já processado, com o campo `status_critico` injetado em cada tarefa.
- **FR-004**: O frontend DEVE exibir as tarefas em um painel Kanban com três colunas fixas: To Do, Doing e Done.
- **FR-005**: O frontend DEVE aplicar marcação visual distinta e imediata (ex: borda vermelha, cor de fundo contrastante ou ícone de alerta) em cards cujo campo `status_critico` seja `true`.
- **FR-006**: O frontend DEVE exibir no topo do dashboard um bloco de métricas com Total de Tarefas, Tarefas Concluídas e Tarefas Críticas.
- **FR-007**: O frontend DEVE oferecer filtros de texto para nome da tarefa e responsável, atualizando a exibição dos cards em tempo real.
- **FR-008**: O backend DEVE registrar logs detalhados de erros em falhas de integração (token inválido, rate limit, falha de rede) e retornar respostas HTTP de erro claras ao frontend.
- **FR-009**: O token de API do ClickUp DEVE ser gerenciado exclusivamente via variáveis de ambiente no backend e nunca exposto ao frontend ou ao repositório de código.
- **FR-010**: O repositório DEVE conter um `.env.example` documentando todas as variáveis de ambiente necessárias para execução local.
- **FR-011**: O `README.md` DEVE conter instruções completas para clonar o repositório, configurar o `.env` e iniciar os dois ambientes (backend e frontend).

### Key Entities

- **Task (Tarefa)**: Representa uma tarefa do ClickUp. Atributos relevantes: `id`, `name`, `status` (mapeado para To Do/Doing/Done), `priority`, `date_updated`, `assignees` (responsáveis), `status_critico` (booleano calculado pelo backend).
- **Assignee (Responsável)**: Membro da equipe associado a uma tarefa. Atributos: `id`, `username` ou `email`.
- **Analytics Summary (Visão Analítica)**: Agregado calculado a partir das tarefas: `total`, `completed`, `critical`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O gestor consegue visualizar todas as tarefas da lista do ClickUp no dashboard em menos de 5 segundos após abrir a página.
- **SC-002**: 100% das tarefas com prioridade "urgent" ou sem atualização há mais de 72 horas recebem marcação visual de crítico no dashboard.
- **SC-003**: O bloco de métricas no topo exibe números que correspondem exatamente à contagem dos cards visíveis no painel, sem divergências.
- **SC-004**: O filtro de texto retorna resultados em tempo real, sem atraso perceptível pelo usuário.
- **SC-005**: Qualquer falha de integração com o ClickUp (token inválido, rate limit, rede) resulta em mensagem de erro visível no frontend e log detalhado no backend, sem falha silenciosa.
- **SC-006**: Um desenvolvedor consegue clonar o repositório e subir o ambiente local com sucesso seguindo apenas as instruções do `README.md`, sem consultar documentação externa.
- **SC-007**: A suíte de testes da regra de criticidade cobre todos os quatro cenários (normal, urgente, atrasada, urgente+atrasada) e passa sem falhas.

## Assumptions

- O gestor acessa o dashboard via navegador desktop; suporte mobile está fora do escopo da entrega de 24 horas.
- A lista do ClickUp é única e pré-configurada via variável de ambiente (`LIST_ID`); não há seleção dinâmica de lista na interface.
- O mapeamento de status do ClickUp para as colunas Kanban (To Do, Doing, Done) será feito por correspondência de nome de status; tarefas com status não mapeado serão ignoradas ou agrupadas em "To Do" por padrão.
- Não há sistema de autenticação de usuários para o dashboard; o acesso é aberto localmente (conforme orientação da constituição do projeto).
- O `date_updated` retornado pelo ClickUp é um timestamp Unix em milissegundos.
- A atualização dos dados no dashboard é manual (page refresh); não há polling automático ou WebSocket no escopo.
- O ambiente de execução é local (`localhost`), não há deploy em produção no escopo desta entrega.
