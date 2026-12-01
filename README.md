# Espetinhos Limas e Silva: protótipo

Protótipo de página única para validação do cliente. Vue 3, Vite e TypeScript, sem backend.

## Como rodar

```
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
npm run preview  # confere o build
```

Cloudflare Pages: comando `npm run build`, pasta de saída `dist`.

## Como trocar textos e fotos

- **Textos, números e links:** `src/data/cliente.ts`.
- O título, a descrição e o Open Graph ficam em `index.html`.
- **Fotos:** coloque o original em `assets-cliente/`, ajuste a lista em `scripts/midia.mjs` e rode `npm run midia`. Os arquivos saem em `public/media/`.
- **Foto de um sabor:** preencha `foto` e `alt` no item de `cardapio`. Use recorte 4:5 (800x1000 ou próximo).
- **Vídeos:** coloque o original em `assets-cliente/`, ajuste a lista `videos` em `scripts/midia.mjs` e rode `npm run midia` (precisa do ffmpeg).
- Originais usados: `video-1.mp4` ("Quem somos" e a imagem do card Carne, recortados para tirar o emoji) e `video-2.mp4` (topo).

`assets-cliente/` está no `.gitignore`: os originais não vão para o repositório. Quem clonar o projeto precisa recebê-los à parte para rodar `npm run midia`.

Não publicar fotos em que apareçam menores de idade ou placas de veículos.

## Segurança e privacidade

- Cabeçalhos em `public/_headers` (Cloudflare Pages). A CSP só permite arquivos do próprio site: para usar um serviço externo, é preciso liberá-lo ali.
- Depois de ligar o domínio, ativar **Always Use HTTPS** na Cloudflare.
- Se um dia houver formulário: validar no servidor, limitar tentativas e proteger contra bots.
- Se um dia houver analytics: avisar o visitante antes.

## Pendências técnicas

- Depois do deploy, trocar `og:image` em `index.html` por URL absoluta e adicionar `canonical`.
- Decidir se o protótipo fica fora do Google (`noindex`) até o cliente aprovar.

## CONFIRMAR COM CLIENTE

- Texto de "Quem somos" (provisório).
- Foto do casal para "Quem somos".
- Que tipos de evento atendem (hoje: festas, confraternizações, eventos).
- Como funciona o atendimento em eventos e festas.
- Há retirada, entrega ou atendimento no local? (passo 3 de "Como encomendar")
- Se os cubos da imagem no card Carne são mesmo de carne.
- Foto boa do espetinho de linguiça.
- Se a bandeja usada no card de kafta é mesmo de kafta.
- Autorização para usar as fotos e os vídeos.
- Vale a pena ter fotos dos espetinhos já assados (as atuais mostram a carne crua).
