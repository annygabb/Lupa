# LUPA Saúde

### Evidência antes da conclusão.

O **LUPA Saúde** é uma plataforma educacional que ajuda a interpretar pesquisas sobre medicamentos para emagrecimento, como semaglutida e tirzepatida, além de temas relacionados à composição corporal, saúde mental e cuidados críticos. A experiência conecta uma afirmação ao estudo de origem e mostra tanto os resultados quanto os limites do que pode ser concluído.

**[Acessar o LUPA Saúde](https://lupa-rosy.vercel.app/)** · [Explorar evidências](https://lupa-rosy.vercel.app/evidencias) · [Comparar estudos](https://lupa-rosy.vercel.app/comparar) · [Experimentar a demonstração do Live](https://lupa-rosy.vercel.app/live/demo)

> O LUPA é um **MVP educacional**: não diagnostica, não prescreve, não calcula risco individual e não substitui a avaliação de profissionais de saúde. As referências estão em curadoria e ainda não passaram por revisão clínica independente.

## Sumário

- [Problema, público e proposta](#problema-público-e-proposta)
- [Estado atual e limites](#estado-atual-e-limites)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Dados e diagramas](#dados-e-diagramas)
- [Tecnologias](#tecnologias)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Executar localmente](#executar-localmente)
- [Configuração do LUPA Live](#configuração-do-lupa-live)
- [Rotas e API](#rotas-e-api)
- [Segurança e privacidade](#segurança-e-privacidade)
- [Qualidade e testes](#qualidade-e-testes)
- [Limites científicos e próximos passos](#limites-científicos-e-próximos-passos)
- [Documentação complementar](#documentação-complementar)

## Problema, público e proposta

Resultados científicos podem circular como números isolados ou conclusões que os estudos não sustentam. O LUPA organiza fontes, população, métodos, resultados e limitações em uma experiência de leitura e comparação.

Seu público inclui estudantes, profissionais em formação e pessoas que querem compreender as pesquisas e conversar de forma mais informada com profissionais de saúde. O impacto pretendido é apoiar a leitura crítica de evidências; **o projeto ainda não mediu esse impacto em um estudo com usuários**.

Por exemplo, no subestudo de composição corporal do SURMOUNT-1, aproximadamente 25% do **peso perdido** foi classificado como massa magra. Isso não quer dizer que uma pessoa perdeu 25% dos músculos. O LUPA apresenta a fonte, o contexto e as conclusões que não podem ser extraídas desse resultado.

## Estado atual e limites

| Parte | Situação |
|---|---|
| **Site público** | [lupa-rosy.vercel.app](https://lupa-rosy.vercel.app/). A página inicial foi acessada em 29/11/2026. |
| **Versão do código** | Este README descreve o código desta branch. Antes desta atualização, a Vercel indicava a branch `main` no commit `fa424cc`; confirme o deployment atual antes de assumir que a versão pública contém as mesmas alterações. |
| **Atlas de evidências** | Catálogo e regras versionados no repositório. O atlas não precisa de banco nem de login. |
| **LUPA Live** | Implementado no código e testado em ambiente controlado com Postgres real e Supabase simulado. Em 29/11/2026, `/api/live/health` do endereço público retornou `503` e `unconfigured`. |
| **Live demo** | `/live/demo` é uma simulação no navegador, sem login e sem banco. Os votos são fictícios e não representam um resultado medido de aprendizagem. |
| **Curadoria** | 50 registros canônicos; 55 IDs de origem incluem aliases. As referências continuam em curadoria, sem revisão clínica independente. |
| **Validação com usuários** | Ainda não executada no registro de status do projeto. O protocolo está em `docs/validation/`. |

Na consulta realizada antes desta atualização, em 29/11, o site público exibia a versão da demo com **+5 votos fictícios**; esta branch contém a revisão para **+6 votos fictícios**. Consulte [docs/STATUS.md](docs/STATUS.md) para o registro detalhado.

## Funcionalidades

| Experiência | O que permite fazer |
|---|---|
| **Passe a lupa na manchete** | Selecionar afirmações curadas e consultar o que o estudo permite ou não afirmar. |
| **Raio-X de manchetes** | Relacionar uma frase ao acervo curado por regras determinísticas. Não utiliza IA generativa. |
| **Explorador de evidências** | Pesquisar e filtrar referências por tema, medicamento, tipo de estudo, ano ou origem. |
| **Passaporte da Evidência** | Consultar fonte, população, achados, limitações e status de revisão; exportar JSON ou Markdown. |
| **Comparador** | Ler duas referências lado a lado e entender por que seus resultados não são automaticamente combináveis. |
| **Músculos e UTI / saúde mental** | Explorar investigações guiadas com limites de população, método e causalidade. |
| **Projeções** | Alterar premissas de um grupo fictício e observar cenários hipotéticos, sensibilidade e exportações CSV/JSON. |
| **Experiências e dossiê** | Explorar reflexões educativas e exportar no navegador um documento rastreável. |
| **LUPA Live** | Código para sessões institucionais com organizador, QR, votação e feedback. A disponibilidade depende de configuração e implantação. |
| **Live demo** | Simular no próprio navegador uma sessão entre telão e celular, com dados fictícios. |

## Arquitetura

O projeto é um **monólito modular** em Next.js App Router: interface, rotas HTTP e domínio ficam no mesmo repositório, mas em módulos com responsabilidades distintas.

Há duas áreas com necessidades diferentes:

1. **Atlas:** catálogo público versionado em arquivos, interpretação determinística e cenários calculados pela aplicação. Não requer banco de dados.
2. **LUPA Live:** para sessões reais, requer autenticação institucional e persistência compartilhada em um projeto Supabase dedicado. Quando o serviço não está configurado, a API informa a indisponibilidade.

### Visão geral das camadas

```mermaid
flowchart TD
    Pessoa["Pessoa usuária"] --> Interface["Páginas e componentes"]
    Interface --> Dominio["Regras de evidência, comparação e cenários"]
    Dominio --> Catalogo["Catálogo científico versionado"]
    Interface --> API["Rotas HTTP do Next.js"]
    API --> Dominio
    API --> Live["Serviços do LUPA Live"]
    Live --> Banco["Supabase: Postgres e Auth"]
```

O diagrama descreve as dependências do **código**. A ligação com Supabase é necessária apenas para o Live real e não comprova que ele esteja configurado no site público.

| Camada | Localização | Responsabilidade |
|---|---|---|
| Páginas e API | `app/` | Rotas do App Router, metadados, páginas e endpoints HTTP. |
| Interface | `components/` | Componentes do atlas, experiências, navegação e telas do Live. |
| Domínio | `features/` | Contratos, busca, interpretação, comparação, cenários, evidências e ingestão. |
| Infraestrutura | `lib/` | Apresentação de dados, logs, configuração do site, integração e segurança do Live. |
| Banco do Live | `supabase/migrations/` | Esquema, funções, permissões, políticas e controles do Postgres. |
| Verificação | `tests/` | Testes unitários, integração, navegador, acessibilidade e suporte. |

### Fluxo da evidência

1. O catálogo em `features/evidence/*.seed.json` é carregado e normalizado.
2. A busca e os filtros consultam os registros unificados; aliases apontam para o registro canônico.
3. O motor determinístico relaciona afirmações curadas às fontes e aplica regras de interpretação.
4. O comparador avalia diferenças entre estudos e bloqueia a combinação automática dos resultados.
5. A interface mostra a fonte, os limites e o estado de curadoria. Exportações preservam a rastreabilidade.

### Fluxo do LUPA Live

1. Um organizador autenticado pode criar uma sessão para uma organização na qual tenha permissão.
2. O participante acessa o código da sessão; o servidor emite uma sessão assinada para os fluxos permitidos.
3. Os votos são submetidos à API, que verifica origem, sessão, fase e limites; o banco registra o voto pseudonimizado.
4. O organizador avança as fases; o telão busca o estado público. O Realtime envia avisos genéricos de atualização, com polling como alternativa.
5. Após o encerramento, o participante pode enviar feedback opcional. Resumos com menos de cinco respostas são suprimidos.

```mermaid
stateDiagram-v2
    [*] --> pre: sessão criada
    pre --> reveal: revelar evidência
    reveal --> post: abrir segunda rodada
    post --> closed: encerrar
    closed --> [*]
```

Eventos expirados são apresentados como encerrados. A demonstração `/live/demo` é separada desse fluxo persistente: roda no navegador com dados fictícios.

### Decisões arquiteturais

- [ADR 0001 — monólito modular e atlas sem banco](docs/adr/0001-monolito-modular.md)
- [ADR 0002 — interpretação determinística](docs/adr/0002-interpretacao-deterministica.md)
- [ADR 0003 — Supabase isolado para o LUPA Live](docs/adr/0003-lupa-live-supabase.md)
- [Arquitetura detalhada](docs/ARCHITECTURE.md)

## Dados e diagramas

### Atlas: catálogo local, não banco relacional

O acervo é mantido nos arquivos do repositório e unificado pelo domínio da aplicação. O Passaporte, a busca e o comparador consomem esses registros; as projeções usam premissas hipotéticas fornecidas no laboratório.

| Dados | Local de origem | Uso |
|---|---|---|
| Referências e informações científicas | `features/evidence/catalog.seed.json` e `supplemental.seed.json` | Busca, filtros, fichas e fontes. |
| Contratos e catálogo unificado | `features/evidence/` | Validação, aliases, status de curadoria e exportação. |
| Afirmações e interpretações | `features/interpretation/` | Respostas determinísticas e limites das conclusões. |
| Comparação e elegibilidade | `features/comparison/` e `features/evidence/projection-guard.ts` | Avaliar compatibilidade e bloquear extrapolações. |
| Premissas e cenários | `features/scenarios/` | Cálculo e análise de sensibilidade de cenários hipotéticos. |

As experiências em `/relatos` não enviam respostas ao servidor; o dossiê educacional é gerado no navegador.

### LUPA Live: modelo institucional

O diagrama abaixo representa as relações definidas nas migrações. `AUTH_USERS` corresponde a `auth.users` do Supabase; as demais entidades pertencem ao esquema `public`.

```mermaid
erDiagram
    AUTH_USERS ||--o{ LUPA_ORGANIZATION_MEMBERS : participa
    LUPA_ORGANIZATIONS ||--o{ LUPA_ORGANIZATION_MEMBERS : possui
    LUPA_ORGANIZATIONS o|--o{ LUPA_LIVE_EVENTS : organiza
    AUTH_USERS o|--o{ LUPA_LIVE_EVENTS : cria
    LUPA_ORGANIZATIONS ||--o{ LUPA_LIVE_AUDIT : registra
    AUTH_USERS ||--o{ LUPA_LIVE_AUDIT : executa

    AUTH_USERS {
        uuid id PK
    }
    LUPA_ORGANIZATIONS {
        uuid id PK
        text name
        text slug UK
        timestamptz created_at
    }
    LUPA_ORGANIZATION_MEMBERS {
        uuid organization_id PK,FK
        uuid user_id PK,FK
        text role
    }
    LUPA_LIVE_EVENTS {
        uuid id PK
        text code UK
        uuid organization_id FK
        uuid created_by FK
        text phase
    }
    LUPA_LIVE_AUDIT {
        bigint id PK
        uuid organization_id FK
        uuid actor_id FK
        text event_code
        text action
    }
```

`organization_id` e `created_by` são opcionais no esquema de eventos para preservar compatibilidade com registros antigos. Na auditoria, `event_code` é texto, **não uma chave estrangeira** para a tabela de eventos.

### LUPA Live: sessões, votos e feedback

```mermaid
erDiagram
    LUPA_LIVE_EVENTS ||--o{ LUPA_LIVE_VOTES : recebe
    LUPA_LIVE_EVENTS ||--o{ LUPA_EVENT_FEEDBACK : recebe
    LUPA_LIVE_EVENTS ||--o{ LUPA_LIVE_RATE_LIMITS : limita

    LUPA_LIVE_EVENTS {
        uuid id PK
        text code UK
        text claim_id
        text phase
        timestamptz expires_at
    }
    LUPA_LIVE_VOTES {
        bigint id PK
        uuid event_id FK
        text phase
        smallint option_index
        text session_hash
    }
    LUPA_EVENT_FEEDBACK {
        bigint id PK
        uuid event_id FK
        text session_hash
        smallint clarity
        smallint usefulness
    }
    LUPA_LIVE_RATE_LIMITS {
        uuid event_id PK,FK
        text session_hash PK
        timestamptz minute_bucket PK
        integer attempts
    }
```

A tabela independente `lupa_rate_limits` guarda contadores genéricos por escopo, identificador pseudonimizado e janela de tempo; ela não possui chave estrangeira para os eventos.

| Tabela | Finalidade e regra principal |
|---|---|
| `lupa_organizations` | Organizações institucionais e slug único. |
| `lupa_organization_members` | Vínculo entre organização e usuário, com papéis como `owner`, `admin` e `organizer`. |
| `lupa_live_events` | Código, questão, alternativas, fase, validade e vínculo institucional da sessão. |
| `lupa_live_votes` | Votos pseudonimizados; há restrição de um voto por evento, fase e sessão. |
| `lupa_event_feedback` | Notas de clareza e utilidade, uma por sessão e evento. |
| `lupa_live_audit` | Ações institucionais, como criação, avanço de fase e exclusão de evento. |
| `lupa_live_rate_limits` | Limitação de tentativas de voto por evento e sessão. |
| `lupa_rate_limits` | Limites gerais por escopo e janela, com identificadores transformados por HMAC. |

**Fonte de verdade do esquema:** [migrações do Supabase](supabase/migrations/). A existência dessas migrações no repositório não indica que tenham sido aplicadas no ambiente público.

## Tecnologias

| Tecnologia | Uso |
|---|---|
| Next.js 16 e App Router | Páginas, rotas e funções do servidor. |
| React 19 e TypeScript | Interface e tipagem. |
| Tailwind CSS 4 e CSS do projeto | Estilização responsiva. |
| Zod 4 | Validação de contratos e entradas. |
| GSAP e Lenis | Movimento e rolagem, respeitando os controles existentes de redução de movimento. |
| Supabase / PostgreSQL | Persistência, Auth e avisos Realtime do Live quando configurado. |
| QRCode | Geração de QR Codes para sessões e demonstrações. |
| Vitest | Testes unitários e de integração. |
| Playwright e axe | Fluxos de navegador e verificações automatizadas de acessibilidade. |
| GitHub Actions | Pipeline descrito em `.github/workflows/ci.yml`. |

## Estrutura do repositório

```text
app/                     Páginas, layout, estilos e rotas de API
components/atlas/        Componentes do atlas e da página inicial
components/routes/       Interfaces das rotas científicas
components/experience/   Experiências e exportação de dossiê
components/live/         Participante, telão, organizador e demo
features/                Regras de domínio, catálogo e cenários
lib/                     Configuração, integração, segurança e logs
supabase/migrations/     Esquema e funções do banco do Live
supabase/rollback/       Reversão da migração documentada
tests/                   Unitários, integração, E2E e suporte
scripts/                 Desenvolvimento, smoke, ingestão e retenção
docs/                    Arquitetura, metodologia, status e validação
public/                  Imagens, fontes e outros arquivos públicos
```

## Executar localmente

**Requisitos:** Node.js 22 e pnpm 10.18.0. Git é necessário para clonar o repositório.

```bash
git clone https://github.com/annygabb/Lupa.git
cd Lupa
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000). O atlas e `/live/demo` não precisam de variáveis de ambiente. Para trabalhar com uma branch específica, faça o checkout dela antes da instalação.

Para usar o **evento local em memória** do Live, somente em desenvolvimento:

```bash
LUPA_LIVE_ALLOW_LOCAL_DEMO=true LUPA_LIVE_SIGNING_SECRET=segredo-local-de-teste-com-32-caracteres pnpm dev
```

No PowerShell do Windows, use:

```powershell
$env:LUPA_LIVE_ALLOW_LOCAL_DEMO = "true"
$env:LUPA_LIVE_SIGNING_SECRET = "segredo-local-de-teste-com-32-caracteres"
pnpm dev
```

Abra `http://localhost:3000/live/CAFE2026BEEF`. Esse modo não é persistente e não habilita login institucional. A demo `/live/demo` é outra experiência e não precisa dessa configuração.

## Configuração do LUPA Live

O arquivo [.env.example](.env.example) documenta as variáveis. Mantenha segredos fora do Git e configure ambientes de desenvolvimento, homologação e produção separadamente.

| Variável | Finalidade | Exposição |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase dedicado. | Pública |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Chave publicável usada pelos recursos de cliente. | Pública |
| `SUPABASE_SECRET_KEY` | Acesso privilegiado do servidor ao banco. | **Somente servidor** |
| `LUPA_LIVE_SIGNING_SECRET` | Assinatura de sessões e pseudonimização; mínimo de 32 caracteres. | **Somente servidor** |
| `LUPA_APP_BASE_URL` | Endereço canônico usado em fluxos como QR e recuperação. | Servidor |
| `LUPA_ALLOWED_ORIGINS` | Origens adicionais confiáveis do mesmo app, quando necessárias. | Servidor |

O endereço configurado em `LUPA_APP_BASE_URL` tem precedência na geração de URLs do Live: a mudança no código ou em `.env.example` **não atualiza automaticamente** variáveis já existentes na hospedagem. Para ativação segura, siga [docs/IMPLANTACAO_LIVE.md](docs/IMPLANTACAO_LIVE.md), incluindo ambiente de teste e validação com Supabase real.

## Rotas e API

### Páginas

| Caminho | Finalidade |
|---|---|
| `/` | Página inicial, afirmações e Raio-X de manchetes. |
| `/evidencias` e `/evidencias/[id]` | Explorador e passaporte de uma referência. |
| `/comparar` | Comparação contextual de duas referências. |
| `/musculos-uti` e `/saude-mental` | Investigações guiadas. |
| `/projecoes` | Laboratório de cenários hipotéticos. |
| `/metodologia` | Método, limites e regras de bloqueio. |
| `/experiencias`, `/corpo-evidencia`, `/relatos`, `/desafio`, `/impacto` e `/dossie` | Experiências educacionais. |
| `/live/demo` | Simulação no navegador, sem banco. |
| `/live`, `/live/[code]` e `/live/apresentacao/[code]` | Entrada, participante e telão do Live. |
| `/live/organizador`, `/login` e `/recuperar-acesso` | Gestão e autenticação institucional. |

### API principal

| Método e rota | Função | Acesso / observação |
|---|---|---|
| `GET /api/health` | Estado geral da aplicação. | Público. |
| `GET /api/interpretar` | Lista afirmações disponíveis. | Público. |
| `POST /api/interpretar` | Interpreta `claimId` ou associa texto ao acervo curado. | JSON; corpo de até 1 KB. |
| `GET /api/live/health` | Informa prontidão do Live. | `ready`, `local-demo`, `unconfigured` ou `unavailable`. |
| `GET /api/live/[code]` | Estado público da sessão e emissão da sessão do participante. | Exige Live configurado. |
| `POST /api/live/[code]/vote` | Registra voto na fase disponível. | Origem confiável e sessão assinada. |
| `GET /api/live/[code]/qr` | Gera QR de evento ativo. | Exige Live configurado. |
| `POST /api/live/[code]/feedback` | Registra feedback após encerramento. | Sessão assinada e aceitação da finalidade. |
| `GET /api/live` / `POST /api/live` | Lista ou cria eventos da organização. | Autenticação institucional e autorização. |
| `PATCH /api/live/[code]` / `DELETE /api/live/[code]` | Avança fase ou exclui evento. | Gestão autorizada da organização. |
| `GET /api/live/[code]/admin` / `feedback-summary` | Dados administrativos e resumo de feedback. | Gestão autorizada; resumos pequenos são suprimidos. |
| `GET/POST/DELETE /api/auth/session` | Consulta, cria ou encerra sessão institucional. | Depende do Supabase Auth. |
| `POST /api/auth/recover` / `api/auth/password` | Recuperação e atualização de senha. | Depende de configuração do Auth. |
| `GET /api/me` | Dados e organizações do usuário autenticado. | Autenticação institucional. |
| `POST /api/csp-report` | Recebe relatório de violação da política de conteúdo. | Não é API de dados clínicos. |

Exemplo de consulta ao motor determinístico com a aplicação local:

```bash
curl http://localhost:3000/api/interpretar
curl -X POST http://localhost:3000/api/interpretar -H "Content-Type: application/json" -d '{"claimId":"massa-magra-nao-equivale-a-musculos"}'
```

Também é possível enviar `{"text":"uma manchete"}`. O motor procura correspondência no acervo curado e pode indicar que a frase está fora do escopo.

## Segurança e privacidade

- O atlas não exige cadastro; as experiências de relato não enviam suas respostas ao servidor.
- O Live mantém a chave privilegiada no servidor e verifica a organização e o papel do usuário em operações administrativas.
- As migrações habilitam RLS e restringem o acesso direto; funções do Live são chamadas pelo servidor com as permissões previstas.
- Sessões de participantes usam assinatura HMAC e validade limitada. Votos e feedback não solicitam idade, peso ou sintomas.
- Votos e limites usam identificadores pseudonimizados; o projeto não deve registrar IP ou e-mail em claro nos logs de segurança.
- O resumo do feedback suprime médias para grupos com menos de cinco respostas.
- O projeto configura cabeçalhos de segurança e CSP. A política atual ainda permite `'unsafe-inline'` em scripts; isso é uma limitação documentada.
- A retenção possui função e script, mas sua execução e agendamento devem ser configurados e verificados no ambiente apropriado.
- Os controles implementados não equivalem a uma garantia de segurança total; carga, proteção de borda e validação no Supabase real continuam pendentes.

## Qualidade e testes

```bash
pnpm run lint
pnpm run typecheck
pnpm test
pnpm run build
pnpm run test:e2e
```

Para os testes de navegador, instale o Chromium do Playwright quando necessário:

```bash
pnpm exec playwright install chromium
```

A configuração de CI prevê lint, tipos, Vitest, build, smoke HTTP, Playwright com axe, auditoria de dependências e uma etapa do Live com Postgres descartável. Testes que dependem de `LUPA_PG_TEST_URL` são pulados quando ela não está definida.

O [registro de 26/11/2026](docs/STATUS.md) informa 253 testes Vitest com Postgres de teste e 350 testes de navegador em cinco larguras. **Esses são resultados históricos documentados, não uma afirmação de que foram executados novamente neste ambiente.** O teste com Postgres usa Supabase simulado e não substitui validação em um projeto Supabase real.

Na verificação local desta alteração em **29/11/2026**, com Node 22.23.5 e pnpm 10.18.0:

- Lint, verificação de tipos, build e smoke das rotas: concluídos; o smoke registrou o Live como não configurado no ambiente sem banco.
- Vitest: **251 testes passaram** e 8 de Postgres foram inicialmente pulados. Em seguida, os **8 testes de integração com Postgres 16 descartável passaram** em execução separada.
- Playwright: **365 testes passaram** em cinco larguras, usando Chromium 158 instalado para esta verificação.
- Live completo com Postgres descartável e Supabase simulado: **4 testes de navegador passaram**, incluindo o fluxo de sessão e isolamento entre organizações.

Essas verificações não substituem testes em aparelhos físicos nem a validação de autenticação e Realtime no Supabase real.

Para conferir rotas em um ambiente já iniciado:

```bash
node scripts/smoke.mjs http://localhost:3000
```

## Limites científicos e próximos passos

- As 50 referências são candidatas em curadoria; não são 50 estudos revisados e aprovados por especialistas independentes.
- Massa magra por DXA não é medida direta de força nem diagnóstico de sarcopenia.
- O acervo não demonstra causalidade entre uso de tirzepatida e desfechos de UTI pela combinação dos estudos apresentados.
- Os cenários são hipotéticos; não são previsões clínicas, estimativas oficiais para o Brasil ou garantia de cobertura pelo SUS.
- Um pedido de avaliação à Conitec não equivale à incorporação de um medicamento ao SUS.
- Estão pendentes revisão clínica independente, teste com usuários e validação do Live em Supabase real, entre os itens detalhados no status do projeto.

## Documentação complementar

- [Estado do projeto e verificações](docs/STATUS.md)
- [Roteiro de demonstração](docs/DEMONSTRACAO.md)
- [Arquitetura e decisões](docs/ARCHITECTURE.md)
- [Implantação do LUPA Live](docs/IMPLANTACAO_LIVE.md)
- [Metodologia científica](docs/METHODOLOGY.md)
- [Plano de revisão clínica](docs/PLANO_REVISAO_CLINICA_PRIORITARIA.md)
- [Protocolo de validação com usuários](docs/validation/protocolo-teste-compreensao.md)
- [Documentação histórica](docs/historico/)
