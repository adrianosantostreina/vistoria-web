// PostToolUse em Edit|Write: formata o arquivo que o agente acabou de escrever.
// O Claude Code entrega o evento em JSON pela entrada padrão.
import { execFileSync } from 'node:child_process'
import path from 'node:path'

let entrada = ''
for await (const pedaco of process.stdin) entrada += pedaco
const arquivo = JSON.parse(entrada).tool_input?.file_path
const raiz = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()

// Só arquivos do projeto; --ignore-unknown pula o que o Prettier não conhece.
if (arquivo && !path.relative(raiz, arquivo).startsWith('..')) {
  execFileSync(process.execPath, [
    path.join(raiz, 'node_modules/prettier/bin/prettier.cjs'), '--write', '--ignore-unknown', arquivo,
  ], { stdio: 'ignore' })
}
