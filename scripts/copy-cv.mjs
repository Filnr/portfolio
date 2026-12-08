/**
 * Sincroniza os três PDFs de /cv (pasta local, ignorada no Git) para public/cv/.
 * Em ambientes sem /cv (ex.: Vercel, GitHub Actions), valida que os arquivos já
 * existem em public/cv/ e segue normalmente.
 */
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const files = [
  { from: 'cv/AI/Curriculo_Filipe_Nery_Rabelo.pdf', to: 'Filipe_Nery_Rabelo_CV_AI_Engineering.pdf' },
  { from: 'cv/dados/Curriculo_Filipe_Nery_Rabelo.pdf', to: 'Filipe_Nery_Rabelo_CV_Analise_de_Dados.pdf' },
  { from: 'cv/backend/Curriculo_Filipe_Nery_Rabelo.pdf', to: 'Filipe_Nery_Rabelo_CV_Backend.pdf' },
];

const outDir = resolve(root, 'public/cv');
mkdirSync(outDir, { recursive: true });

let missing = 0;
for (const { from, to } of files) {
  const src = resolve(root, from);
  const dest = resolve(outDir, to);

  if (existsSync(src)) {
    copyFileSync(src, dest);
    console.log(`[copy-cv] ${from} -> public/cv/${to}`);
  } else if (existsSync(dest)) {
    console.log(`[copy-cv] usando public/cv/${to} já versionado`);
  } else {
    console.error(`[copy-cv] arquivo não encontrado em ${from} nem em public/cv/${to}`);
    missing++;
  }
}

if (missing > 0) process.exit(1);
