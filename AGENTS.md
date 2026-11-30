# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://www.tabnews.com.br), desenvolvido nas aulas do Curso.dev com o auxílio de agentes de IA.

## Orientação

- Explore o repositório para entender a estrutura atual; o `package.json` é a fonte de verdade para dependências e scripts.
- Use **npm** como gerenciador de pacotes.
- Siga o estilo e os padrões do código existente.
- Prefira mudanças pequenas e focadas, sem dependências desnecessárias.
- Verifique que o projeto compila antes de concluir uma tarefa.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera o build de produção.
- `npm run start`: inicia o servidor com o build de produção.
- `npm run lint`: verifica lint, formatação e organização de imports com o Biome.
- `npm run lint:fix`: verifica e aplica as correções automáticas do Biome.
- `npm run format`: formata os arquivos com o Biome.

## Quality gate de pre-commit

O Husky (`.husky/pre-commit`) executa o lint-staged a cada commit. Ele roda `biome check --write` nos arquivos em stage, aplicando formatação e correções seguras e reenviando-os ao stage. Se restar algum erro de lint, o commit é bloqueado. Não use `--no-verify` para contornar o gate.

Rode `npm run lint` antes de concluir uma tarefa. A configuração está em `biome.json`.

## Idioma

Documentação e textos de interface em português do Brasil; código em inglês.

## Segurança

Nunca versione segredos nem arquivos de ambiente.
