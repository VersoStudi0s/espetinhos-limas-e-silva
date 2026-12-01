// Gera imagens (WebP, máx. 1200px) e vídeos (sem áudio) a partir de assets-cliente/.
// Precisa do ffmpeg instalado para os vídeos.
import { execFileSync } from 'node:child_process'
import { rmSync, statSync } from 'node:fs'
import sharp from 'sharp'

const kb = (arquivo) => `${Math.round(statSync(arquivo).size / 1024)} KB`
const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' })

// extract = recorte na foto original, antes de redimensionar
const imagens = [
  // recortes 4:5, iguais aos cards do cardápio
  { de: 'foto-4.jpeg', para: 'frango.webp', extract: { left: 0, top: 250, width: 899, height: 1124 } },
  { de: 'foto-3.jpeg', para: 'kafta.webp', extract: { left: 0, top: 220, width: 820, height: 1025 } },
]

for (const { de, para, extract } of imagens) {
  const saida = `public/media/${para}`
  await sharp(`assets-cliente/${de}`).rotate().extract(extract)
    .resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 72 }).toFile(saida)
  console.log(para, kb(saida))
}

const videos = [
  { de: 'video-2.mp4', para: 'hero', filtro: "scale='min(720,iw)':-2" },
  // 4:5, sem o emoji do rodapé
  { de: 'video-1.mp4', para: 'grelha', filtro: 'crop=478:598:0:60' },
]

for (const { de, para, filtro } of videos) {
  const entrada = `assets-cliente/${de}`
  const base = `public/media/${para}`
  ffmpeg('-i', entrada, '-vf', filtro, '-an', '-map_metadata', '-1', '-c:v', 'libx264', '-crf', '28', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${base}.mp4`)
  ffmpeg('-i', entrada, '-vf', filtro, '-an', '-map_metadata', '-1', '-c:v', 'libvpx-vp9', '-crf', '40', '-b:v', '0',
    '-row-mt', '1', `${base}.webm`)
  // pôster = quadro em 1s (o primeiro quadro do video-2 é preto)
  ffmpeg('-ss', '1', '-i', `${base}.mp4`, '-frames:v', '1', '-update', '1', `${base}-poster.png`)
  await sharp(`${base}-poster.png`).webp({ quality: 70 }).toFile(`${base}-poster.webp`)
  rmSync(`${base}-poster.png`)
  // neste vídeo o WebM sai maior que o MP4: não é usado
  if (para === 'grelha') rmSync(`${base}.webm`)
  console.log(para, 'mp4', kb(`${base}.mp4`), '| poster', kb(`${base}-poster.webp`))
}

// card Carne: quadro do video-1 recortado nos cubos
ffmpeg('-ss', '1', '-i', 'assets-cliente/video-1.mp4', '-vf', 'crop=340:425:110:90', '-frames:v', '1', '-update', '1', 'public/media/carne.png')
await sharp('public/media/carne.png').webp({ quality: 80 }).toFile('public/media/carne.webp')
rmSync('public/media/carne.png')

// imagem de compartilhamento (JPEG é o formato mais aceito)
await sharp('public/media/hero-poster.webp').resize(478, 478, { fit: 'cover' })
  .jpeg({ quality: 80 }).toFile('public/media/og.jpg')
