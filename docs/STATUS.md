# Estado do LUPA Saúde — 26/11/2026

> Fonte de verdade atual. Tudo marcado como **verificado** tem comando e resultado registrados. Itens **pendentes**
> não foram executados. Histórico anterior em `docs/historico/STATUS_2026-11-08.md`.

## Observação do endereço público — 29/11/2026

- O endereço informado para acesso é **https://lupa-rosy.vercel.app/**; a página inicial respondeu HTTP 200.
- Em `GET /api/live/health`, esse endereço respondeu HTTP 503 com `{"status":"unconfigured"}`. A demo funciona separadamente, no navegador, com votos fictícios.
- Antes desta atualização, a Vercel indicava produção `READY` na branch `main`, commit `fa424cccf0fcd6cf33a30f10327387916c247dcb`; a demo publicada apresentava `+5 votos fictícios`. Esta branch contém a revisão para `+6`.
- A configuração de URLs e o README desta branch usam o endereço atualizado; isso não altera, por si só, o deployment nem variáveis já existentes na Vercel.

## Verificação local desta alteração — 29/11/2026

- Node 22.23.5, pnpm 10.18.0: lint, tipos e build concluídos sem erro.
- Vitest sem banco: 251 passaram, 8 pulados; os 8 testes de integração do Live passaram depois em Postgres 16 descartável com Supabase simulado.
- Smoke: rotas e health do atlas responderam; o health do Live indicou `unconfigured` no ambiente local sem banco.
- Playwright com Chromium 158 e a configuração para navegador local: 365 passaram em cinco larguras.
- Playwright do Live: 4 passaram com Postgres 16 descartável e Supabase simulado, incluindo o fluxo completo e o isolamento entre organizações.
- Os diagramas Mermaid do README tiveram a sintaxe validada. Não foram verificados Supabase real, aparelhos físicos ou leitores de tela.

Os registros a seguir referem-se à verificação de **26/11**, no endereço antigo, e são mantidos como histórico; não devem ser lidos como confirmação atual do deployment de `lupa-rosy.vercel.app`.

## Resumo

| Parte | Código em 26/11 | Testes em 26/11 | Produção histórica em 26/11 (`lupaa.vercel.app`) |
|---|---|---|---|
| Atlas de evidências | Completo | Verificado (unitários, páginas reais, E2E, axe) | Funcionando (versão anterior; esta versão **ainda não publicada**) |
| LUPA Live | Completo | Verificado com Postgres real + **Supabase simulado** | **Não implantado** (banco não provisionado) |
| `/live/demo` | Completo, votos fictícios rotulados | Verificado (E2E) | Funcionando (versão anterior ainda exibe o "Delta de Aprendizado" fabricado até o deploy) |

## Verificação executada em 26/11/2026 (contêiner Linux, Node 22.23, pnpm 10.18.0)

| Verificação | Comando | Resultado |
|---|---|---|
| Instalação | `pnpm install --frozen-lockfile` | OK |
| Lint | `pnpm run lint` | 0 erros, 0 avisos |
| Tipos | `pnpm run typecheck` | 0 erros |
| Vitest (com Postgres) | `LUPA_PG_TEST_URL=… pnpm test` | **253/253** em 36 arquivos (sem a variável: 245 + 8 pulados) |
| Build | `pnpm run build` | OK |
| Smoke HTTP | `node scripts/smoke.mjs http://127.0.0.1:3010` | 23 PASS + aviso "Live não está pronto" (esperado sem banco) |
| Playwright + axe | `pnpm run test:e2e` (5 larguras, Chromium) | **350/350**, zero violações de CSP |
| E2E do Live com banco | `node scripts/test-live-stack.mjs` | **4/4** (health, senha errada, fluxo completo, isolamento) |
| Dependências | `pnpm audit` (produção **e** desenvolvimento) | Nenhuma vulnerabilidade conhecida |
| Cobertura (Vitest, v8) | medida com plugin temporário | 51,0% das linhas (antes 36,6%); telas reais `components/routes` 56,4% (antes 7,0%) |

Observação: o Chromium usado foi o 1243 pré-instalado no contêiner; o projeto fixa 1248 (`@playwright/test` 1.64.1).
A CI (`.github/workflows/ci.yml`) foi atualizada com um job de Postgres, mas **não foi executada no GitHub** nesta remediação.

## Pendente (não executado)

- **Publicar esta versão** na Vercel e repetir o smoke em produção.
- **Provisionar o Supabase do Live** (`docs/IMPLANTACAO_LIVE.md`) e validar com Auth, e-mail e Realtime **reais**.
- **Revisão clínica independente**: nenhuma. Os 50 registros seguem `candidate`.
- **Teste com usuários**: não executado. Ferramenta pronta: `docs/validation/modelo-respostas-piloto.csv` + `scripts/pilot-report.mjs`.
- **Aparelhos físicos** (iPhone Safari, Android Chrome), VoiceOver/TalkBack, Lighthouse, Firefox/WebKit.
- **Carga** e proteção de borda (WAF/CAPTCHA) para eventos grandes.
- **Vídeo de contingência** e ensaio cronometrado do pitch.

## Cautelas que não podem ser removidas

- 50 registros são candidatos; 55 IDs incluem aliases.
- DXA mede massa magra, não força nem sarcopenia; OR não é risco absoluto.
- Nenhuma ligação causal medicamento → UTI; cenários 2031/2036/2041 são hipotéticos.
- Pedido de avaliação à Conitec não é incorporação ao SUS.
- A demonstração do Live usa votos fictícios e não mede aprendizagem.
