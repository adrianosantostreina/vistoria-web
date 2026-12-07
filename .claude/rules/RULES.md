# Regras do projeto — vistoria-web

As regras da casa (dano, domínio, AR-01 a AR-05, QC) vêm do vistoria-harness,
importadas pelo CLAUDE.md. Aqui ficam só as projeções deste projeto.

## Arquitetura

- AR-02 neste projeto: componente em `components/` não chama API, não
  importa de `services/` e não usa `useQuery`/`useMutation`. Dados entram
  por props ou por hook de `features/`. Guarda: `scripts/verificar-arquitetura.mjs`.
- Página em `features/` pode importar função pura de `services/` (como
  `progresso`), mas acesso à API passa sempre pelo hook da feature.
- Acesso à API mora em `services/`; regra pura vem de `vistoria-dominio`.
