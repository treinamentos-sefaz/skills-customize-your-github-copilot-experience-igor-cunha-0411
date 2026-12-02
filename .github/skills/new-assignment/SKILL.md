---
name: new-assignment
description: Crie uma nova assignment de programação para estudantes da Mergington High School. Use esta skill quando o usuário quiser criar, adicionar, estruturar ou gerar uma nova assignment, exercício ou homework.
---

# Criar Nova Tarefa de Programação

Assignments ficam em `assignments/<id>/`, e o site lê `config.json` para exibi-las. Siga estas etapas para criar ambos.

## Etapa 1: Coletar requisitos

Se o usuário não especificou, pergunte qual conceito de programação a assignment deve abordar.

Leia [references/assignment-guide.md](references/assignment-guide.md) para orientação sobre dificuldade, escopo e starter code.

## Etapa 2: Criar a assignment

1. Crie `assignments/<kebab-case-id>/README.md` seguindo o [template](../../../templates/assignment-template.md).
2. Opcionalmente, adicione starter code ou arquivos de dados no mesmo diretório.

## Etapa 3: Registrar no website

Use os scripts incluídos; não edite `config.json` manualmente.

Registre a assignment:

    node .github/skills/new-assignment/scripts/update-config.js <id> "<title>" "<description>"

Registre cada arquivo como anexo:

    node .github/skills/new-assignment/scripts/add-attachment.js <id> "<display-name>" <filename> <type>

Tipos comuns: `python`, `csv`, `json`, `txt` e `html`.

## Etapa 4: Verificar

Confirme que `config.json` contém a nova entrada e que todos os arquivos criados existem.
