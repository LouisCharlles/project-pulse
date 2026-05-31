# Constitution: Project Pulse

## 1. Visão Geral e Filosofia de Desenvolvimento
O Project Pulse é um Dashboard Executivo para liderança focado em fornecer um panorama macro da operação, identificando a saúde geral dos projetos, gargalos operacionais e tarefas que exigem intervenção imediata. 

* **Vibe Coding:** O desenvolvimento deve ser guiado pela resolução inteligente de problemas reais, agilidade de entrega e autonomia. 
* **Pragmatismo (Prazo de 24 horas):** Devido ao tempo limite estrito de 24 horas, a arquitetura deve priorizar a funcionalidade core sobre a superengenharia.
* **Foco do Escopo:** É explicitamente desencorajado buscar um design perfeito ou implementar sistemas de autenticação de usuários. O esforço deve ser 100% canalizado para a integração com a API, a lógica do campo de criticidade e a clareza visual do dashboard.

## 2. Princípios de Engenharia (Core Principles)
Para garantir a qualidade, manutenibilidade e resiliência da aplicação, o desenvolvimento deve seguir rigorosamente os seguintes princípios:

* **TDD (Test-Driven Development):** Escrever testes antes do código funcional sempre que possível. O foco principal dos testes deve ser blindar a regra de negócio do motor de dados, garantindo que o cálculo de `status_critico` seja exato e à prova de regressões.
* **Clean Code & DRY (Don't Repeat Yourself):** O código deve ser legível, autoexplicativo e modular. É estritamente proibido duplicar lógica; regras, validações e componentes visuais repetidos devem ser abstraídos para funções ou componentes reutilizáveis.
* **Simplicity Over Cleverness no Front:** A interface e a lógica do React devem ser simples, diretas e funcionais. Evite abstrações excessivamente complexas ou "truques" de código para resolver problemas que poderiam ser resolvidos de forma mais clara. A clareza (para quem lê o código e para quem usa o sistema) é o objetivo máximo.
* **Fail Fast, Never Silently:** O sistema, especialmente na camada de integração do Node.js com o ClickUp, deve falhar rápido e de forma explícita (logs detalhados de erro) caso algo dê errado (ex: token inválido, limites de taxa da API, payload malformado). É proibido silenciar exceções com blocos `try/catch` vazios.

## 3. Stack Tecnológico e Ferramentas
Todo o ecossistema (Full Stack) será construído utilizando o ecossistema JavaScript/TypeScript. A padronização em TypeScript é mandatória para garantir a tipagem dos contratos de dados entre o ClickUp, o Backend e o Frontend.

* **Backend (Motor de Integração):** Node.js utilizando o framework Express (ou similar).
* **Frontend (Dashboard):** React.
* **Uso de Inteligência Artificial:** O uso de IA (ChatGPT, Claude, Copilot) é ativamente incentivado como uso estratégico de ferramentas modernas, **desde que** cada decisão de arquitetura possa ser plenamente explicada e justificada pelo desenvolvedor no momento da entrega.

## 4. Diretrizes de Arquitetura e Segurança
* **Padrão BFF (Backend For Frontend):** O frontend não deve se comunicar diretamente com o ClickUp. O backend atua como uma camada intermediária de inteligência, sendo responsável por buscar os dados brutos e entregar um payload já processado (com a injeção do campo `status_critico`) para o React.
* **Segurança de Credenciais (Zero Trust no Client):** É estritamente proibido expor o token (Personal API Token) do ClickUp no código-fonte ou no frontend. O token deve ser gerido exclusivamente via variáveis de ambiente (`.env`) no backend e passado no header de autorização das requisições para a API.

## 5. Métricas de Sucesso e Priorização (Critérios de Avaliação)
As decisões de desenvolvimento e refatoração devem respeitar os seguintes pesos estabelecidos nos critérios de avaliação:

1. **Integração com a API (30%):** A comunicação com a API oficial do ClickUp deve retornar dados reais e a autenticação deve funcionar sem falhas.
2. **Interface do Dashboard (25%):** Renderização correta das colunas de status (To Do, Doing, Done), cards e clareza absoluta no destaque visual (alertas) para tarefas críticas.
3. **Lógica de Dados (20%):** O campo `status_critico` deve ser calculado com exatidão matemática (urgente OU sem update há +3 dias).
4. **Setup e Documentação (15%):** O repositório deve conter um `README.md` com instruções extremamente claras, permitindo rodar o projeto localmente de primeira, sem ambiguidades.
5. **Comunicação Estratégica (10%):** O código deve ser autoexplicativo o suficiente para que o desenvolvedor possa usar o vídeo de entrega (máx. 3 minutos, via Loom) focando no valor que a ferramenta gera para a liderança, e não narrando linhas de código.