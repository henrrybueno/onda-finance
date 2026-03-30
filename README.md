# Onda Finance

Uma aplicação bancária simulada para a fintech Onda Finance, desenvolvida com foco em boas práticas, código limpo e arquitetura escalável.

## 🚀 Como Rodar o Projeto

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/onda-finance.git
cd onda-finance
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Para rodar a suíte de testes (Vitest + Testing Library):
```bash
npm run test
```

5. Para gerar o build de produção:
```bash
npm run build
```

---

## 🏗️ Decisões Técnicas

- **CVA (class-variance-authority) para Variantes:**
  Facilita a criação e manutenção de múltiplas variações e estados fáceis dos componentes UI sem inflar os props ou sujar o JSX. Com Tailwind, CVA garante previsibilidade sobre as classes de forma declarativa e fortemente tipada.
  
- **Zustand vs Context API:**
  Zustand foi escolhido para o estado global do cliente (Sessão, Saldo) por evitar os re-renders desnecessários frequentes com Context API em aplicações React complexas. Sua sintaxe enxuta e hooks naturais reduzem a sobrecarga (boilerplate).

- **React Query para Dados "Mockados":**
  A adoção do TanStack Query mesmo para respostas em memória garante que o front-end opere de forma idêntica à integração real. Isso nos dá *caching*, estados de `isLoading`/`isError`, tentativas automáticas (*retries*), mantendo os componentes "burros" às minúcias da requisição em rede.

- **Separação por Features:**
  Agrupamento voltado ao domínio de negócio (ex: `features/transfer`, `features/auth`). Torna a escalabilidade e manutenção mais robustas que as organizações tradicionais por tipo (components, hooks soltos), reduz o acoplamento global e centraliza a responsabilidade da funcionalidade.

---

## 🔮 Melhorias Futuras

Mesmo atingindo os requisitos, aqui estão as trilhas de continuidade:
- **Integração com API Real & Cache Avançado:** Ligar o app aos WebSockets para streaming de transações ou SSE para conciliações instantâneas.
- **Autenticação OAuth2 + Refresh Tokens:** Uso de tokens curtos no client junto a cookies `HttpOnly` seguros para manter a sessão ininterrupta.
- **Internacionalização (i18n):** Estruturação de multi-idioma global do sistema (EN/ES) via libraries como `i18next`.
- **Modos de Visualização & Tema Dinâmico:** Implementar a troca proativa/system-default do Dark Mode e light mode.
- **Testes E2E Completos:** Adicionar `Playwright` ou `Cypress` para fluxos de transferência simulando o browser host do cliente de ponta-a-ponta, capturando falhas de regressão invisíveis nos testes unitários.

---

## 🛡️ Aspectos de Segurança

Em ecossistemas financeiros (mesmo front-end simulado), priorizamos a segurança em todas camadas:

### A) Contra Engenharia Reversa
- **Code Splitting & Ofuscação:** O Vite, embasado pelo ESBuild/Rollup, providencia a redução lógica automática garantindo a quebra do código (chunks) via Terser para frustrar interceptações no lado do cliente.
- **Redução da Lógica Exposta:** O front-end carrega apenas a instrução transacional, nenhuma regra de negócio crítica (cálculos seguros ou checagens finais de saldo) sobrevive exposta; isto deve rodar na camada do servidor, com o front assumindo resposta determinística da API.
- **CSP (Content Security Policy) Headers:** Aplicação servida sempre com definições rígidas que controlam origens seguras (script-src, style-src), mitigando tentativas de injetar pacotes.
- **Variáveis de Ambiente:** URLs de API e chaves públicas externalizadas no construtor `.env`, jamais *hardcoded* onde trackers em repol possam colher.

### B) Vazamento de Dados e Exploração
- **Gestão de Tokens (Memória vs Storage):** O código usa Zustand para state simulation, limitamos em aplicações de produção estocar JWT's sensíveis direto no localStorage a favor de variáveis locais e `Cookie HttpOnly` transmitidos pelos Browsers.
- **Prevenção XSS / Sanitização:** Todo injetor de formulário segue serialização forçada pelo ecossistema do React Hook Form + Zod, bloqueando cargas maliciosas disfarçadas de transferências que corrompam virtual DOMs do React.
- **HTTPS e Protocolos Certificados:** TLS ponta a ponta e HSTS para inibir packet sniffers interceptarem requisições rest (Interceptor axios).
- **Tratamento Seguro de Sessão:** O logout destrói os dados do React Query cache global e estado Zustand, impedindo leitura por agentes em computadores compartilhados. Interceptors limpam headers ativos da instância do `Axios` inibindo reaproveitamento, alinhado à filosofia sem rastros no lado do Console em Produção.
