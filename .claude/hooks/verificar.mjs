// Stop: roda a verificação antes de deixar o agente encerrar.
// exit 2 (código de saída 2) devolve o erro ao agente e o faz continuar.
// exit 1 não bloqueia nada: só mostra um aviso.
import { spawnSync } from 'node:child_process'

let entrada = ''
for await (const pedaco of process.stdin) entrada += pedaco
const { stop_hook_active } = JSON.parse(entrada)

const r = spawnSync('npm run check', {
  shell: true, encoding: 'utf8', cwd: process.env.CLAUDE_PROJECT_DIR,
})
if (r.status === 0) process.exit(0)

process.stderr.write(`npm run check falhou:\n${r.stdout}${r.stderr}`)
// Já foi barrado uma vez e continua falhando: deixa parar e avisa o humano,
// em vez de prender o agente num laço.
process.exit(stop_hook_active ? 1 : 2)
