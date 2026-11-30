# LupaVideo — publicação independente na Vercel

Pasta isolada do projeto principal `annygabb/Lupa`, destinada a um **novo projeto Vercel** com nome **`lupavideo`** e **Root Directory `lupavideo`**. Nenhuma rota, configuração ou banco de dados do Next.js principal é modificado.

## Conteúdo

- `index.html`: página responsiva com vídeo, controles nativos, link para copiar e download.
- `capa.jpg`: miniatura do vídeo original.
- `chunks/part-00.bin` a `part-12.bin`: vídeo completo em H.264/AAC, armazenado em 13 blocos sequenciais (6.373.110 bytes).
- `assemble.mjs`: junta os blocos, valida o SHA-256 e cria `apresentacao-lupa-web.mp4` (o fluxo de GitHub Actions faz isso automaticamente na branch de desenvolvimento, quando tiver permissão).
- `video-manifest.json`: duração, resolução e checksum para validação.
- `vercel.json`: configuração da página estática e cabeçalhos.

## Configuração Vercel

1. Em **Add New → Project**, importe o repositório `annygabb/Lupa` em um **novo projeto** (não reaproveitar a Vercel atual do LUPA).
2. Defina **Project Name** = `lupavideo`.
3. Defina **Root Directory** = `lupavideo`.
4. Defina **Framework Preset** = `Other` (site estático sem build).
5. Se a Action ainda não tiver criado o MP4, `index.html` tem fallback que o recompõe no navegador baixando os blocos.
6. Publique e confirme a **URL HTTPS fornecida pela Vercel**, preferencialmente `lupavideo.vercel.app` se estiver disponível. Não afirmar que o domínio existe antes de validar.

## Verificação

- `/` apresenta um player sem login e sem banco de dados.
- `/apresentacao-lupa-web.mp4` retorna 200 se o vídeo estiver consolidado na branch. Caso contrário, `/chunks/part-*.bin` retornam 200 e o player monta o vídeo.
- No PC e celular: reproduzir áudio e vídeo até 02:58; testar tela cheia, baixar MP4 e copiar link.
- Checar video-manifest SHA256 `4d8a4a8599b60e48cfbdbd17bb00bb9f1e3e94e19a8f739e3c901f01de5f7785`.

## Atenção

O projeto principal permanece independente, ainda que o GitHub contenha a pasta `lupavideo/`. Não configure o novo projeto com a raiz do Next.js; escolha precisamente `lupavideo`.